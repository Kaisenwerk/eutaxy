# The self-check proves a pure model of the schedule enumeration in `core` and holds the real `Enumerator` to it with an exhaustive bounded refinement test in `engine`.

## Why

- The gate's question (can Eutaxy check its own core?) was taken to the owner as a real fork; they chose "model PROVEN + refines" (2026-10-28).
- The real `Enumerator` is stateful and lives in `engine`, which may not import `spec` (layering), so it cannot carry spec verdicts itself. A pure model in `core` can, and an engine test over every choice tree up to a bound (exhaustive within it) ties the two.
- The invariant checkers' specs live in `core` (`self-check.ts` and its `.props.ts`, not exported, so never bundled). Naive references in the spec file share only input construction with the checkers, never checker logic, and coverage is measured, not assumed.
- The self-check is shown able to fail: a test plants one-line bugs in a copy of core's sources and requires the matching property REFUTED.

## Not chosen

- Specs on the stateful `Enumerator` directly: needs `engine` to import `spec`.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
