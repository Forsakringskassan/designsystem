import { h } from "vue";
import { shallowMount } from "@vue/test-utils";
import { expect, it } from "vitest";
import { FCheckboxField, FFieldset, FRadioField } from "../components";
import { TestDirective } from "../plugins";
import { FFieldsetSelectors } from "./FFieldset.selectors";

it("should use default selector when no selector was given", () => {
    expect.assertions(2);
    const wrapper = shallowMount(FFieldset);
    const { selector } = FFieldsetSelectors();
    const root = wrapper.get(selector);
    expect(selector).toBe(":scope");
    expect(root.classes()).toContain("fieldset");
});

it("should handle explicit selector (v-test directive)", () => {
    expect.assertions(2);

    const wrapper = shallowMount(
        {
            template: `<div><f-fieldset v-test="'foo'"></f-fieldset></div>`,
            components: { FFieldset },
        },
        {
            global: {
                stubs: { FFieldset: false },
                directives: { test: TestDirective },
            },
        },
    );

    const { selector } = FFieldsetSelectors('[data-test="foo"]');
    const root = wrapper.get(selector);
    expect(selector).toBe('[data-test="foo"]');
    expect(root.classes()).toContain("fieldset");
});

it("should use explicit selector when custom selector was given", () => {
    expect.assertions(2);
    const wrapper = shallowMount(FFieldset, {
        attrs: { "data-test": "foo" },
    });
    const { selector } = FFieldsetSelectors('[data-test="foo"]');
    const root = wrapper.get(selector);
    expect(selector).toBe('[data-test="foo"]');
    expect(root.classes()).toContain("fieldset");
});

it("content() should return the content element", () => {
    expect.assertions(1);
    const wrapper = shallowMount(FFieldset, {
        slots: {
            label: "My Label",
            default: "My content",
        },
    });
    const { content } = FFieldsetSelectors();
    expect(wrapper.get(content()).text()).toBe("My content");
});

it("radioButtons() should return all radio button elements", () => {
    expect.assertions(2);

    const wrapper = shallowMount(FFieldset, {
        slots: {
            label: "My Label",
            default: () => [
                h(FRadioField, { value: "Radio1" }, () => "Radio 1"),
                h(FRadioField, { value: "Radio2" }, () => "Radio 2"),
            ],
        },
        global: {
            stubs: { FRadioField: false },
        },
    });

    const { radioButtons } = FFieldsetSelectors();
    const els = wrapper.findAll(radioButtons());
    expect(els).toHaveLength(2);
    expect(els[1].text()).toBe("Radio 2");
});

it("checkboxes() should return all checkbox elements", () => {
    expect.assertions(2);

    const wrapper = shallowMount(FFieldset, {
        slots: {
            label: "My Label",
            default: () => [
                h(FCheckboxField, { value: "Check1" }, () => "Check 1"),
                h(FCheckboxField, { value: "Check2" }, () => "Check 2"),
                h(FCheckboxField, { value: "Check3" }, () => "Check 3"),
            ],
        },
        global: {
            stubs: { FCheckboxField: false },
        },
    });

    const { checkboxes } = FFieldsetSelectors();
    const els = wrapper.findAll(checkboxes());
    expect(els).toHaveLength(3);
    expect(els[1].text()).toBe("Check 2");
});

it("label() should return the label element", () => {
    expect.assertions(1);
    const wrapper = shallowMount(FFieldset, {
        slots: {
            label: "My Label",
        },
    });
    const { label } = FFieldsetSelectors();
    const el = wrapper.get(label());
    expect(el.text()).toBe("My Label");
});

it("errorMessage() should show the error message element when present", async () => {
    expect.assertions(1);
    const wrapper = shallowMount(FFieldset, {
        slots: {
            label: "Label",
        },
    });

    await wrapper.setData({
        validity: {
            validityMode: "ERROR",
            validationMessage: "Some error",
        },
    });

    const { errorMessage } = FFieldsetSelectors();
    expect(wrapper.get(errorMessage()).text()).toBe("Some error");
});

it("description() should exist if description slot is used", () => {
    expect.assertions(1);

    const wrapper = shallowMount(FFieldset, {
        slots: {
            label: "Label",
            description: /* HTML */ `
                <template #description="{ descriptionClass }">
                    <span :class="descriptionClass">Description</span>
                </template>
            `,
        },
        global: {
            stubs: { FLabel: false },
        },
    });

    const { description } = FFieldsetSelectors();
    expect(wrapper.get(description()).text()).toBe("Description");
});

it("formatDescription() should be able to exist if description slot is used", () => {
    expect.assertions(1);

    const wrapper = shallowMount(FFieldset, {
        slots: {
            label: "Label",
            description: /* HTML */ `
                <template #description="{ formatDescriptionClass }">
                    <span :class="formatDescriptionClass">Format</span>
                </template>
            `,
        },
        global: {
            stubs: { FLabel: false },
        },
    });

    const { formatDescription } = FFieldsetSelectors();
    expect(wrapper.get(formatDescription()).text()).toBe("Format");
});
