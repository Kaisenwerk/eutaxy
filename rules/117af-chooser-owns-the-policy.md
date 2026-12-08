# Every decision in a run is put to one `Chooser` (seeded, replaying or exhaustive), which owns the policy and the fault bound; the run loop holds none.

## Why

- Before, `Run.decide` and `Turns.pickTurn` each branched on the mode and on which optional field was set (seeded plan, exhaustive, replay, per-point probability). Each new kind of decision (a scripted callee's reply, a cron tick, a due timer, a fault site) would have repeated the branching in another place.
- With one `choose(kind, options)` the run holds no fault policy of its own, and narrowing (fault sites) or a new option (a due timer) lands once.
- The fault bound is the chooser's: the seeded chooser counts what it injects, the enumerator is wrapped, and replay has no bound, so a hand-edited schedule is replayed as written rather than silently cut.
- A turn decision is put to the chooser even with one option (the enumerator must see it); the pick is recorded only when there was a choice.

## Not chosen

- Keep branching in the run loop: a third copy per new decision kind.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
