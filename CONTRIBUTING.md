# Contributing

Eutaxy is pre-release. Issues and pull requests are welcome; the rules below
keep the project consistent.

## Design

[docs/design.md](docs/design.md) is the record of what is decided and why:
determinism in the core, zero runtime dependencies, small packages, and
what each package may import. A change that alters a decision changes it
there, with its reason. `pnpm check` holds what a check can: strict
TypeScript, the lint rules, and the layering.

## Workflow

1. Fork and branch from `main`.
2. Run `pnpm install`, make the change, and keep `pnpm check` green. The
   tests inject faults on purpose, and workerd logs each rejection they leave
   unhandled as an uncaught exception: a run that passes prints only how many
   there were, one that fails prints them all at its end, and
   `EUTAXY_TEST_LOGS=all pnpm test` prints them as they come.
3. Every behaviour change comes with a test. Bug fixes start with a failing
   test.
4. Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/)
   and end with a `Co-Authored-By:` trailer for each co-author.
5. Open a pull request against `main` and fill in the template it opens
   with; link the roadmap phase it belongs to. Its title becomes the squash
   commit's, so it is a Conventional Commit of at most 64 characters; a
   check on the pull request tests it.

Work outside the current roadmap phase is best raised as an issue first.

## Layout

Each package under `packages/` has a `README.md` stating its purpose, public
surface and allowed imports. A change should normally touch one package; if
it needs more than two, say so in the pull request.

The documentation site, [eutaxy.dev](https://eutaxy.dev), lives in `site/`.
`pnpm --filter @eutaxy/site dev` serves it locally; a change that alters
behaviour updates the page that describes it. Its Design and Roadmap pages
include `docs/` as written.

## Releasing

Releases are driven by commit messages. On every push to `main`,
[release-please](https://github.com/googleapis/release-please) keeps a
release pull request open that bumps the version (the workspace root and
`packages/eutaxy/package.json` together) and adds the next `CHANGELOG.md`
section from the Conventional Commits since the last tag. Before 1.0,
`feat` and `fix` are patch bumps; the minor version follows the
[roadmap](docs/roadmap.md): the commit that passes a phase gate carries a
`Release-As: 0.N.0` footer, so phase v0.N is released as `0.N.0`. A
breaking change (`feat!` or a `BREAKING CHANGE:` footer) also bumps the
minor version before 1.0, so it lands with a gate commit.

Merging the release pull request creates the GitHub release and the
`vx.y.z` tag, and the `publish` job of the same workflow publishes `eutaxy`
to npm through trusted publishing with provenance. No npm token is stored
anywhere, and nothing is published by hand after the first version.

The publish job runs `pnpm check` before it builds and publishes.

## Code of conduct

This project follows the [Contributor Covenant](CODE_OF_CONDUCT.md).
