# single-spa-cycle

A [single-spa](https://single-spa.js.org/) plugin for [Cycle.js](https://cycle.js.org/) applications (adapted from
[single-spa-react](https://github.com/single-spa/single-spa-react)). It turns a Cycle `main` function and its drivers
into the `bootstrap`, `mount` and `unmount` lifecycle functions that single-spa expects from a child application.
The full single-spa documentation is at <https://single-spa.js.org/docs/ecosystem-cycle.html>.

The package is published on npm as `@pcmnac/single-spa-cycle`. A working child application that uses it lives in
[single-spa-cycle-child-example](https://github.com/pcmnac/single-spa-cycle-child-example).

## Requirements

- Node.js >= 22 for development. The library itself is plain ES2015+ and has no runtime dependencies.
- Any Cycle `run(main, drivers)` function that returns a dispose function, such as the one from `@cycle/run`
  (the tests run against `@cycle/run` 5.7.0). You pass `run` in, so the plugin does not import Cycle or single-spa.

## Install

```sh
npm install @pcmnac/single-spa-cycle
```

## Usage

In the entry file of the child application:

```javascript
import run from '@cycle/run';
import { makeDOMDriver } from '@cycle/dom';
import singleSpaCycle from '@pcmnac/single-spa-cycle';
import main from './main';

const lifecycles = singleSpaCycle({
  run,
  drivers: { DOM: makeDOMDriver('#app') },
  rootComponent: main,
});

export const bootstrap = lifecycles.bootstrap;
export const mount = lifecycles.mount;
export const unmount = lifecycles.unmount;
```

Options (all required; a missing one throws when `singleSpaCycle` is called):

| Option          | Purpose                                                                        |
| --------------- | ------------------------------------------------------------------------------ |
| `run`           | Cycle's `run(main, drivers)`; it must return a function that disposes the app. |
| `drivers`       | The Cycle drivers, handed to `run`.                                            |
| `rootComponent` | The Cycle `main` function.                                                     |

Lifecycles: `bootstrap` does nothing and resolves; `mount` calls `run(rootComponent, drivers)` and keeps the dispose
function (it rejects if `run` throws); `unmount` calls that dispose function once and forgets it. TypeScript types are
included (`types/single-spa-cycle.d.ts`).

`mount` calls `run` again each time, so an application can be mounted again after an `unmount` (the child example does this in its tests).

## Scripts

| Script                          | What it does                                                                                  |
| ------------------------------- | --------------------------------------------------------------------------------------------- |
| `npm run build`                 | Compiles `src` with Babel to `es/` (ES modules) and `lib/` (CommonJS).                        |
| `npm test`                      | Vitest: configuration checks, lifecycles with a mocked `run`, and with the real `@cycle/run`. |
| `npm run lint` / `format:check` | ESLint 9 (flat config) and Prettier.                                                          |
| `npm run check`                 | lint, format check, test and build (also run before `npm publish`).                           |

## Layout

- `src/single-spa-cycle.js`: the whole plugin.
- `types/single-spa-cycle.d.ts`: hand-written type declarations.
- `test/`: Vitest tests. `es/` and `lib/` are build output (git-ignored, published).

## Supply-chain protections

- **No dependency install scripts.** `ignore-scripts=true` in `.npmrc`; nothing here needs one.
- **Exact versions, no ranges.** `save-exact=true`; every `devDependencies` entry is exact. The lockfile is committed and CI installs with `npm ci`.
- **3-day quarantine.** `min-release-age=3` (days) in `.npmrc`: npm refuses versions published less than 3 days ago.
- **Engines enforced.** `engine-strict=true` with `"engines": {"node": ">=22.0.0"}`; `packageManager` pins the npm version.
- **GitHub Actions pinned by SHA** (`uses: owner/repo@<sha> # vX.Y.Z`), `contents: read` permissions, CodeQL and dependency review on pull requests.
- **Dependabot** (`.github/dependabot.yml`) bumps everything weekly with a 3-day cooldown.
- `npm audit` runs in CI and fails on high or critical advisories (`audit-level=high`).

## Documentation

[AGENTS.md](./AGENTS.md) (notes for coding agents), [docs/adr](./docs/adr/README.md) (decision records) and [CONTRIBUTING.md](./CONTRIBUTING.md).

## Security

See [SECURITY.md](./SECURITY.md).

## License

MIT, see [LICENSE](./LICENSE).
