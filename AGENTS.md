# AGENTS.md

`@pcmnac/single-spa-cycle`: a single-spa plugin for Cycle.js apps. `singleSpaCycle({ run, drivers, rootComponent })` returns the
`bootstrap`, `mount` and `unmount` lifecycles. It has no runtime dependencies and imports neither Cycle nor single-spa.

## Layout

- `src/single-spa-cycle.js`: the whole plugin.
- `types/single-spa-cycle.d.ts`: hand-written type declarations.
- `test/single-spa-cycle.test.js`: Vitest tests (mocked `run` and real `@cycle/run`).
- `es/`, `lib/`: Babel output (ESM and CJS), git-ignored, published.
- `.github/workflows/`: `ci.yml` (check, audit, dependency review) and `codeql.yml`.
- `docs/adr/`: decision records.

## Commands

- `npm ci`: install (npm, `package-lock.json`).
- `npm run check`: lint, format check, tests and build. This is what CI runs; `prepublishOnly` runs it too.
- `npm run lint`, `npm run format` (writes), `npm run format:check`, `npm test`, `npm run build`.

## Conventions

- Every `devDependencies` entry is an exact version. `.npmrc`: `save-exact`, `ignore-scripts`, `engine-strict`, `audit-level=high`, `min-release-age=3`.
- Node >= 22 (`engines`); `packageManager` pins npm.
- GitHub Actions are pinned by commit SHA with a `# vX.Y.Z` comment.
- Dependabot commits use the `⬆️` prefix; `eslint` and `@eslint/js` are grouped.
- Keep the public API and the package name stable; `exports` maps `import` to `es/` and `require` to `lib/`.
- Update `types/single-spa-cycle.d.ts` by hand when the API changes.

## Do not

- Do not add `^`/`~` ranges, loosen `.npmrc`, or switch package manager.
- Do not add runtime dependencies or import Cycle/single-spa in `src/`: `run` is passed in by the caller.
- Do not commit `es/` or `lib/`, or secrets.
- Do not bump the version or publish unless asked.
- Do not push to `main`; open a PR.
