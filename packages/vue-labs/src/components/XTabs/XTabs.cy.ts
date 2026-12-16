import { type DefineComponent, defineComponent } from "vue";
import XTab from "./XTab.vue";
import XTabs from "./XTabs.vue";

function createComponent(template: string): DefineComponent {
    return defineComponent({
        template,
        components: { XTabs, XTab },
    });
}

describe("XTabs", () => {
    const defaultTemplate = `
        <x-tabs>
            <x-tab title="Tab 1">
                <h1>Tab 1</h1>
                <p>Tab 1 content</p>
            </x-tab>
            <x-tab title="Tab 2">
                <h1>Tab 2</h1>
                <p>Tab 2 content</p>
            </x-tab>
            <x-tab title="Tab 3">
                <h1>Tab 3</h1>
                <p>Tab 3 content</p>
            </x-tab>
            <x-tab title="Tab 4">
                <h1>Tab 4</h1>
                <p>Tab 4 content</p>
            </x-tab>
            <x-tab title="Tab 5">
                <h1>Tab 5</h1>
                <p>Tab 5 content</p>
            </x-tab>
            <x-tab title="Tab 6">
                <h1>Tab 6</h1>
                <p>Tab 6 content</p>
            </x-tab>
            <x-tab title="Tab 7">
                <h1>Tab 7</h1>
                <p>Tab 7 content</p>
            </x-tab>
        </x-tabs>
    `;

    it("should display first tab as default", () => {
        cy.mount(createComponent(defaultTemplate));

        cy.get("h1:visible").should("have.text", "Tab 1");
        cy.get("button").eq(1).should("have.attr", "aria-selected", "true");
    });

    it("should render other tab content when clicking on tab", () => {
        cy.mount(createComponent(defaultTemplate));

        cy.get("button").eq(2).should("have.attr", "aria-selected", "false");

        cy.get("button").eq(2).click();

        cy.get("button").eq(2).should("have.attr", "aria-selected", "true");
        cy.get("h1:visible").should("have.text", "Tab 2");
    });

    describe("keyboard navigation", () => {
        it("should render other tab content when arrowing right to tab", () => {
            cy.mount(createComponent(defaultTemplate));

            cy.get("button").eq(2).click();
            cy.focused().type("{rightArrow}");
            cy.get("h1:visible").should("have.text", "Tab 3");
        });

        it("should render other tab content when arrowing left to tab", () => {
            cy.mount(createComponent(defaultTemplate));

            cy.get("button").eq(2).click();
            cy.focused().type("{leftArrow}");
            cy.get("h1:visible").should("have.text", "Tab 1");
        });

        it("should not allow circular arrowing to the left", () => {
            cy.mount(createComponent(defaultTemplate));

            cy.get("button").eq(2).click();
            cy.focused().type("{leftArrow}");
            cy.focused().type("{leftArrow}");
            cy.get("h1:visible").should("have.text", "Tab 1");
        });

        it("should not allow circular arrowing to the right", () => {
            cy.mount(createComponent(defaultTemplate));

            cy.get("button").eq(6).click();
            cy.focused().type("{rightArrow}");
            cy.focused().type("{rightArrow}");
            cy.get("h1:visible").should("have.text", "Tab 7");
        });

        it("should show hidden tab when arrowing to the right", () => {
            cy.mount(createComponent(defaultTemplate));
            const windowWidth = Cypress.config("viewportWidth");

            // Should be outside viewport
            cy.get("button")
                .eq(7)
                .should(($el) => {
                    const rect = $el[0].getBoundingClientRect();
                    expect(rect.right).to.be.greaterThan(windowWidth);
                });

            cy.get("button").eq(6).click();
            cy.focused().type("{rightArrow}");

            // Should be inside viewport
            cy.get("button")
                .eq(7)
                .should(($el) => {
                    const rect = $el[0].getBoundingClientRect();
                    expect(rect.right).to.be.lessThan(windowWidth);
                });
        });

        it("should show hidden tab when arrowing to the left", () => {
            cy.mount(createComponent(defaultTemplate));

            cy.get("button").eq(6).click();
            cy.focused().type("{rightArrow}");

            // Should be outside viewport
            cy.get("button")
                .eq(1)
                .should(($el) => {
                    const rect = $el[0].getBoundingClientRect();
                    expect(rect.left).to.be.lessThan(0);
                });

            cy.focused().type(Cypress._.repeat("{leftArrow}", 6));

            // Should be inside viewport
            cy.get("button")
                .eq(1)
                .should(($el) => {
                    const rect = $el[0].getBoundingClientRect();
                    expect(rect.left).to.be.greaterThan(0);
                });
        });
    });

    describe("overflow buttons", () => {
        it("should show right overflow button when more tabs to the right", () => {
            cy.mount(createComponent(defaultTemplate));
            cy.get(".tabs-overflow-button--right").should("be.visible");
        });

        it("should not show right overflow button when no more tabs to the right", () => {
            cy.mount(createComponent(defaultTemplate));

            cy.get("button").eq(6).click();
            cy.focused().type("{rightArrow}");

            cy.get(".tabs-overflow-button--right").should("not.be.visible");
        });

        it("should show left overflow button when more tabs to the left", () => {
            cy.mount(createComponent(defaultTemplate));

            cy.get("button").eq(6).click();
            cy.focused().type("{rightArrow}");

            cy.get(".tabs-overflow-button--left").should("be.visible");
        });

        it("should not show left overflow button when no more tabs to the left", () => {
            cy.mount(createComponent(defaultTemplate));
            cy.get(".tabs-overflow-button--left").should("not.be.visible");
        });

        it("should show hidden tab to the right when clicking right overflow button", () => {
            cy.mount(createComponent(defaultTemplate));
            const windowWidth = Cypress.config("viewportWidth");

            // Should be outside viewport
            cy.get("button")
                .eq(7)
                .should(($el) => {
                    const rect = $el[0].getBoundingClientRect();
                    expect(rect.right).to.be.greaterThan(windowWidth);
                });

            cy.get(".tabs-overflow-button--right").click(); // Shows entire Tab 6
            cy.get(".tabs-overflow-button--right").click(); // Shows entire Tab 7

            // Should be inside viewport
            cy.get("button")
                .eq(7)
                .should(($el) => {
                    const rect = $el[0].getBoundingClientRect();
                    expect(rect.right).to.be.lessThan(windowWidth);
                });
        });

        it("should show hidden tab to the left when clicking left overflow button", () => {
            cy.mount(createComponent(defaultTemplate));

            cy.get("button").eq(6).click();
            cy.focused().type("{rightArrow}");

            // Should be outside viewport
            cy.get("button")
                .eq(1)
                .should(($el) => {
                    const rect = $el[0].getBoundingClientRect();
                    expect(rect.left).to.be.lessThan(0);
                });

            cy.get(".tabs-overflow-button--left").click(); // Shows entire Tab 2
            cy.get(".tabs-overflow-button--left").click(); // Shows entire Tab 1

            // Should be inside viewport
            cy.get("button")
                .eq(1)
                .should(($el) => {
                    const rect = $el[0].getBoundingClientRect();
                    expect(rect.left).to.be.greaterThan(0);
                });
        });
    });
});
