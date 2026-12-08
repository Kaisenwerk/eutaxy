# A Durable Object's constructor runs inside the model: a swapped-in base class gives it the scenario's env from line one, and its gated work is the object's code.

## Why

- Three review findings shared one family, what a constructor does is outside the model: it reached real bindings before the env view was installed, and a constructor awaiting a timer inside `blockConcurrencyWhile` hung `eutaxy check` with no verdict after 90 s at a 2 s budget. The family was as old as Durable Object support, not caused by the feature under review.
- The swap inserts a platform class between the user's class and the runtime's `DurableObject`, so it works for hand-written isolates and the command alike wherever the module's exports are given.
- Only while the platform runs: the swap is permanent on the class, and the differential runner's raw side constructs the same classes against real bindings (a false `equal: true` otherwise).
- At reset, constructors run outside any run: scripted methods answer from the script unrecorded; Workflow, object and unscripted service calls are refused with an error naming the call, since they would start real work before the run.
- Known limits: the `env` parameter a constructor keeps, and a timer set outside the gate and not awaited.

## Not chosen

- Wrapping each class in the generated main module: command only, not hand-written isolates.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
