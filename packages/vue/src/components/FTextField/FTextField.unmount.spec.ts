import { type App, defineComponent } from "vue";
import { ValidationService } from "@fkui/logic";
import { flushPromises, mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { ValidationPlugin } from "../../plugins";
import FTextField from "./FTextField.vue";
import FEmailTextField from "./extendedTextFields/FEmailTextField/FEmailTextField.vue";
import FPhoneTextField from "./extendedTextFields/FPhoneTextField/FPhoneTextField.vue";

/**
 * Mimics vue-i18n (composition mode, `globalInjection: true`) which installs
 * `$t` on `globalProperties` and removes it again when the app is unmounted.
 */
function TranslatePlugin(app: App): void {
    app.config.globalProperties.$t = (key: string) => `translated ${key}`;
    const unmount = app.unmount.bind(app);
    app.unmount = () => {
        unmount();
        Reflect.deleteProperty(app.config.globalProperties, "$t");
    };
}

describe("unmount", () => {
    it("FTextField should not render slot after unmount", async () => {
        expect.assertions(1);
        const Fixture = defineComponent({
            components: { FTextField },
            template: /* HTML */ `
                <f-text-field>{{ $t("label") }}</f-text-field>
            `,
        });
        const errorHandler = vi.fn();
        const wrapper = mount(Fixture, {
            global: {
                plugins: [ValidationPlugin, TranslatePlugin],
                config: { errorHandler },
            },
            attachTo: document.body,
        });
        await flushPromises();
        const input = wrapper.get("input").element;
        ValidationService.addValidatorsToElement(input, { required: {} });
        input.focus();

        wrapper.unmount();
        input.dispatchEvent(new Event("blur"));
        await flushPromises();

        expect(errorHandler).not.toHaveBeenCalled();
    });

    it("FEmailTextField should not render slot after unmount", async () => {
        expect.assertions(1);
        const Fixture = defineComponent({
            components: { FEmailTextField },
            template: /* HTML */ `
                <f-email-text-field>{{ $t("label") }}</f-email-text-field>
            `,
        });
        const errorHandler = vi.fn();
        const wrapper = mount(Fixture, {
            global: {
                plugins: [ValidationPlugin, TranslatePlugin],
                config: { errorHandler },
            },
            attachTo: document.body,
        });
        await flushPromises();
        const input = wrapper.get("input").element;
        ValidationService.addValidatorsToElement(input, { required: {} });
        input.focus();

        wrapper.unmount();
        input.dispatchEvent(new Event("blur"));
        await flushPromises();

        expect(errorHandler).not.toHaveBeenCalled();
    });

    it("FPhoneTextField should not render slot after unmount", async () => {
        expect.assertions(1);
        const Fixture = defineComponent({
            components: { FPhoneTextField },
            template: /* HTML */ `
                <f-phone-text-field>{{ $t("label") }}</f-phone-text-field>
            `,
        });
        const errorHandler = vi.fn();
        const wrapper = mount(Fixture, {
            global: {
                plugins: [ValidationPlugin, TranslatePlugin],
                config: { errorHandler },
            },
            attachTo: document.body,
        });
        await flushPromises();
        const input = wrapper.get("input").element;
        ValidationService.addValidatorsToElement(input, { required: {} });
        input.focus();

        wrapper.unmount();
        input.dispatchEvent(new Event("blur"));
        await flushPromises();

        expect(errorHandler).not.toHaveBeenCalled();
    });
});
