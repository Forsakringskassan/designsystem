import {
    type Component,
    type DefineComponent,
    defineComponent,
    reactive,
} from "vue";
import { FTextFieldPageObject } from "../../../../cypress";
import FNumericTextField from "./FNumericTextField.vue";

function defineTestComponent(
    textFieldTemplate: string,
    components: Record<string, Component>,
    /* eslint-disable-next-line @typescript-eslint/no-explicit-any -- technical debt */
): DefineComponent<any, any> {
    return defineComponent({
        name: "TestComponent",
        template: /* HTML */ `
            <button
                data-test="toggleButton"
                type="button"
                class="button"
                @click="onClickToggleShowTextField"
            >
                Toggle showing text field
            </button>
            ${textFieldTemplate}
        `,
        components,
        data() {
            return {
                show: true,
                value: "",
            };
        },
        methods: {
            onClickToggleShowTextField(): void {
                this.show = !this.show;
            },
        },
    });
}

const textField = new FTextFieldPageObject(`[data-test="textField"]`);
const toggleButtonSelector = `[data-test="toggleButton"]`;

it("should retain correct error message when existence is toggled off and on (wrong format and too long)", () => {
    // Given
    const TestComponent = defineTestComponent(
        /* HTML */ `
            <f-numeric-text-field
                v-if="show"
                v-model="value"
                v-test="'textField'"
                v-validation.required.maxLength="{
                maxLength: { length: 3 },
            }"
            >
                Test
            </f-numeric-text-field>
        `,
        /* eslint-disable-next-line @typescript-eslint/no-unsafe-assignment -- false positive (vue-tsc) */
        { FNumericTextField },
    );
    cy.mount(TestComponent);

    textField.enter("Wrong format and too long");
    textField.label.errorMessage().should("be.visible");
    textField.label
        .errorMessage()
        .invoke("text")
        .invoke("trim")
        .then((expectedErrorMessage) => {
            // When
            cy.get(toggleButtonSelector).click();
            textField.el().should("not.exist");
            cy.get(toggleButtonSelector).click();
            textField.el().should("be.visible");

            // Then
            textField.label.errorMessage().should("be.visible");
            textField.label
                .errorMessage()
                .invoke("text")
                .invoke("trim")
                .should("equal", expectedErrorMessage);
        });
});

it("should retain correct error message when existance is toggled off and on (wrong format)", () => {
    // Given
    const TestComponent = defineTestComponent(
        /* HTML */ `
            <f-numeric-text-field
                v-if="show"
                v-model="value"
                v-test="'textField'"
                v-validation.required.maxLength="{
                maxLength: { length: 20 },
            }"
            >
                Test
            </f-numeric-text-field>
        `,
        /* eslint-disable-next-line @typescript-eslint/no-unsafe-assignment -- false positive (vue-tsc) */
        { FNumericTextField },
    );
    cy.mount(TestComponent);

    textField.enter("Wrong format");
    textField.label.errorMessage().should("be.visible");
    textField.label
        .errorMessage()
        .invoke("text")
        .invoke("trim")
        .then((expectedErrorMessage) => {
            // When
            cy.get(toggleButtonSelector).click();
            textField.el().should("not.exist");
            cy.get(toggleButtonSelector).click();
            textField.el().should("be.visible");

            // Then
            textField.label.errorMessage().should("be.visible");
            textField.label
                .errorMessage()
                .invoke("text")
                .invoke("trim")
                .should("equal", expectedErrorMessage);
        });
});

it("should show format error message when v-model has wrong value upon mount", () => {
    // Given
    const TestComponent = defineComponent({
        name: "TestComponent",
        template: /* HTML */ `
            <f-numeric-text-field
                v-model="value"
                v-test="'textField'"
                v-validation.required.maxLength="{
                maxLength: { length: 3 },
            }"
            >
                Test
            </f-numeric-text-field>
        `,
        components: { FNumericTextField },
        data() {
            return {
                value: "Malformatted and too long",
            };
        },
    });
    cy.mount(TestComponent);

    textField.label.errorMessage().should("be.visible");
    textField.label
        .errorMessage()
        .invoke("text")
        .invoke("trim")
        .should("equal", "Du har fyllt i ett ogiltigt tecken. Fyll i siffror.");
});

it("should have 20 characters max length as default", () => {
    const data = reactive<{ value: string | number }>({ value: "" });
    const TestComponent = defineComponent({
        name: "TestComponent",
        template: /* HTML */ `
            <f-numeric-text-field v-model="value" v-test="'textField'">
                Test
            </f-numeric-text-field>
        `,
        components: { FNumericTextField },
        data() {
            return data;
        },
    });
    cy.mount(TestComponent);

    textField.input().type("10000000000000000000000000000000");
    textField.input().should("have.value", "10000000000000000000");
    textField
        .input()
        .blur()
        .then(() => expect(data.value).equal(10_000_000_000_000_000_000));
});

it("should allow max length", () => {
    const data = reactive<{ value: string | number }>({ value: "" });
    const TestComponent = defineComponent({
        name: "TestComponent",
        template: /* HTML */ `
            <f-numeric-text-field
                v-model="value"
                v-test="'textField'"
                :maxLength="4"
            >
                Test
            </f-numeric-text-field>
        `,
        components: { FNumericTextField },
        data() {
            return data;
        },
    });
    cy.mount(TestComponent);

    textField.input().type("123456789");
    textField.input().should("have.value", "1234");
    textField
        .input()
        .blur()
        .then(() => expect(data.value).equal(1234));
});
