# Prover toolchains are pinned and installed only by `eutaxy prover install` into Eutaxy's cache, never by a check: Z3 by taking its listed solver files from the checksummed release zip, Lean through elan with the whole toolchain checked against a pinned digest.

## Why

- A verdict must not depend on whatever version happened to be installed, and a check that silently downloads gigabytes is a surprise in CI and a supply-chain risk.
- The engines look in the cache first and use a toolchain only if it answers with the pinned version; a cached one that does not is named with how to reinstall, not silently skipped. Otherwise the result is UNKNOWN `unavailable` with the install command.
- Each engine's download table sits beside its pin with literal file names carrying the version, and a test holds names to the pin, so a bump without new checksums fails the check.
- There is no general archive extraction: it was the riskiest code in the repository (path traversal, link chains). Only named entries are taken from an archive: from Z3's zip, and from elan's installer, a `.tar.gz` (a zip on Windows).
- Z3: the full zip is still downloaded and its pinned SHA-256 checked, so `--from` mirrors keep working, but only named entries are taken, so zip needs no link logic: a listed entry that is missing, doubled, a link or a directory, or fails its size or CRC-32 is refused, inflation is capped at the declared size, and nothing is written until all pass. Measured first: the solver links only system libraries on Linux and macOS (all five pinned zips; 130 of 130 captured SMT queries gave the same answers); on Windows the three MSVC runtime DLLs go beside it.
- Lean: elan is Lean's own installer; its pinned `elan-init` is one small file, installed with `ELAN_HOME` inside the cache and no PATH or profile edits (an elan already present is used as is). elan shows no checksum step for the toolchain, so Eutaxy hashes every file and link of the toolchain into one digest, checks it against a pinned per-platform value, and refuses, and removes if it installed it, anything else.
- elan 4.2.4 runs the downloaded toolchain's `lean --version` before returning, so a substituted toolchain runs once before the digest check; no call order on our side fixes that while elan downloads. The owner chose to accept elan's trust model (HTTPS from releases.lean-lang.org, what every elan user trusts) on 2026-11-14; design.md and the provers guide say so.
- Facts to apply it:
  - `ELAN_TOOLCHAIN` is set to the pin for `elan which`; a digest matching the same system's other architecture (Rosetta) is accepted and reported. `--from` does not apply to Lean; offline, a hand-unpacked toolchain is registered with `elan toolchain link`.
  - The shared code is a `@eutaxy/prover/toolchain` subpath: engines may import only `prover` and `spec`, and workerd never loads it.
  - CI installs both engines with the command, and `EUTAXY_REQUIRE_LEAN=1` makes a missing Lean a failure there; locally, Lean-backed tests skip without it.

## Not chosen

- `curl | sh` installers or by-hand steps in CI: unpinned and unchecked.
- Download on first use: breaks "never a silent download during a check".
- Keeping general archive extraction: risk for no second user.
- HTTP range requests for Z3's entries alone: would break mirrors and offline copies.
- Downloading the pinned Lean release ourselves and linking it into elan: restores verify-before-run but brings back the `tar.zst` reader and its link handling.
- Lean as platform npm packages: a 523 MB minimal cut of our own, monthly releases.
- elan as npm packages: Lean is still a separate 594 MB download.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
