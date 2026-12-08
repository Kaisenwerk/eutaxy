# Hosted calls at any depth are judged by one rule, a frame rests only when its code is covered, and code of a reset object instance makes no effect.

## Why

- The first rule ("a hosting frame waits when all its children are parked", propagated upward) was built for Worker to object, one level. A test matrix of 12 timings in 5 nestings, both modes, every fault at every point, failed 67 of 144 cells against 0.17.0, and not only for calls between objects: object to called Worker, called Worker to its object.
- "Covered": a frame hosting code is in flight unless its code is inside its host, with something outstanding and nothing arriving. The leaf decides at any depth; no recursive propagation.
- The engine tracks the instance (host, reset count) every piece of code belongs to. At a reset the count goes up and code of the old instance makes no effect and takes no turn. Per-case flags were tried and kept missing cases; the instance is what the cases share. Nothing may depend on a gone instance's code running, bookkeeping included, because in workerd it does not run.
- A crash inside a called object ends the invocation and resets every object on the way in, innermost first. The runtime would let the caller catch the death; the model does not explore that (the call's own `error` and `ambiguous` faults cover the caller-goes-on paths).
- A caller's own timers do not fire while its call is in flight, so `Promise.race([stub.call(), timeout])` in an object sees the call win. Orphaned calls are timed by the run.

## Not chosen

- Patching `idleHosts` to look through non-leaf frames: fixes one mix and leaves a second rule for the others.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
