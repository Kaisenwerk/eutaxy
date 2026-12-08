# `eutaxy check` exits 0 BOUNDED, 1 VIOLATED, REFUTED or CONFLICT, 2 UNSUPPORTED, 3 on an error; UNKNOWN never fails a check or a report, and unhandled rejections or uncaught exceptions never replace the verdict's code.

## Why

- A refuted or conflicting spec is a real failure of the code or of a model, as much as a violated invariant, so it fails CI the same way.
- UNKNOWN means an engine or the sampler could not decide (gave up, outside the subset, not installed). Failing on it would make installing a prover or widening a spec a way to break CI.
- 3 is reserved for things the user must fix before any verdict means anything: no spec files, an unreadable spec, an unknown engine name, a value flag without its value (`--prover` alone once silently skipped PROVEN), an extra positional, and a run that broke (teardown, pool, reporter and restart errors on Vitest's error channel).
- Only the two types Vitest's in-test catcher records (`Unhandled Rejection`, `Uncaught Exception`) leave the verdict standing, shown in a note and the JSON. A Worker's floating rejection once made Vitest exit 1 although the verdict was in the report, the command exited 3 with no verdict, and it very likely made an example flaky in CI.
- Cloudflare's runtime only logs an unhandled rejection and the Worker goes on; failing the check on it modelled Vitest, not the platform. The verdict was reached by the engine, so discarding it could hide a real VIOLATED behind a tooling exit.
- The regression test the command writes runs under the user's own Vitest and still fails on such errors.
- `eutaxy report` follows the same codes (it has no UNSUPPORTED).

## Not chosen

- Exit 1 on UNKNOWN: punishes partial proof coverage.
- Exit 3 on unhandled errors: hides verdicts, flaky in CI.
- Unhandled errors as a violation: not the platform's semantics and no invariant names them; possible later as an opt-in invariant.
- Silencing them: an engine bug surfacing this way would vanish.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
