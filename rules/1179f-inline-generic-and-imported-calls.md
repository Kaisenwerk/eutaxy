# Calls to generic or imported functions are inlined at the call with the call's resolved types, not added as monomorphised definitions.

## Why

- The target's domain code is written as `export const f = (…) => …` and calls a generic Result kit (`ok`, `err`) from another package; none of it reached an engine until these calls could be read.
- Inlining needs no names for instances nor for the callee module's private helpers (they inline too, transitively) and no engine change. The callee is pure, so binding its parameters with `let` to the arguments (call by value) is exact.
- Instantiation comes from the call: the callee's declared return type is matched against the call's contextual type first, then the compiler's resolution.
- The callee's file gets the same trust checks as the module; a callee without a body (`.d.ts`) is outside; recursion through an inlined function is refused; a call the compiler reports an error on is not inlined (a type-only import once gave a false PROVEN).

## Not chosen

- Monomorphised definitions: names for every instance and for helpers of another module, and an emitter change in both engines.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
