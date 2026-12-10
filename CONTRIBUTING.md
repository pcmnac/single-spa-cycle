# Contributing

## Setup

Requires Node.js >= 22 and npm (version pinned in `package.json`). Install with `npm ci`.

## Check before a PR

```sh
npm run check
```

Runs ESLint, Prettier (check only), the Vitest suite and the Babel build. CI runs the same plus `npm audit`.
Use `npm run format` to fix formatting.

## Flow

1. Branch from an up-to-date `main`.
2. Make the change, with a test in `test/` when behavior changes; update `types/single-spa-cycle.d.ts` if the API changes.
3. Open a pull request to `main`. Do not push to `main` directly.

## Commits

Short, imperative messages; the history uses prefixes such as `fix:`, `chore:`, `docs:`, `ci:`. Dependabot uses `⬆️`.

## Dependencies

- Exact versions only: no `^`, `~` or `*`. `.npmrc` enforces `save-exact`.
- Install scripts are disabled (`ignore-scripts=true`).
- The plugin has no runtime dependencies; do not add any without discussion.
- Keep `package-lock.json` in sync and keep npm as the package manager.
- GitHub Actions stay pinned by SHA.

## Security

Report vulnerabilities privately as described in [SECURITY.md](./SECURITY.md), not in public issues.
