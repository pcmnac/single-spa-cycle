# 0003. Babel 8 dual build and hand-written types

- Status: Accepted
- Date: 2026-12-09

## Context

The build used Babel 6. The published package (`@pcmnac/single-spa-cycle` 1.0.1) must keep its name, API and `lib/` path.

## Decision

- Babel 8 (`@babel/preset-env`) builds `lib/` (CommonJS, `exports.default`) and `es/` (ES modules) with `cross-env BABEL_ENV`.
- `package.json` `exports` maps `types`, `import` and `require`; `files` lists `lib`, `es`, `types`; `sideEffects` is `false`.
- Type declarations are written by hand in `types/single-spa-cycle.d.ts`; there is no TypeScript build.
- Tests use Vitest: option validation, lifecycles with a mocked `run`, and a run against the real `@cycle/run`.
- ESLint 9 flat config and Prettier; `npm run check` runs lint, format check, tests and build; `prepublishOnly` runs it.

## Consequences

- Output paths and the default export shape are unchanged for existing consumers.
- The type file must be kept in sync with the source manually.
