# Inside a Durable Object every binding is the Worker's own modelled one, looked up by qualified name, so an object's calls are effects exactly as the Worker's are.

## Why

- An object's calls through its raw env escaped the model: a scripted service hit a placeholder and was absorbed by retries (a false BOUNDED), D1 and R2 writes from objects could not take faults, a Workflow binding started real instances.
- One rule replaced the stopgap (`guardEnv`, which only refused service calls): the object's `this.env` is a view whose service bindings, stores, Workflow binding and Durable Object namespaces are the Worker's proxies; anything else is what the Worker's env gives, the refusing stand-in included. One decider cannot drift.
- Lookup by qualified name (`orders/PEER`), not object identity: identity of binding objects between the test's env and the object's env is not something workerd promises.
- No second set of per-object proxies: two proxies for one store would fork the R2 version book. Things handed out and called later (a D1 statement, a Workflow instance handle) are wrapped so their call starts as the object's code.

## Not chosen

- Binding every service to a generated entrypoint with props: catches env captured in constructors but works only through the command, not for hand-written isolates.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
