# A Durable Object's SQLite and KV storage calls are not effect points; storage is reset, seeded and snapshotted table by table around the run.

## Why

- `ctx.storage.sql.exec` is synchronous and held by the input gate, as the KV API is: no other event interleaves inside it, so a fault or a turn there is not a schedule the platform produces.
- Snapshots read user tables from `sqlite_master` (not `sqlite_%`, not `_cf_%`) with rows sorted canonically, because a table has no order. A seeded object's tables are read back right after seeding, so the snapshot shows what SQLite holds (defaults, generated ids, affinities), not the seed's input.
- Object names holding `/` are refused, since snapshot keys are `<object>/<table>`.
- What does create points is calls that leave the object: binding calls, service calls, fetch.

## Not chosen

- SQL calls as effects: faults and turns no runtime can produce, and many more points per run.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
