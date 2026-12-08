# An engine's result is held to the real TypeScript: its translation is checked against the code in the contract corpus, and an SMT model is REFUTED only after replay on the real function.

## Why

- An engine proves things about its translation, not about the code. A translation bug would turn into confident false verdicts, so the contract corpus checks each engine's translation, on drawn and edge inputs, against what the TypeScript computes, and a failure there marks every result of the entry unsupported.
- A Z3 model can be an artefact of the encoding. It is decoded and run on the real function (the spec file imported with Node's type stripping); an unconfirmed model is UNKNOWN unsupported with the model printed, never REFUTED.
- The first smoke run showed why it matters: most integer-minded claims are refuted over doubles (NaN, Infinity, -0, rounding), and replay confirmed each one, so the corpus manifests carry separate `expect.lean` and `expect.smt`.

## Not chosen

- Trusting the engine's output as is: a translation bug becomes a false PROVEN or REFUTED.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
