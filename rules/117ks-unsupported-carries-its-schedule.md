# An UNSUPPORTED verdict carries the run that reached it, as it ran and not shrunk, by its schedule; for unsupported_api also as a pinned schedule addressed by call once replaying it alone reaches the same reason, and the command writes a replay test from it.

## Why

- Finding a regression in the covered-calls rule took a probe patched into the reason text, because the verdict said nothing about which run it was. An adopter cannot patch the reason text. VIOLATED had always carried its schedule; UNSUPPORTED had not.
- Not shrunk: shrinking needs a notion of "the same reason" that does not exist yet.
- Absent for `unsupported_bounds`, where no run was made: inventing a schedule would be a lie.
- Stated limit: a run that ended on real time may not end at the same place when replayed.
- The text report shows seed and faults and only counts picked turns (a turn list is long and only a replay reads it); the JSON has all.
- `replay` addresses each fault by its call's target, op and exact arguments and that call's number among the run's calls with the same three (counted as `pinnedChooser` counts: the points put to the chooser), so it still lands after effects are added before the call; invocation and ordinal do not. Exact arguments rather than a looser site: the address must name one call, and a looser one would change its number whenever an unrelated call of the same op moves. Arguments taken from the virtual clock or randomness, and turns picked by index, still move; the docs say so.
- `replay` is attached only after one more run, replaying it alone by its faults' calls, reaches the same reason with every fault placed, as a violation is replayed before it is reported. Reviews found three ways an unverified replay fails at once (a replay that met what its run did not, a reason reached only through module state earlier runs left, arguments a literal cannot carry); checking the replay itself closes the whole family instead of one case each. Limit: the check runs in the same process, so state that keeps the reason reachable is not caught.
- The command writes a test only for `unsupported_api`, and the emitter refuses other causes: a leak shows only after other runs, a run that did not replay has nothing to pin, and a pin not placed is already in the scenario. The test expects the same reason (a reproduction), not the reason gone, since the adopter's next step is to look, and it fails once the run stops getting there.
- A pinned schedule may have no faults (a run that met the reason with none; seeds or turns alone), so validation no longer requires one.

## Not chosen

- Reason text only: leaves the run that hit it unreproducible.
- A replay test that expects no reason (like a violation's "holds" test): an UNSUPPORTED is a gap in the scenario or the model, not a bug the Worker fixes, so "passes once fixed" has no fix to wait for.
- Addressing by `{ target, op }` and a call number: shifts with any other call of that op.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
- 2026-11-17: the verdict also carries `replay` (the run by call), and `eutaxy check` writes a test replaying an `unsupported_api` run with `runPinned`.
