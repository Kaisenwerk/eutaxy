# Whatever the model does not see or does not model makes the run UNSUPPORTED with its reason; a check never returns BOUNDED over it.

## Why

- BOUNDED claims every explored schedule held. Over something unmodelled that claim is false, and a false BOUNDED is the worst output a verification tool can give.
- The target found the case that settled it: an object's calls through a scripted service binding hit the isolate's placeholder, the Worker's retries absorbed the error, and the check was BOUNDED on runs where every turn failed.
- So, consistently: an undeclared external or service binding, an unscripted method, a non-plain RPC result, a cron `L`/`W`/`#`, a binding read inside an object that is not modelled, fault sites that match no point, a pinned fault that could not be placed: each is UNSUPPORTED naming what to do. Not modelled rather than guessed.
- An unmodelled binding is refused on its first call, not on read, and the real binding is never called.
- Every reason appears in the site's UNSUPPORTED catalogue (a test scans for `unsupported(`; reasons reported through `onUnsupported` are not yet scanned).

## Not chosen

- Best-effort fallbacks (pass the real binding through, guess cron semantics): a verdict that looks complete and is not.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
