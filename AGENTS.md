# Eutaxy

Eutaxy is an open-source tool for **formal proof and deterministic simulation**
of TypeScript programs and cloud-provider primitives, Cloudflare first
(Workers, Durable Objects, KV, Queues, D1, R2, Workflows), then AWS (Lambda,
SQS, DynamoDB). It is published to npm as `eutaxy`, under the Apache-2.0
license.

`docs/design.md` is the record of what is decided and why: the packages and
what each may import, the verdicts, the fault model, the provers. A choice
that changes is changed there in place, with its reason beside it, and the
design does not say what it used to be. `docs/roadmap.md` holds the phases,
their gates, and which phase is current, and is kept the same way.

Nothing private (keys, account ids, internal URLs, local notes) ever enters
the repository, and neither does the name of a private system Eutaxy is
built against: its code enters only as a generic shape under neutral names.

## Layout

```
docs/        the design and the roadmap
packages/    one package per concern, each with a README; docs/design.md lists them
corpus/      planted bugs, differential scenarios, prover contracts (never published)
examples/    runnable examples that double as acceptance tests
tests/       tests of the whole: the published package, the command, the layering
site/        the documentation site, eutaxy.dev (never published to npm)
scripts/     release, docs and CI helpers
```
