/**
 * Options for `debounce()`.
 *
 * @public
 */
export interface DebounceOptions {
    /**
     * Whether the function should be called at the beginning of the delay
     * (before the timeout) instead of the end.
     *
     * Default is `false`.
     */
    immediate?: boolean;

    /**
     * Signal used to cancel the debounced function. When aborted, any pending
     * call is cleared and all later calls are ignored.
     */
    signal?: AbortSignal;
}

/**
 * Executes a function when it stops being invoked for n seconds. Usually used together with resize,
 * scroll and keyup/keydown-events to improve application's performance.
 *
 * Example:
 *
 * ```
 *    window.addEventListener(
 *        'resize',
 *        debounce(computationalHeavyFunction, 1000),
 *    );
 * ```
 *
 * This will call the `computationalHeavyFunction` once if the resize-event hasn't been sent for 1000 ms.
 *
 * Example with immediate-flag:
 *
 * ```
 *    window.addEventListener(
 *        'resize',
 *        debounce(computationalHeavyFunction, 1000, { immediate: true }),
 *    );
 * ```
 *
 * This will call the `computationalHeavyFunction` once BEFORE the resize-event has finished,
 * and thereafter will not be able to be called again until the timeout has finished
 *
 * Example with cancellation:
 *
 * ```
 *    const controller = new AbortController();
 *    const debounced = debounce(computationalHeavyFunction, 1000, {
 *        signal: controller.signal,
 *    });
 *
 *    // later, e.g. when the component is unmounted
 *    controller.abort();
 * ```
 *
 * Aborting the signal clears any pending call and all later calls to the debounced
 * function are ignored.
 *
 * @public
 * @param func - Function to be debounced.
 * @param delay - Function execution threshold in milliseconds.
 * @param options - Debounce options.
 */
/* eslint-disable-next-line @typescript-eslint/no-unnecessary-type-parameters -- technical debt */
export function debounce<TThis, TArgs extends unknown[], TReturn>(
    this: TThis,
    func: (this: TThis, ...args: TArgs) => TReturn,
    delay: number,
    options?: DebounceOptions,
): (...args: TArgs) => void;

/**
 * Executes a function when it stops being invoked for n seconds.
 *
 * @public
 * @deprecated Use `debounce(func, delay, { immediate })` instead.
 * @param func - Function to be debounced.
 * @param delay - Function execution threshold in milliseconds.
 * @param immediate - Whether the function should be called at the beginning of the delay (Before the timeout) instead of the end.
 * Default is false.
 */
/* eslint-disable-next-line @typescript-eslint/no-unnecessary-type-parameters -- technical debt */
export function debounce<TThis, TArgs extends unknown[], TReturn>(
    this: TThis,
    func: (this: TThis, ...args: TArgs) => TReturn,
    delay: number,
    immediate?: boolean,
): (...args: TArgs) => void;

export function debounce<TThis, TArgs extends unknown[], TReturn>(
    this: TThis,
    func: (this: TThis, ...args: TArgs) => TReturn,
    delay: number,
    options: DebounceOptions | boolean = {},
): (...args: TArgs) => void {
    const { immediate = false, signal }: DebounceOptions =
        typeof options === "boolean" ? { immediate: options } : options;
    let timeout: ReturnType<typeof setTimeout> | null = null;

    signal?.addEventListener(
        "abort",
        () => {
            if (timeout === null) {
                return;
            }
            clearTimeout(timeout);
            timeout = null;
        },
        { once: true },
    );

    return function functionToExecute(this: TThis, ...args: TArgs): void {
        if (signal?.aborted) {
            return;
        }

        const timedOutFunction = (): void => {
            timeout = null;
            if (!immediate) {
                func.apply(this, args);
            }
        };

        const callNow = immediate && !timeout;

        if (timeout !== null) {
            clearTimeout(timeout);
        }

        timeout = setTimeout(timedOutFunction, delay);

        if (callNow) {
            func.apply(this, args);
        }
    };
}
