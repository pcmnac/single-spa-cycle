import run from '@cycle/run';
import xs from 'xstream';
import { describe, expect, it, vi } from 'vitest';
import singleSpaCycle from '../src/single-spa-cycle';

const options = (overrides = {}) => ({
  run: vi.fn(() => vi.fn()),
  drivers: { DOM: () => {} },
  rootComponent: () => ({}),
  ...overrides,
});

describe('configuration', () => {
  it('requires a configuration object', () => {
    expect(() => singleSpaCycle()).toThrow('configuration object');
    expect(() => singleSpaCycle(null)).toThrow('configuration object');
    expect(() => singleSpaCycle('x')).toThrow('configuration object');
  });

  it.each(['run', 'drivers', 'rootComponent'])('requires opts.%s', (key) => {
    expect(() => singleSpaCycle(options({ [key]: null }))).toThrow(
      `opts.${key}`,
    );
  });

  it('returns the three lifecycle functions', () => {
    const lifecycles = singleSpaCycle(options());
    expect(Object.keys(lifecycles).sort()).toEqual([
      'bootstrap',
      'mount',
      'unmount',
    ]);
  });
});

describe('lifecycles with a mocked run', () => {
  it('bootstrap resolves without running the app', async () => {
    const opts = options();
    await expect(singleSpaCycle(opts).bootstrap()).resolves.toBeUndefined();
    expect(opts.run).not.toHaveBeenCalled();
  });

  it('mount runs the root component with the drivers', async () => {
    const opts = options();
    await singleSpaCycle(opts).mount();
    expect(opts.run).toHaveBeenCalledExactlyOnceWith(
      opts.rootComponent,
      opts.drivers,
    );
  });

  it('unmount disposes the app once', async () => {
    const dispose = vi.fn();
    const lifecycles = singleSpaCycle(options({ run: () => dispose }));
    await lifecycles.mount();
    await lifecycles.unmount();
    await lifecycles.unmount();
    expect(dispose).toHaveBeenCalledTimes(1);
  });

  it('unmount before mount does nothing', async () => {
    await expect(singleSpaCycle(options()).unmount()).resolves.toBeUndefined();
  });

  it('can mount again after an unmount', async () => {
    const opts = options();
    const lifecycles = singleSpaCycle(opts);
    await lifecycles.mount();
    await lifecycles.unmount();
    await lifecycles.mount();
    expect(opts.run).toHaveBeenCalledTimes(2);
  });

  it('mount rejects when run throws', async () => {
    const lifecycles = singleSpaCycle(
      options({
        run: () => {
          throw new Error('boom');
        },
      }),
    );
    await expect(lifecycles.mount()).rejects.toThrow('boom');
  });
});

describe('lifecycles with the real @cycle/run', () => {
  it('starts the app on mount and stops its drivers on unmount', async () => {
    const written = [];
    let disposed = false;
    // A write-only driver: it records what the app sends and notes when Cycle disposes it.
    const logDriver = (sink$) => {
      sink$.addListener({ next: (value) => written.push(value) });
      return { dispose: () => (disposed = true) };
    };
    // A source-only driver the app reads from.
    const nameDriver = () => xs.of('single-spa');

    const lifecycles = singleSpaCycle({
      run,
      drivers: { Log: logDriver, Name: nameDriver },
      rootComponent: (sources) => ({
        Log: sources.Name.map((name) => `hello ${name}`),
      }),
    });

    await lifecycles.bootstrap();
    await lifecycles.mount();
    expect(written).toEqual(['hello single-spa']);
    expect(disposed).toBe(false);

    await lifecycles.unmount();
    expect(disposed).toBe(true);
  });
});
