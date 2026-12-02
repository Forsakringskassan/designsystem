import { FTablePageObject } from "../../../cypress";
import Example from "./FTableSelectableChangeExample.vue";

const table = new FTablePageObject();
const selectedCount = "[data-test=selected-count]";

function setSelectionMode(label: "Inget" | "Enkelval" | "Flerval"): void {
    cy.contains("label", label).click();
}

describe("FTableSelectableChangeExample", () => {
    it("selects all rows with header checkbox after enabling multi select", () => {
        cy.mount(Example);

        setSelectionMode("Flerval");
        table.selectHeaderInput().click();

        table.selectHeaderInput().should("be.checked");
        table.selectInput(1).should("be.checked");
        table.selectInput(3).should("be.checked");
        cy.get(selectedCount).should("contain.text", "Valda rader: 3");
    });

    it("selects rows with keyboard after enabling multi select", () => {
        cy.mount(Example);

        setSelectionMode("Flerval");
        table.cell({ row: 1, col: 2 }).click();
        table.cell({ row: 1, col: 2 }).press(Cypress.Keyboard.Keys.LEFT);
        table.selectInput(1).should("have.focus");
        table.selectInput(1).press(Cypress.Keyboard.Keys.SPACE);

        table.selectInput(1).should("be.checked");
        cy.get(selectedCount).should("contain.text", "Valda rader: 1");

        table.selectInput(1).press(Cypress.Keyboard.Keys.UP);
        table.selectHeaderInput().should("have.focus");
        table.selectHeaderInput().press(Cypress.Keyboard.Keys.SPACE);

        table.selectHeaderInput().should("be.checked");
        cy.get(selectedCount).should("contain.text", "Valda rader: 3");
    });

    it("selects one row at a time after changing from multi to single select", () => {
        cy.mount(Example);

        setSelectionMode("Flerval");
        table.selectInput(1).click();
        table.selectInput(2).click();
        cy.get(selectedCount).should("contain.text", "Valda rader: 2");

        setSelectionMode("Enkelval");
        cy.get(selectedCount).should("contain.text", "Valda rader: 0");
        table.selectInput(1).should("have.attr", "type", "radio");
        table.selectInput(1).click();
        table.selectInput(2).click();

        table.selectInput(1).should("not.be.checked");
        table.selectInput(2).should("be.checked");
        cy.get(selectedCount).should("contain.text", "Valda rader: 1");
    });

    it("clears selection when turning selection off", () => {
        cy.mount(Example);

        setSelectionMode("Flerval");
        table.selectHeaderInput().click();
        cy.get(selectedCount).should("contain.text", "Valda rader: 3");

        setSelectionMode("Inget");

        cy.get(selectedCount).should("contain.text", "Valda rader: 0");
        table.rows().filter("[aria-selected=true]").should("have.length", 0);
    });
});
