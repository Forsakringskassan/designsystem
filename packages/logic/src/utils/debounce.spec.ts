import { type Mock, beforeEach, describe, expect, it, vi } from "vitest";
import { debounce } from "./debounce";

let func: Mock;
let debouncedFunction: () => void;

beforeEach(() => {
    func = vi.fn();
    debouncedFunction = debounce(func, 100);
});

it("should call function after delay-period", () => {
    expect.assertions(3);
    vi.useFakeTimers();

    debouncedFunction();
    expect(func).not.toHaveBeenCalled();

    vi.advanceTimersByTime(50);
    expect(func).not.toHaveBeenCalled();

    vi.advanceTimersByTime(50);
    expect(func).toHaveBeenCalledTimes(1);
});

it("should only call function once and delayed if debouncedFunction is called during delay-period", () => {
    expect.assertions(4);
    vi.useFakeTimers();

    debouncedFunction();
    expect(func).not.toHaveBeenCalled();

    vi.advanceTimersByTime(50);
    expect(func).not.toHaveBeenCalled();

    debouncedFunction();

    vi.advanceTimersByTime(50);
    expect(func).not.toHaveBeenCalled();

    vi.advanceTimersByTime(50);
    expect(func).toHaveBeenCalledTimes(1);
});

it("should call function before timeout with immediate set to true", () => {
    expect.assertions(4);
    vi.useFakeTimers();

    /* eslint-disable-next-line @typescript-eslint/no-deprecated -- testing legacy signature */
    debouncedFunction = debounce(func, 100, true);

    debouncedFunction();
    expect(func).toHaveBeenCalled();
    expect(func).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(50);
    expect(func).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(50);
    expect(func).toHaveBeenCalledTimes(1);
});

it("should call function before timeout with options.immediate set to true", () => {
    expect.assertions(3);
    vi.useFakeTimers();

    debouncedFunction = debounce(func, 100, { immediate: true });

    debouncedFunction();
    expect(func).toHaveBeenCalledTimes(1);

    debouncedFunction();
    expect(func).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(100);
    expect(func).toHaveBeenCalledTimes(1);
});

it("should pass arguments and `this` when immediate is set", () => {
    expect.assertions(3);
    vi.useFakeTimers();

    const context = { name: "context" };
    let receivedThis: unknown = undefined;
    const spy = vi.fn(function (this: unknown, ..._args: unknown[]) {
        receivedThis = this; // eslint-disable-line @typescript-eslint/no-this-alias -- capturing `this` under test
    });
    const debounced = debounce(spy, 100, { immediate: true });

    debounced.call(context, "a", 1);
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith("a", 1);
    expect(receivedThis).toBe(context);
});

it("should call function with latest arguments and `this` after delay", () => {
    expect.assertions(3);
    vi.useFakeTimers();

    const context = { name: "context" };
    let receivedThis: unknown = undefined;
    const spy = vi.fn(function (this: unknown, ..._args: unknown[]) {
        receivedThis = this; // eslint-disable-line @typescript-eslint/no-this-alias -- capturing `this` under test
    });
    const debounced = debounce(spy, 100);

    debounced.call(context, "first");
    debounced.call(context, "second");
    vi.advanceTimersByTime(100);

    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith("second");
    expect(receivedThis).toBe(context);
});

describe("signal", () => {
    it("should not call function when aborted before delay", () => {
        expect.assertions(1);
        vi.useFakeTimers();

        const controller = new AbortController();
        const debounced = debounce(func, 100, { signal: controller.signal });

        debounced();
        vi.advanceTimersByTime(50);
        controller.abort();
        vi.advanceTimersByTime(100);
        expect(func).not.toHaveBeenCalled();
    });

    it("should ignore calls after being aborted", () => {
        expect.assertions(1);
        vi.useFakeTimers();

        const controller = new AbortController();
        const debounced = debounce(func, 100, { signal: controller.signal });

        controller.abort();
        debounced();
        vi.advanceTimersByTime(100);
        expect(func).not.toHaveBeenCalled();
    });

    it("should ignore calls after being aborted with immediate set", () => {
        expect.assertions(1);
        vi.useFakeTimers();

        const controller = new AbortController();
        const debounced = debounce(func, 100, {
            immediate: true,
            signal: controller.signal,
        });

        controller.abort();
        debounced();
        vi.advanceTimersByTime(100);
        expect(func).not.toHaveBeenCalled();
    });

    it("should never call function when signal is already aborted", () => {
        expect.assertions(1);
        vi.useFakeTimers();

        const debounced = debounce(func, 100, { signal: AbortSignal.abort() });

        debounced();
        vi.advanceTimersByTime(100);
        expect(func).not.toHaveBeenCalled();
    });

    it("should be a no-op to abort when nothing is pending", () => {
        expect.assertions(2);
        vi.useFakeTimers();

        const controller = new AbortController();
        const debounced = debounce(func, 100, { signal: controller.signal });

        debounced();
        vi.advanceTimersByTime(100);
        expect(func).toHaveBeenCalledTimes(1);

        expect(() => {
            controller.abort();
        }).not.toThrow();
    });

    it("should call function as usual when signal is not aborted", () => {
        expect.assertions(1);
        vi.useFakeTimers();

        const controller = new AbortController();
        const debounced = debounce(func, 100, { signal: controller.signal });

        debounced();
        debounced();
        vi.advanceTimersByTime(100);
        expect(func).toHaveBeenCalledTimes(1);
    });
});
