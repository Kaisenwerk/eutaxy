# Specs and the provable subset are read through the TypeScript compiler API, by the reader in `prover`, running in Node; engines never import `typescript`, and only reading specs needs it.

## Why

- A hand-written tokenizer and annotation readers (about 2,000 lines) kept missing what the target's code uses: generic aliases, inline object types, forward alias references, interfaces extending others, imported types. The compiler reads all of them as their structure.
- TypeScript 7 has no JavaScript compiler API before 7.1; the owner chose to build on the 7.1 beta (2026-10-29), with the beta API's churn contained to the reader, `packages/prover/src/reader/`, and pinned exactly in the workspace.
- The API spawns the native compiler as a child process, so the reader stays on the Node side; so do the engines (they spawn Lean and Z3). Inside workerd only properties are evaluated, on the imported spec file.
- Only syntax reading and name resolution moved to the compiler; the subset's meaning (Int or double, the list model, narrowing, structural recursion) stays Eutaxy's.
- `typescript` is an optional peer: the command loads an engine and the reader only when they are first needed, so help and a check of a scenario with no spec file run without the compiler, and what reads specs says it needs it. Inside Vitest, `eutaxy/cloudflare` loads without the compiler.
- The workspace root stays on 7.0 because the dts bundler plugin crashes on 7.1; the bundle keeps the compiler external.

## Not chosen

- Keep the hand-written reader: every new signature shape was a parser change.
- Wait for 7.1 stable: the target's signatures were blocked now.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
