# Work a Durable Object goes on with after answering is the object's own invocation, `<host>/after`, named per object, and the run waits for it.

## Why

- The target's agents answer a call and go on with work they did not await (a fiber, a timer, `waitUntil`). Before, that work ran under whatever invocation was current, its timers were the caller's, the run could end with it pending (the next reset hung 30 s on eviction), and a fault in it hit the caller.
- Named per object, not per call: the runtime gives no way to tell which of two in-flight calls into one object a method invocation serves.
- An effect parked when the answer crosses is adopted by the continuation, so the caller's crash after the answer does not end it; the run waits for the answer before its next turn so which side owns a parked effect does not depend on timing.
- A continuation that never settles (a heartbeat) is cut after 100 timer firings without settling, UNSUPPORTED naming the object.
- workerd facts that forced the shape: no async context crosses into an object's code (hence wrapping the methods), a promise made inside an object cannot be settled from outside it (hence pollers armed inside), a real timer armed after the request keeps the object referenced, and `ctx.abort()` tears down the task it is called in (bookkeeping first, platform reset last).

## Not chosen

- Attributing it to the call: not identifiable in the runtime.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
