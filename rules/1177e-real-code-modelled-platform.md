# Eutaxy runs the user's real Workers, Durable Objects and Agents in workerd and models only the platform around them, never the user's classes.

## Why

- A model of the user's object would be a second implementation to keep in step and would hide the bugs in the real one. Running the real class in workerd tests what ships.
- An Agents SDK class ran as written once the proxied env hid the Vitest plugin's internal bindings; nothing of the SDK is modelled (its state, schedules and alarm are the object's own).
- The model is the platform's: delivery, retries, faults, virtual time, the Workflow engine, scripted callees.
- Consequence for differential tests: they compare Eutaxy's binding proxies (D1, R2) with the raw bindings. Durable Objects are the real objects on both sides, so there is no object storage model to hold to workerd, and that gate clause was dropped in v0.13 with this reason.

## Not chosen

- An abstract model of objects with a model checker: declined in the long-term direction (2026-10-26); it duplicates the code under test.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
