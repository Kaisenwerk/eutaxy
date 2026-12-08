# A called Worker's real code runs in the caller's isolate and simulation, declared per service binding with `callee()`, including a call back into the scenario's own Worker.

## Why

- A scripted callee hides the bugs that cross Workers: the planted reservation bug is caught with the real callee and passes with the script, and passes checking the callee alone.
- Per binding, not a global map of Workers: one scenario still drives one Worker, and the callee is a property of a binding, as a scripted service is. The callee's Worker name qualifies its bindings (`orders/DB`).
- Same isolate, never the plugin's auxiliary workers, whose isolates Eutaxy does not patch. `eutaxy check` generates a main module re-exporting both Workers and adds the callee's resources from its wrangler config; shared resources (same database, same class) become one resource with the callee's name as an alias.
- A callee's crash reaches the caller as a thrown error; built-in classes and serialisable own properties cross, as probed in workerd. Its `waitUntil` work drains before the answer crosses: the only order explored.
- The cycle needs no new API: a `callee()` step whose config is the scenario's own runs with the proxied env itself, not a second copy whose Workflow registry and D1 would wake nothing.
- No differential entry: the plugin's isolate holds no second Worker to compare.

## Not chosen

- A separate `caller()` step for the cycle: one more concept for the same thing.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
