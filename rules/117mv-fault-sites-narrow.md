# Fault sites narrow which faults a matching effect point may take; they never force a fault, and a verdict under sites says so.

## Why

- The target's bug (a fence checked once, a Workflow step retried) needed three faults at specific points; with realistic surrounding steps, sampling stayed BOUNDED on five of six seeds at 300 runs. Narrowed to the step's points, exhaustive exploration found it in 8 schedules.
- Narrowing goes through the one place every decision passes, the chooser, so seeded plans, exhaustive enumeration, shrinking and replay all respect it with no other change.
- Sites are plain data matched against what a trace shows (an effect selector without `kind`, plus `faults`), so the address stays put; a site never names an invocation or an ordinal.
- A BOUNDED under sites says nothing about faults elsewhere, so the sites replace the "faults at any effect point" assumption line.
- Sites that match no eligible point in any run are UNSUPPORTED (`unsupported_bounds`), never a fault-free BOUNDED; a typo once gave exactly that.

## Not chosen

- A forcing mode (a fault at every match): not needed once narrowing made the shape a dozen schedules, and it raises open questions (which kind, how it counts against `maxFaultsPerRun`) with no user.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
