import { colorSchemes } from "../../cypress/color-scheme";
import ICalendarNavbarExample from "./examples/ICalendarNavbarExample.vue";

describe("Visual", () => {
    beforeEach(() => {
        cy.viewport(300, 400);
    });

    for (const colorScheme of colorSchemes) {
        it(colorScheme.description, () => {
            cy.prefersColorScheme(colorScheme.value);
            cy.forcedColors(colorScheme.mode);
            cy.mount(ICalendarNavbarExample);
            cy.toMatchScreenshot();
        });
    }
});
