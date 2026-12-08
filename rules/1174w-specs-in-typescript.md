# Specs are TypeScript in a `<module>.props.ts` file beside the module, written with `forall` and `total`; Eutaxy has no annotation language of its own.

## Why

- Eutaxy first tracked Lemma annotations exactly (track, do not fork). Lemma's binders are primitives bound to parameters by name, while the target's real signatures need records, nullables, literal unions and tagged unions. Widening Lemma would have meant forking it.
- A TypeScript spec types its binders from `Parameters<typeof f>`, so the compiler checks the spec against the code, and the same file is imported by workerd and Node to evaluate properties directly: no generated predicates and no `eval` (workerd forbids it).
- `ensures` is evaluated only where `when` holds, which gives laziness without thunks; the property name is the export name.
- `.props.ts`, not `.spec.ts`: Vitest's default test glob picks up `*.spec.ts`.
- The module itself imports nothing from Eutaxy, so the bundle carries no spec.
- `sample` limits only what TESTED draws, never the claim, so a proof carries no size bound.

## Not chosen

- Widening Lemma: a fork of someone else's language.
- `@throws`: its semantics were never fixed and it was always UNKNOWN; dropped with Lemma.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
