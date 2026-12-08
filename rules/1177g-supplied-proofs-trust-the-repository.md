# A supplied Lean proof counts only for Eutaxy's own statement, kernel-checked with an axiom audit; the repository is the trust boundary, not a sandbox.

## Why

- When the fixed tactic script gives up, a coding agent can often close the goal; the kernel makes that cheap to trust. The risk is reward hacking: the short way to PROVEN (`sorry`, an added axiom, a weakened statement, a check switched off).
- The guarantee stops the short way: the statement is emitted by Eutaxy as a definition before any supplied text, the kernel accepted the proof, `#print axioms` read at Eutaxy's own line names only `propext`, `Classical.choice` and `Quot.sound`, and `#check` shows the statement alone.
- Six review rounds tried to make the proof file safe against deliberate forgery through metaprogramming, each adding to a text blacklist over a programmable language. The claim was wrong, not the code: `eutaxy report` already imports and runs `domain.props.ts` with full privileges, so a repository that wants to deceive its own report already can. The proof file is held to the spec file's standard.
- The refusal list is blunt and documented as blunt (any `#`, any `@[`, commands that register code or syntax, add axioms or switch checks off). It narrows when a legitimate proof is refused and grows only on a Lean bump that adds a command running code at check time.
- When a target checks proofs its repository did not write, the sound hardening is a compiled checker over the `.olean` that replays the kernel and compares the constant's type. A second plain `lean` run importing the module is not sound: macros, attributes and `initialize` travel in the `.olean`.

## Not chosen

- A text sandbox over Lean: unreachable by matching, and stricter than anything else Eutaxy promises about the repository.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
