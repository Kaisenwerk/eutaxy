# Eutaxy never calls a language model: verdicts depend only on files in the repository, and the user's own coding agent supplies proofs and scenarios through files or `eutaxy mcp`.

## Why

- The lesson taken from large agent-written proof efforts is the split "the model writes the proof, the kernel checks it": proof volume becomes cheap to trust because nothing about the verdict rests on the model.
- A verdict that depends only on repository files is reproducible in CI with no agent, no API key and no network, and keeps the published package free of runtime dependencies.
- The cost of writing proofs and scenarios stays with the user's own agent, which already has their code in context.
- The MCP server only smooths the agent's side (run a check, list open goals, check a proof, draft a scenario); the CLI, the files and the JSON report suffice without it.

## Not chosen

- A hosted service or built-in model calls to close goals: verdicts would depend on something outside the repository, and the package would need keys and network.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
