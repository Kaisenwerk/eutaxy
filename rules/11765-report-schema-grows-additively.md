# The JSON report and the exported kind unions grow by additions within schema version 1; only a removed or retyped field bumps the version.

## Why

- Consumers (CI scripts, the MCP server's clients, agents) parse the report; new verdict kinds and optional fields (`regressionTest`, `unhandledErrors`, `Unsupported.schedule`, `Violated.pinned`) were needed often, and bumping the schema each time would break them for nothing.
- Exported unions such as `SpecType` or `UnsupportedCause` may gain kinds in a release; consumers are told to keep a default branch. Removing or reshaping a kind is breaking. This is written in design.md.
- A type-level loosening (a field becoming optional) gets a migration note in the change, not a schema bump.

## Not chosen

- A schema bump per addition: churn for consumers with no incompatibility.

## Changes

- 2026-11-16: first written here, from the earlier decision records.
