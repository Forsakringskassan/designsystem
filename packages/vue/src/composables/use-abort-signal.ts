import { onUnmounted } from "vue";

/**
 * Creates an `AbortSignal` which is aborted when the underlying component is
 * unmounted. Useful for cancelling pending work, e.g. debounced functions or
 * event listeners, when the component goes away.
 *
 * @internal
 */
export function useAbortSignal(): AbortSignal {
    const controller = new AbortController();
    onUnmounted(() => {
        controller.abort();
    });
    return controller.signal;
}
