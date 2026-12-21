import { FLabelSelectors } from "./FLabel.selectors";

/**
 * Selectors for `FFieldset`.
 *
 * @public
 * @since %version%
 * @param selector - The selector for the FFieldset component.
 * @returns An object with selector methods for the FFieldset component.
 */
export function FFieldsetSelectors(selector: string = ":scope") {
    const labelSelectors = FLabelSelectors(`${selector} .label`);

    return Object.freeze({
        /**
         * The base selector for the component.
         *
         * This is the same selector that the consumer provided.
         *
         * @public
         * @since %version%
         * @returns The root selector for the component.
         */
        get selector(): string {
            return selector;
        },

        /**
         * Get the content wrapper element.
         *
         * The content wrapper contains the slotted form controls (radio buttons,
         * checkboxes, etc.).
         *
         * @example Cypress
         *
         * ```ts
         * const { content } = FFieldsetSelectors();
         * cy.get(content()).find("input").should("have.length", 3);
         * ```
         *
         * @example Playwright
         *
         * ```ts
         * const { content } = FFieldsetSelectors();
         * await expect(page.locator(content()).locator("input")).toHaveCount(3);
         * ```
         *
         * @public
         * @since %version%
         * @returns A selector for the content wrapper element.
         */
        content(): string {
            return `${selector} .fieldset__content`;
        },

        /**
         * Get all radio button elements inside the fieldset.
         *
         * Use this to assert the number of radio buttons rendered.
         *
         * @example Cypress
         *
         * ```ts
         * const { radioButtons } = FFieldsetSelectors();
         * cy.get(radioButtons()).should("have.length", 3);
         * ```
         *
         * @example Playwright
         *
         * ```ts
         * const { radioButtons } = FFieldsetSelectors();
         * await expect(page.locator(radioButtons())).toHaveCount(3);
         * ```
         *
         * @public
         * @since %version%
         * @returns A selector for all radio button elements.
         */
        radioButtons(): string {
            return `${selector} .radio-button`;
        },

        /**
         * Get all checkbox elements inside the fieldset.
         *
         * Use this to assert the number of checkboxes rendered.
         *
         * @example Cypress
         *
         * ```ts
         * const { checkboxes } = FFieldsetSelectors();
         * cy.get(checkboxes()).should("have.length", 2);
         * ```
         *
         * @example Playwright
         *
         * ```ts
         * const { checkboxes } = FFieldsetSelectors();
         * await expect(page.locator(checkboxes())).toHaveCount(2);
         * ```
         *
         * @public
         * @since %version%
         * @returns A selector for all checkbox elements.
         */
        checkboxes(): string {
            return `${selector} .checkbox`;
        },

        /**
         * Get the label element selector.
         *
         * Use `FLabelSelectors` for more fine-grained access to label sub-elements.
         *
         * @example Cypress
         *
         * ```ts
         * const { label } = FFieldsetSelectors();
         * cy.get(label()).should("contain.text", "My label");
         * ```
         *
         * @example Playwright
         *
         * ```ts
         * const { label } = FFieldsetSelectors();
         * await expect(page.locator(label())).toContainText("My label");
         * ```
         *
         * @public
         * @since %version%
         * @returns A selector for the label element.
         */
        label(): string {
            return labelSelectors.selector;
        },

        /**
         * Get the description element selector.
         *
         * The description is only present when the `description` slot is used.
         *
         * @example Cypress
         *
         * ```ts
         * const { description } = FFieldsetSelectors();
         * cy.get(description()).should("contain.text", "Enter your full name");
         * ```
         *
         * @example Playwright
         *
         * ```ts
         * const { description } = FFieldsetSelectors();
         * await expect(page.locator(description())).toContainText("Enter your full name");
         * ```
         *
         * @public
         * @since %version%
         * @returns A selector for the description element.
         */
        description(): string {
            return labelSelectors.description();
        },

        /**
         * Get the format description element selector.
         *
         * Only present when the `description` slot is used with format
         * description content.
         *
         * @example Cypress
         *
         * ```ts
         * const { formatDescription } = FFieldsetSelectors();
         * cy.get(formatDescription()).should("contain.text", "YYYY-MM-DD");
         * ```
         *
         * @example Playwright
         *
         * ```ts
         * const { formatDescription } = FFieldsetSelectors();
         * await expect(page.locator(formatDescription())).toContainText("YYYY-MM-DD");
         * ```
         *
         * @public
         * @since %version%
         * @returns A selector for the format description element.
         */
        formatDescription(): string {
            return labelSelectors.formatDescription();
        },

        /**
         * Get the error message element selector.
         *
         * Only present when the field has a validation error.
         *
         * @example Cypress
         *
         * ```ts
         * const { errorMessage } = FFieldsetSelectors();
         * cy.get(errorMessage()).should("contain.text", "This field is required");
         * ```
         *
         * @example Playwright
         *
         * ```ts
         * const { errorMessage } = FFieldsetSelectors();
         * await expect(page.locator(errorMessage())).toContainText("This field is required");
         * ```
         *
         * @public
         * @since %version%
         * @returns A selector for the error message element.
         */
        errorMessage(): string {
            return labelSelectors.errorMessage();
        },
    });
}
