# When the simulator and an engine, or two engines, disagree about a claim, the verdict is CONFLICT and fails the check; nothing picks a winner.

## Why

- A disagreement means one of the models is wrong about the code (Lean's unbounded `Int` against JavaScript doubles is the standing example: TESTED refutes with NaN, Lean proves). Choosing a side automatically would hide exactly the modelling error the user needs to see.
- A simulator counterexample is evidence from the real code, so an engine proving against it is a CONFLICT with the refuted side named "simulator", not a PROVEN.
- An engine that falls short (gave up, unsupported, unavailable) leaves the verdict as it was, with "not PROVEN by <engine>: …" among its assumptions.
- A planted bug keeps an int-versus-double claim that must end CONFLICT, so the rule is executable.

## Not chosen

- Trusting the stronger rung (PROVEN over TESTED): the proof is over a model, the counterexample over the code.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
