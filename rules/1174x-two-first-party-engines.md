# Eutaxy ships two complementary first-party engines, Lean over unbounded integers and SMT (Z3) over IEEE doubles, and no adapters to third-party provers.

## Why

- The engines cover different ground: SMT takes doubles, strings as code-unit sequences, records, unions and null, and confirms counterexamples; Lean takes recursion, induction, lists and the self-check.
- Lean's `number` is unbounded `Int` with the assumption stated on every verdict, rather than refusing every `number` binder; SMT's is the real IEEE double. The gap between them is visible as CONFLICT, not hidden.
- The adapter packages (`prover-thales`, `prover-lemmascript`) were two-line placeholders; the owner decided on 2026-10-29 that multi-prover support waits and they were deleted. The `Prover` interface and CONFLICT stay; a further engine is a sibling package behind `Prover`.
- Engines are chosen per run with `--prover <names>`, not a config file, until there is a second setting worth a file.

## Not chosen

- One engine for everything: neither covers the other's half well.
- Keeping placeholder adapters: surface and maintenance for no user.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
