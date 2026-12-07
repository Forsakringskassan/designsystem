import { FTablePageObject } from "../../../cypress";
import Example from "./FTableSelectableChangeExample.vue";

const table = new FTablePageObject();
const selectedCount = "[data-test=selected-count]";

function setSelectionMode(label: "none" | "single" | "multi"): void {
    cy.contains("label", label).click();
}

describe("FTableSelectableChangeExample", () => {
    it("should select all with bulk after enabling multi select", () => {
        cy.mount(Example);

        setSelectionMode("multi");
        table.selectHeaderInput().click();

        table.selectHeaderInput().should("be.checked");
        table.selectInput(1).should("be.checked");
        table.selectInput(2).should("be.checked");
        table.selectInput(3).should("be.checked");
        cy.get(selectedCount).should("contain.text", "Valda rader: 3");
    });

    it("should show correct bulk state after changing to multi select", () => {
        cy.mount(Example);

        setSelectionMode("multi");
        cy.get(selectedCount).should("contain.text", "Valda rader: 0");
        table
            .selectHeaderInput()
            .should("not.be.checked")
            .and("have.prop", "indeterminate", false);

        table.selectInput(1).click();
        table
            .selectHeaderInput()
            .should("not.be.checked")
            .and("have.prop", "indeterminate", true);
        cy.get(selectedCount).should("contain.text", "Valda rader: 1");

        table.selectInput(2).click();
        table.selectInput(3).click();
        table.selectHeaderInput().should("be.checked");
        cy.get(selectedCount).should("contain.text", "Valda rader: 3");
    });

    it("should clear selection when changing selection mode", () => {
        cy.mount(Example);

        setSelectionMode("multi");
        table.selectHeaderInput().click();
        cy.get(selectedCount).should("contain.text", "Valda rader: 3");

        setSelectionMode("single");
        cy.get(selectedCount).should("contain.text", "Valda rader: 0");
        table.selectInput(1).click();
        cy.get(selectedCount).should("contain.text", "Valda rader: 1");

        setSelectionMode("multi");
        cy.get(selectedCount).should("contain.text", "Valda rader: 0");
    });
});
