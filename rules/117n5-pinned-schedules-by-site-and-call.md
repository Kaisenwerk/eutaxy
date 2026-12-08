# A pinned fault is addressed by a fault site and the n-th matching call of the run, never by invocation name or ordinal, and runs under the sites without shrinking.

## Why

- The target asked to keep a known bad schedule as a test that survives code changes. Invocation and ordinal addresses shift with the faults before them: in the Workflow model three pinned faults landed at ordinals 6, 10, 11 of one invocation, while the equivalent sited schedule had `#1`/`#2`/`#3`. Step name and attempt are the same in both.
- `call` counts per run, not per invocation, because invocation names are what shift.
- Pins run under the scenario's sites (call numbers count sited points) and not under `maxFaultsPerRun`: replay, and so the emitted regression test, narrows by the sites, and a pin that ignored them could not be replayed.
- Reported as it ran: shrinking would report a different schedule from the one pinned.
- A fault that could not be placed is UNSUPPORTED `pin_not_placed`, never a silent BOUNDED; a violation in that run still wins.
- `pinned` sits at the top level of the scenario, not in `bounds`: pins are runs, not a bound on exploration.

## Not chosen

- Pins that ignore sites: not replayable.
- Counting every call regardless of eligibility: needs every point put to the chooser, which moves seeded positions and the enumerator.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
