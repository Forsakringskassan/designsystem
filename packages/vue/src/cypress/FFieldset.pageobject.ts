import { FFieldsetSelectors } from "../selectors";

import { FCheckboxFieldPageObject } from "./FCheckboxField.pageobject";
import { FLabelPageObject } from "./FLabel.pageobject";
import { FRadioFieldPageObject } from "./FRadioField.pageobject";
import { FTooltipPageObject } from "./FTooltip.pageobject";
import { type BasePageObject, type DefaultCypressChainable } from "./common";

/**
 * @public
 */
export class FFieldsetPageObject implements BasePageObject {
    private _selectors: ReturnType<typeof FFieldsetSelectors>;

    public label: FLabelPageObject;
    public tooltip: FTooltipPageObject;

    /**
     * @param selector - the root of the fieldset, usually `<div class="radio-button-group">...</div>` or `<div class="checkbox-group">...</div>`.
     */
    public constructor(selector: string) {
        this._selectors = FFieldsetSelectors(selector);
        this.label = new FLabelPageObject(this._selectors.label());
        this.tooltip = new FTooltipPageObject(`${this.selector} .tooltip`);
    }

    public get selector(): string {
        return this._selectors.selector;
    }

    public el(): DefaultCypressChainable {
        return cy.get(this._selectors.selector);
    }

    public content(): DefaultCypressChainable {
        return cy.get(this._selectors.content());
    }

    public radioButton(buttonSelector: string): FRadioFieldPageObject {
        return new FRadioFieldPageObject(
            `${this._selectors.selector} ${buttonSelector}`,
        );
    }

    public numberOfRadio(): Cypress.Chainable<number> {
        return cy.get(this._selectors.radioButtons()).then((el) => {
            return el.length;
        });
    }

    public checkBox(checkboxSelector: string): FCheckboxFieldPageObject {
        return new FCheckboxFieldPageObject(
            `${this._selectors.selector} ${checkboxSelector}`,
        );
    }

    public numberOfCheckboxes(): Cypress.Chainable<number> {
        return cy.get(this._selectors.checkboxes()).then((el) => {
            return el.length;
        });
    }
}
