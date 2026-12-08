# A virtual timer already due is one more turn option for the concurrent chooser: only the earliest due one, offered after the parked turns and the start.

## Why

- Timers used to fire only when nothing else could move, so with two timers due at the same instant the first's job always had its parked effect released before the second fired; "the second timer fires while the first's effect is parked" was never explored. A planted bug reproduced only through a real-time race.
- One option per decision, the earliest due: timers keep deadline order among themselves, as every event loop does (HTML timer steps: deadline order, equal timeouts FIFO), and the option count stays small for exhaustive runs.
- Last in the list so a recorded pick of a parked turn or the start keeps its meaning.
- A timer turn is dependent on every turn for partial-order reduction (its callback may do anything; whether it is due depends on virtual time).

## Not chosen

- Every due timer as its own option: reorders timers against their deadlines, which no event loop does, and multiplies schedules for nothing.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
