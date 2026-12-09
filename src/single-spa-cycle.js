/**
 * Builds the single-spa lifecycle functions (`bootstrap`, `mount`, `unmount`) for a Cycle.js application.
 *
 * @param {{ run: Function, drivers: object, rootComponent: Function }} userOpts
 *   `run` is Cycle's `run(main, drivers)` (it returns a dispose function), `drivers` the Cycle drivers
 *   and `rootComponent` the Cycle `main` function.
 */
export default function singleSpaCycle(userOpts) {
  if (typeof userOpts !== 'object' || userOpts === null) {
    throw new Error('single-spa-cycle requires a configuration object');
  }

  const { run, drivers, rootComponent } = userOpts;

  if (!run) {
    throw new Error('single-spa-cycle must be passed opts.run function');
  }

  if (!drivers) {
    throw new Error('single-spa-cycle must be passed opts.drivers');
  }

  if (!rootComponent) {
    throw new Error('single-spa-cycle must be passed opts.rootComponent');
  }

  // Set by `mount`, cleared by `unmount`.
  let dispose = null;

  return {
    bootstrap() {
      return Promise.resolve();
    },

    mount() {
      return new Promise((resolve) => {
        dispose = run(rootComponent, drivers);
        resolve();
      });
    },

    unmount() {
      return new Promise((resolve) => {
        if (dispose) {
          dispose();
          dispose = null;
        }
        resolve();
      });
    },
  };
}
