/** Options for {@link singleSpaCycle}. */
export interface SingleSpaCycleOptions<Drivers = object> {
  /** Cycle's `run(main, drivers)` (for example from `@cycle/run`); it returns a function that disposes the app. */
  run: (main: (sources: any) => any, drivers: Drivers) => () => void;
  /** The Cycle drivers, passed to `run`. */
  drivers: Drivers;
  /** The Cycle `main` function of the application. */
  rootComponent: (sources: any) => any;
}

/** The single-spa lifecycle functions of the application. */
export interface SingleSpaCycleLifecycles {
  bootstrap(): Promise<void>;
  mount(): Promise<void>;
  unmount(): Promise<void>;
}

/** Builds the single-spa lifecycle functions for a Cycle.js application. */
export default function singleSpaCycle<Drivers = object>(
  options: SingleSpaCycleOptions<Drivers>,
): SingleSpaCycleLifecycles;
