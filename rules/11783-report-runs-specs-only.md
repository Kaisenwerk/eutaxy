# `eutaxy report` checks specs only, in Node and without scenarios; running scenarios stays the project's test suite's job.

## Why

- Running every scenario needs workerd and a budget per scenario, and the project's tests already run them (the regression tests live there). The self-check gate needed only spec verdicts.
- With no scenario there is no simulator evidence, so the ladder starts at TESTED: no verdict claims "the simulator never called f", and `total` says termination needs a prover.
- A separate `eutaxy prove <file>` was dropped: `report` on the file's directory does it; two commands for one job is surface for nothing.
- Each module runs fresh in a process of its own, with its output piped to stderr and a time budget, so a module that logs cannot corrupt `--json`, a property that never returns cannot hang the report, and state does not carry between modules.

## Not chosen

- A report that also runs every scenario: duplicates the test suite and needs workerd from a plain Node command.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
