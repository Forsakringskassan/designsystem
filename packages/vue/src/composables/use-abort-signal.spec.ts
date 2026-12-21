import { defineComponent, h } from "vue";
import { mount } from "@vue/test-utils";
import { expect, it } from "vitest";
import { useAbortSignal } from "./use-abort-signal";

it("should abort signal when component is unmounted", () => {
    expect.assertions(2);
    let signal: AbortSignal | undefined;
    const TestComponent = defineComponent({
        setup() {
            signal = useAbortSignal();
            return () => h("div");
        },
    });
    const wrapper = mount(TestComponent);
    expect(signal?.aborted).toBeFalsy();
    wrapper.unmount();
    expect(signal?.aborted).toBeTruthy();
});
