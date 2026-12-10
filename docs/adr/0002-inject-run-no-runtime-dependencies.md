# 0002. Inject `run`; no runtime dependencies

- Status: Accepted
- Date: 2026-12-09

## Context

The plugin only needs Cycle's `run(main, drivers)` function and a `main` function. It is adapted from `single-spa-react`,
which receives the framework from the caller. Importing `@cycle/run` or `single-spa` would force a version on the consumer.

## Decision

- `singleSpaCycle({ run, drivers, rootComponent })` takes all three as required options and throws if one is missing or the options are `null`.
- `src/` imports nothing; no `dependencies` or `peerDependencies` are declared.
- `mount` calls `run(rootComponent, drivers)` each time and keeps the returned dispose function in a closure; `unmount` calls it once.
- There is no `update` lifecycle: the code never had one.
- `@cycle/run` and `xstream` are dev dependencies used only by the tests.

## Consequences

- The plugin works with any Cycle `run` that returns a dispose function.
- Compatibility with a given Cycle version is the caller's responsibility; tests cover `@cycle/run` 5.7.0.
- An application can be mounted again after an `unmount`.
