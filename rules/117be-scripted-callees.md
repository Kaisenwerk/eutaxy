# A scripted service binding or Durable Object namespace answers from one stateless script per method, each call is one effect, and every verdict says the callee was scripted.

## Why

- A Worker's calls to a peer it cannot run (another team's Worker, a container-backed object the test isolate has no container for) still need faults: `crash_before`, `error`, `ambiguous` (it acted, the answer was lost), `crash_after`. One effect per call with a stub call's fault ladder gives them, and catches the classic "charged twice after a lost answer".
- One reply per method, no per-object scripts, no state: generality waits for a second concrete use. A scenario that needs the callee's state runs the real one.
- A scripted namespace records under the same target as a real one (`DO:<binding>`, the object's name in `args.object`), so invariants survive swapping one for the other.
- Fidelity found by review and verified in workerd: built-in error classes cross RPC (`throws: "RangeError: …"` arrives as a `RangeError`); a redirect the runtime would follow is UNSUPPORTED unless `redirect: "manual"`.
- The scripted state is said in the verdict's assumptions because a BOUNDED over a script says nothing about the real callee. No differential entry: both sides would be scripted.

## Not chosen

- Replies keyed on arguments, dedupe by idempotency key, per-object scripts: no use yet.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
