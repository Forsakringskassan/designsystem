import { type Mock, beforeEach, expect, it, vi } from "vitest";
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
