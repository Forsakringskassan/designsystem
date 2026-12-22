import { defineComponent } from "vue";
import { FDate } from "@fkui/date";
import { ValidationService } from "@fkui/logic";
import {
    DensityWrapper,
    densityWrapperHeight,
    densityWrapperWidth,
} from "@fkui/test-utils/vue";
import {
    AlertScreenReaderPageObject,
    FDatepickerFieldPageobject,
    IPopupPageObject,
} from "../../cypress";
import FDatepickerField from "./FDatepickerField.vue";
import FDatepickerFieldIconExample from "./examples/FDatepickerFieldIconExample.vue";

const NBSP = "\u{A0}";

const datepickerField = new FDatepickerFieldPageobject(".datepicker-field");
const popup = new IPopupPageObject();
const alertScreenReader = new AlertScreenReaderPageObject();

const VIEWPORT = {
    DESKTOP: { width: 800, height: 600 }, // show weeknumbers
    MOBILE: { width: 320, height: 600 },
    SHORT: { width: 1024, height: 300 }, // low enough height to result in no valid popup candidate
    SMALL: { width: 200, height: 100 }, // small screenshot
};

const today = new Date(2022, 11, 24);

const forcedColorModes = ["none", "dark", "light"] as const;

/* eslint-disable-next-line unicorn/no-unnecessary-parameters -- dont want to use global variable */
function setDate(date: Date): void {
    cy.clock(date, ["Date"]);
}

function setViewport(viewPort: { height: number; width: number }): void {
    cy.viewport(viewPort.width, viewPort.height);
}

describe("pristine", () => {
    beforeEach(() => {
        setDate(today);
        cy.mount(FDatepickerField);
    });

    it("should have approved design", () => {
        setViewport(VIEWPORT.SMALL);
        cy.toMatchScreenshot();
    });

    it("should set calendar button sr-text", () => {
        datepickerField
            .toggleCalendarButton()
            .should("contain.text", "Välj datum");
    });

    it("should set calendar button not expanded", () => {
        datepickerField
            .toggleCalendarButton()
            .should("have.attr", "aria-expanded", "false");
    });
});

describe("enter a valid date and leave textfield", () => {
    beforeEach(() => {
        setDate(today);
        cy.mount(FDatepickerField);
        datepickerField.input().type("2022-03-01");
        datepickerField.input().blur();
    });

    it("should have approved design", () => {
        setViewport(VIEWPORT.SMALL);
        cy.toMatchScreenshot();
    });

    it("should show no error message", () => {
        datepickerField.textFieldErrorMessage().should("not.exist");
    });

    it("should set calendar button sr-text", () => {
        datepickerField
            .toggleCalendarButton()
            .should(
                "contain.text",
                `Ändra datum tisdag${NBSP}1${NBSP}mars${NBSP}2022`,
            );
    });
});

describe("enter an invalid date and leave textfield", () => {
    beforeEach(() => {
        setDate(today);
        cy.viewport(300, 130);

        cy.mount(FDatepickerField);
        datepickerField.input().type("asdf");
        datepickerField.input().blur();
    });

    it("should have approved design", () => {
        cy.toMatchScreenshot();
    });

    it("should show error message", () => {
        datepickerField.textFieldErrorMessage().should("exist");
    });

    it("should set calendar button sr-text", () => {
        datepickerField
            .toggleCalendarButton()
            .should("contain.text", "Välj datum");
    });
});

describe("enter an invalid date format and leave textfield", () => {
    beforeEach(() => {
        setDate(today);
        cy.mount(FDatepickerField);
        datepickerField.input().type("2022-02-31");
        datepickerField.input().blur();
    });

    it("should show error message", () => {
        datepickerField.textFieldErrorMessage().should("exist");
    });

    it("should set calendar button sr-text", () => {
        datepickerField
            .toggleCalendarButton()
            .should("contain.text", "Välj datum");
    });
});

describe("enter an invalid date and open calendar", () => {
    beforeEach(() => {
        const template = /* HTML */ `
            <div>
                <div style="height: 1000px;"></div>
                <f-datepicker-field />
                <div style="height: 1000px;"></div>
            </div>
        `;

        setDate(today);
        setViewport(VIEWPORT.MOBILE);
        cy.mount(
            defineComponent({
                template,
                components: { FDatepickerField },
            }),
        );
    });

    it("should keep field in view when error message is removed", () => {
        datepickerField.input().type("invalid");
        datepickerField.input().blur();
        datepickerField.textFieldErrorMessage().should("exist");
        datepickerField.toggleCalendarButton().click();
        datepickerField.calendarCaption().should("have.focus");

        /* place the input just below the top of the viewport, so the error
         * message above it is only partially visible, and prevent cypress from
         * scrolling when clicking */
        datepickerField
            .input()
            .scrollIntoView({ offset: { top: -7, left: 0 } });
        datepickerField
            .dayButton("2022-12-15")
            .click({ scrollBehavior: false });

        datepickerField.input().should("have.value", "2022-12-15");
        datepickerField.calendar().should("not.exist");
        datepickerField.textFieldErrorMessage().should("not.exist");
        datepickerField.el().should(($field) => {
            const { top, bottom } = $field[0].getBoundingClientRect();
            expect(top).to.be.at.least(0);
            expect(bottom).to.be.at.most(VIEWPORT.MOBILE.height);
        });
    });
});

describe("enter default mindate", () => {
    it("should not show error message", () => {
        setDate(today);
        cy.mount(FDatepickerField);
        datepickerField.input().type("2012-12-24");
        datepickerField.input().blur();
        datepickerField.textFieldErrorMessage().should("not.exist");
    });
});

describe("enter day before default mindate", () => {
    it("should show error message", () => {
        setDate(today);
        cy.mount(FDatepickerField);
        datepickerField.input().type("2012-12-23");
        datepickerField.input().blur();
        datepickerField.textFieldErrorMessage().should("exist");
    });
});

describe("enter default maxdate", () => {
    it("should not show error message", () => {
        setDate(today);
        cy.mount(FDatepickerField);
        datepickerField.input().type("2032-12-24");
        datepickerField.input().blur();
        datepickerField.textFieldErrorMessage().should("not.exist");
    });
});

describe("enter day after default maxdate", () => {
    it("should show error message", () => {
        setDate(today);
        cy.mount(FDatepickerField);
        datepickerField.input().type("2032-12-25");
        datepickerField.input().blur();
        datepickerField.textFieldErrorMessage().should("exist");
    });
});

describe("open calendar", () => {
    beforeEach(() => {
        setDate(today);
        setViewport(VIEWPORT.MOBILE);
        cy.mount(FDatepickerField);
        datepickerField.toggleCalendarButton().click();
    });

    it("should exist", () => {
        datepickerField.calendar().should("exist");
    });

    it("should show current month", () => {
        datepickerField
            .calendarCaption()
            .should("contain.text", "December 2022");
    });

    it("should focus on caption", () => {
        datepickerField.calendarCaption().should("have.focus");
    });

    it("should set calendar button expanded", () => {
        datepickerField
            .toggleCalendarButton()
            .should("have.attr", "aria-expanded", "true");
    });

    it("should set prev month sr-text", () => {
        datepickerField
            .navPrevButton()
            .should("contain.text", "Föregående månad");
    });

    it("should set next month sr-text", () => {
        datepickerField.navNextButton().should("contain.text", "Nästa månad");
    });

    it("should set default day sr-text", () => {
        datepickerField
            .dayButton("2022-12-01")
            .should(
                "contain.text",
                `torsdag${NBSP}1${NBSP}december${NBSP}2022`,
            );
    });

    it("should set today's day sr-text", () => {
        datepickerField
            .dayButton("2022-12-24")
            .should(
                "contain.text",
                `idag lördag${NBSP}24${NBSP}december${NBSP}2022`,
            );
    });

    it("should have entry focus on day 1 when nothing is selected", () => {
        datepickerField
            .dayButton("2022-12-01")
            .should("have.prop", "tabindex", 0);
    });

    it("should hide year selector button", () => {
        datepickerField.navYearSelectorButton().should("not.exist");
    });
});

describe("open calendar with year selector enabled", () => {
    beforeEach(() => {
        setDate(today);

        cy.mount(FDatepickerField, {
            props: {
                yearSelector: true,
            },
        });
    });

    it("should open year selector when pressing year selector button", () => {
        datepickerField.toggleCalendarButton().click();
        datepickerField.yearSelector().should("not.exist");
        datepickerField.navYearSelectorButton().click();
        datepickerField.yearSelector().should("exist");
    });

    it("should use current year if no date has been selected yet", () => {
        datepickerField.input().clear();
        datepickerField.input().blur();
        datepickerField.toggleCalendarButton().click();
        datepickerField.navYearSelectorButton().click();
        datepickerField.yearSelector().should("exist");
        datepickerField.highlightedYear().should("have.text", "2022");
    });

    it("should use year from entered date", () => {
        datepickerField.input().type("2020-10-31");
        datepickerField.input().blur();
        datepickerField.toggleCalendarButton().click();
        datepickerField.navYearSelectorButton().click();
        datepickerField.yearSelector().should("exist");
        datepickerField.highlightedYear().should("have.text", "2020");
    });

    it("should update value to selected year", () => {
        datepickerField.input().type("2020-10-31");
        datepickerField.input().blur();
        datepickerField.toggleCalendarButton().click();
        datepickerField
            .calendarCaption()
            .should("contain.text", "Oktober 2020");
        datepickerField.navYearSelectorButton().click();
        datepickerField.yearSelector().should("exist");
        datepickerField.availableYears().eq(1).click();
        datepickerField.yearSelector().should("not.exist");
        datepickerField
            .calendarCaption()
            .should("contain.text", "Oktober 2013");
        datepickerField.dayButton("2013-10-10").click();
        datepickerField.input().should("have.value", "2013-10-10");
    });

    for (const mode of Object.values(forcedColorModes)) {
        it(`should have approved design, ${mode} (visual)`, () => {
            cy.viewport(500, 600);
            if (mode !== "none") {
                cy.prefersColorScheme(mode);
                cy.forcedColors("active");
            }
            datepickerField.input().type("2020-10-31");
            datepickerField.input().blur();
            datepickerField.toggleCalendarButton().click();
            datepickerField.calendarCaption().should("have.focus");
            cy.realPress("Tab");
            cy.toMatchScreenshot();
        });
    }
});

describe("open calendar with year selector enabled and open", () => {
    beforeEach(() => {
        setDate(today);
        cy.mount(FDatepickerField, {
            props: {
                yearSelector: true,
            },
        });
        datepickerField.toggleCalendarButton().click();
        datepickerField.calendarCaption().should("have.focus");
        datepickerField.navYearSelectorButton().click();
        datepickerField.yearSelector().should("exist");
    });

    it("should have current year as highlighted year", () => {
        datepickerField.highlightedYear().should("contain.text", "2022");
    });

    it("should focus on highlighted year", () => {
        datepickerField.highlightedYear().should("have.focus");
    });

    it("should set year selector button sr-text", () => {
        datepickerField
            .navYearSelectorButton()
            .should("contain.text", "Stäng årsväljare");
    });

    it("should set year selector button expanded", () => {
        datepickerField
            .navYearSelectorButton()
            .should("have.attr", "aria-expanded", "true");
    });

    it("should not show previous/next month buttons", () => {
        datepickerField.navPrevButton().should("not.exist");
        datepickerField.navNextButton().should("not.exist");
    });

    it("should highlight previous year when pressing up arrow", () => {
        datepickerField.highlightedYear().type("{upArrow}");
        datepickerField.highlightedYear().should("contain.text", "2021");
    });

    it("should highlight next year when pressing down arrow", () => {
        datepickerField.highlightedYear().type("{downArrow}");
        datepickerField.highlightedYear().should("contain.text", "2023");
    });

    it("should close year selector when pressing year selector button", () => {
        datepickerField.navYearSelectorButton().click();
        datepickerField.yearSelector().should("not.exist");
    });

    it("should highlight last year when highlighting first year and pressing up arrow", () => {
        // Input last day of first year
        datepickerField.input().type(`2012-12-31`).blur();

        // Open year selector
        datepickerField.toggleCalendarButton().click();
        datepickerField.navYearSelectorButton().click();
        datepickerField.highlightedYear().should("contain.text", "2012");

        // Perform user input
        datepickerField.highlightedYear().type("{upArrow}");
        datepickerField.highlightedYear().should("contain.text", "2032");
    });

    it("should highlight first year when highlighting last year and pressing down arrow", () => {
        // Input first day of last year
        datepickerField.input().type(`2032-01-01`).blur();

        // Open year selector
        datepickerField.toggleCalendarButton().click();
        datepickerField.navYearSelectorButton().click();
        datepickerField.highlightedYear().should("contain.text", "2032");

        // Perform user input
        datepickerField.highlightedYear().type("{downArrow}");
        datepickerField.highlightedYear().should("contain.text", "2012");
    });

    it("should focus on year selector button when pressing shift+tab key", () => {
        // Verify that highlighted year has focus
        const highlightedYear = datepickerField.highlightedYear();
        highlightedYear.should("contain.text", "2022");
        highlightedYear.focused().should("exist");

        // SHIFT+TAB to change focus to "Year selector" button
        highlightedYear.trigger("keydown", { key: "Tab", shiftKey: true });
        const navYearSelectorButton = datepickerField.navYearSelectorButton();
        navYearSelectorButton.should("have.focus");
    });

    it("should focus on close calendar button when pressing tab key", () => {
        // Verify that highlighted year has focus
        const highlightedYear = datepickerField.highlightedYear();
        highlightedYear.should("contain.text", "2022");
        highlightedYear.focused().should("exist");

        // TAB to change focus to "Close" button
        highlightedYear.trigger("keydown", { key: "Tab" });
        const closeCalendarButton = datepickerField.closeCalendarButton();
        closeCalendarButton.should("have.focus");
    });

    it("should loop focus when pressing shift+tab or tab key", () => {
        // Verify that highlighted year has focus
        const highlightedYear = datepickerField.highlightedYear();
        highlightedYear.should("contain.text", "2022");
        highlightedYear.focused().should("exist");

        // SHIFT+TAB to change focus to "Year selector" button
        highlightedYear.trigger("keydown", { key: "Tab", shiftKey: true });
        const navYearSelectorButton = datepickerField.navYearSelectorButton();
        navYearSelectorButton.should("have.focus");

        // SHIFT+TAB to change focus to "Close" button
        navYearSelectorButton.trigger("keydown", {
            key: "Tab",
            shiftKey: true,
        });
        const closeCalendarButton = datepickerField.closeCalendarButton();
        closeCalendarButton.should("have.focus");

        // TAB to change focus to "Year selector" button
        closeCalendarButton.trigger("keydown", { key: "Tab" });
        datepickerField.navYearSelectorButton().should("have.focus");
    });

    it("should close year selector when pressing highlighted year", () => {
        datepickerField.highlightedYear().click();
        datepickerField.navYearSelectorButton().should("have.focus");
        datepickerField.yearSelector().should("not.exist");
    });

    it("should have approved design", () => {
        cy.viewport(400, 600);
        cy.realPress(["Shift", "Tab"]);
        cy.toMatchScreenshot();
    });
});

describe("open calendar in desktop", () => {
    beforeEach(() => {
        setDate(today);
        // Inline mode for >640px screens
        setViewport(VIEWPORT.DESKTOP);

        cy.mount(FDatepickerField);
        datepickerField.toggleCalendarButton().realClick();
        datepickerField.calendarCaption().should("have.focus");
    });

    it("should not show calendar inline", () => {
        cy.toMatchScreenshot();
    });
});

describe("open calendar where only a centered overlay fits", () => {
    beforeEach(() => {
        setDate(today);
        cy.viewport(1000, 600);
        cy.mount(
            defineComponent({
                components: { FDatepickerField },
                template: /* HTML */ `
                    <div
                        style="height: 600px; position: relative; width: 1000px;"
                    >
                        <div
                            style="left: 200px; position: absolute; top: 250px; width: 600px;"
                        >
                            <f-datepicker-field></f-datepicker-field>
                        </div>
                    </div>
                `,
            }),
        );
    });

    it("should use fallback instead of overlapping the field", () => {
        datepickerField.toggleCalendarButton().click();

        popup.el().should("have.class", "popup--inline");
    });
});

describe("open calendar and go to previous month", () => {
    beforeEach(() => {
        setDate(today);
        setViewport(VIEWPORT.MOBILE);
        cy.mount(FDatepickerField);
        datepickerField.toggleCalendarButton().click();
        datepickerField.navPrevButton().click();
    });

    it("should set caption to previous month", () => {
        datepickerField
            .calendarCaption()
            .should("contain.text", "November 2022");
    });

    it("should set aria-live message to previous month", () => {
        alertScreenReader.el().should("contain.text", "November 2022 visas");
    });
});

describe("open calendar and go to next month", () => {
    beforeEach(() => {
        setDate(today);
        setViewport(VIEWPORT.MOBILE);
        cy.mount(FDatepickerField);
        datepickerField.toggleCalendarButton().click();
        datepickerField.navNextButton().click();
    });

    it("should set caption to next month", () => {
        datepickerField
            .calendarCaption()
            .should("contain.text", "Januari 2023");
    });

    it("should set aria-live message to next month", () => {
        alertScreenReader.el().should("contain.text", "Januari 2023 visas");
    });
});

describe("open calendar and focus on a day", () => {
    beforeEach(() => {
        setDate(today);
        setViewport(VIEWPORT.MOBILE);
        cy.mount(FDatepickerField);
        datepickerField.toggleCalendarButton().click();

        // Wait for programmatic focus on caption before refocusing.
        datepickerField.calendarCaption().should("have.focus");
        datepickerField.dayButton("2022-12-01").focus();
    });

    it("should navigate when pressing  focus on prev day when pressing left arrow", () => {
        cy.focused().trigger("keydown", { code: "ArrowLeft" });
        cy.focused().should(
            "contain.text",
            `onsdag${NBSP}30${NBSP}november${NBSP}2022`,
        );
        cy.focused().should("have.attr", "tabindex", 0);
    });

    it("should focus on next day when pressing right arrow", () => {
        cy.focused().trigger("keydown", { code: "ArrowRight" });
        cy.focused().should(
            "contain.text",
            `fredag${NBSP}2${NBSP}december${NBSP}2022`,
        );
        cy.focused().should("have.attr", "tabindex", 0);
    });

    it("should focus on prev week when pressing up arrow", () => {
        cy.focused().trigger("keydown", { code: "ArrowUp" });
        cy.focused().should(
            "contain.text",
            `torsdag${NBSP}24${NBSP}november${NBSP}2022`,
        );
        cy.focused().should("have.attr", "tabindex", 0);
    });

    it("should focus on next week when pressing down arrow", () => {
        cy.focused().trigger("keydown", { code: "ArrowDown" });
        cy.focused().should(
            "contain.text",
            `torsdag${NBSP}8${NBSP}december${NBSP}2022`,
        );
        cy.focused().should("have.attr", "tabindex", 0);
    });
});

describe("open calendar and select day", () => {
    beforeEach(() => {
        setDate(today);
        setViewport(VIEWPORT.MOBILE);
        cy.mount(FDatepickerField);
        datepickerField.toggleCalendarButton().click();
        datepickerField.dayButton("2022-12-23").click();
    });

    it("should set textfield value", () => {
        datepickerField.input().should("have.value", "2022-12-23");
    });

    it("should close calendar", () => {
        datepickerField.calendar().should("not.exist");
    });

    it("should focus on toggle button", () => {
        datepickerField.toggleCalendarButton().should("have.focus");
    });

    it("should set calendar button no expanded", () => {
        datepickerField
            .toggleCalendarButton()
            .should("have.attr", "aria-expanded", "false");
    });
});

describe("open calendar and click close button", () => {
    beforeEach(() => {
        setDate(today);
        setViewport(VIEWPORT.MOBILE);
        cy.mount(FDatepickerField);
        datepickerField.toggleCalendarButton().click();
        datepickerField.closeCalendarButton().click();
    });

    it("should close calendar, focus on toggle button and set it not expanded", () => {
        datepickerField.calendar().should("not.exist");
        datepickerField
            .toggleCalendarButton()
            .should("have.focus")
            .should("have.attr", "aria-expanded", "false");
    });
});

describe("open calendar and press ESC", () => {
    beforeEach(() => {
        setDate(today);
        setViewport(VIEWPORT.MOBILE);
        cy.mount(FDatepickerField);
        datepickerField.toggleCalendarButton().click();
        datepickerField.calendar().trigger("keyup", { key: "Escape" });
    });

    it("should close calendar, focus on toggle button and set it not expanded", () => {
        datepickerField.calendar().should("not.exist");
        datepickerField
            .toggleCalendarButton()
            .should("have.focus")
            .should("have.attr", "aria-expanded", "false");
    });
});

describe("open calendar with width 320px", () => {
    it("should not show week numbers", () => {
        setViewport(VIEWPORT.MOBILE);

        const template = /* HTML */ `
            <div style="display: flex">
                <div style="width: 300px">
                    <f-datepicker-field></f-datepicker-field>
                </div>
                <div style="flex: 1 1 auto; background: hotpink"></div>
            </div>
        `;

        setDate(today);
        cy.mount(
            defineComponent({
                template,
                components: { FDatepickerField },
            }),
        );

        datepickerField.toggleCalendarButton().realClick();
        datepickerField.calendarCaption().should("have.focus");
        cy.toMatchScreenshot();
    });
});

describe("open calendar with low height", () => {
    beforeEach(() => {
        setDate(today);
        setViewport(VIEWPORT.SHORT);
        cy.mount(FDatepickerField);
    });

    it("should show calendar inline", () => {
        datepickerField.toggleCalendarButton().click();
        datepickerField.popup().should("have.class", "popup--inline");
    });
});

describe("required field", () => {
    beforeEach(() => {
        ValidationService.clearAllStates();

        const template = /* HTML */ `
            <form id="foo" novalidate @submit.prevent="onSubmit">
                <f-datepicker-field v-validation.required>
                    Required field
                </f-datepicker-field>
                <label for="outsider"> Another field </label>
                <input type="text" id="outsider" />
                <button type="submit">Submit</button>
            </form>
        `;

        setDate(today);
        setViewport(VIEWPORT.MOBILE);
        cy.mount(
            defineComponent({
                template,
                components: { FDatepickerField },
                methods: {
                    onSubmit() {
                        ValidationService.setSubmitted("foo");
                        void ValidationService.validateAllElements("foo");
                    },
                },
            }),
        );
    });

    it("should not show error message when altering focus between textfield and calendar button", () => {
        datepickerField.input().focus().type("invalid");
        datepickerField.toggleCalendarButton().focus();
        datepickerField.input().focus();
        datepickerField.textFieldErrorMessage().should("not.exist");
    });

    it("should show error message when shifting focus from textfield to something outside of the component", () => {
        datepickerField.input().focus().type("invalid");
        cy.get("#outsider").focus();
        datepickerField.textFieldErrorMessage().should("exist");
    });

    it("should show error message when shifting focus from calendar button to something outside of the component", () => {
        datepickerField.input().focus().type("invalid");
        datepickerField.toggleCalendarButton().focus();
        cy.get("#outsider").focus();
        datepickerField.textFieldErrorMessage().should("exist");
    });

    it("should show error message when submitted", () => {
        cy.get("button[type='submit']").click();
        datepickerField.textFieldErrorMessage().should("exist");
    });
});

describe("initial month set", () => {
    describe("open calendar", () => {
        beforeEach(() => {
            setDate(today);
            setViewport(VIEWPORT.MOBILE);
            cy.mount(FDatepickerField, {
                props: { initialMonth: FDate.fromIso("2020-02-01") },
            });
            datepickerField.toggleCalendarButton().click();
        });

        it("should show initial month", () => {
            datepickerField
                .calendarCaption()
                .should("contain.text", "Februari 2020");
        });
    });
});

describe("initial month set and invalid date", () => {
    describe("open calendar", () => {
        beforeEach(() => {
            setDate(today);
            setViewport(VIEWPORT.MOBILE);
            cy.mount(FDatepickerField, {
                props: {
                    initialMonth: FDate.fromIso("2020-03-01"),
                    modelValue: "asdf",
                },
            });
            datepickerField.toggleCalendarButton().click();
        });

        it("should show initial month and not indicate any day is selected", () => {
            datepickerField
                .calendarCaption()
                .should("contain.text", "Mars 2020");

            datepickerField.selectedDay().should("not.exist");
        });
    });
});

describe("initial month set and invalid date format", () => {
    describe("open calendar", () => {
        beforeEach(() => {
            setDate(today);
            setViewport(VIEWPORT.MOBILE);
            cy.mount(FDatepickerField, {
                props: {
                    initialMonth: FDate.fromIso("2020-04-01"),
                    modelValue: "asdf",
                },
            });
            datepickerField.input().type("2022-02-31");
            datepickerField.toggleCalendarButton().click();
        });

        it("should show initial month and not indicate any day is selected", () => {
            datepickerField
                .calendarCaption()
                .should("contain.text", "April 2020");

            datepickerField.selectedDay().should("not.exist");
        });
    });
});

describe("valid date", () => {
    beforeEach(() => {
        setDate(today);
        setViewport(VIEWPORT.MOBILE);
        cy.mount(FDatepickerField, {
            props: {
                modelValue: "2022-12-31",
            },
        });
    });

    it("should be set in textfield", () => {
        datepickerField.input().should("have.value", "2022-12-31");
    });

    it("should show no error", () => {
        datepickerField.textFieldErrorMessage().should("not.exist");
    });

    describe("open calendar", () => {
        beforeEach(() => {
            datepickerField.toggleCalendarButton().realClick();
        });

        it("should have approved design", () => {
            datepickerField.calendarCaption().should("have.focus");
            cy.toMatchScreenshot();
        });

        it("should show belonging month and indicate day is selected", () => {
            datepickerField
                .calendarCaption()
                .should("contain.text", "December 2022");
            datepickerField.selectedDay().should("exist");
        });

        it("should set selected day sr-text", () => {
            datepickerField
                .selectedDay()
                .should(
                    "contain.text",
                    `vald dag lördag${NBSP}31${NBSP}december${NBSP}2022`,
                );
        });

        it("should have entry focus on selected day if it is within current month", () => {
            datepickerField
                .dayButton("2022-12-31")
                .should("have.prop", "tabindex", 0);
        });
    });

    describe("open calendar and navigate to prev month", () => {
        it("should have entry focus on day 1 if selected day is not within current month", () => {
            datepickerField.toggleCalendarButton().click();
            datepickerField.navPrevButton().click();
            datepickerField.selectedDay().should("not.exist");
            datepickerField
                .dayButton("2022-11-01")
                .should("have.prop", "tabindex", 0);
        });
    });
});

describe("today's date", () => {
    describe("open calendar", () => {
        beforeEach(() => {
            setDate(today);
            setViewport(VIEWPORT.MOBILE);
            cy.mount(FDatepickerField, {
                props: {
                    modelValue: "2022-12-24",
                },
            });

            datepickerField.toggleCalendarButton().realClick();
        });

        it("should have approved design", () => {
            datepickerField.calendarCaption().should("have.focus");
            cy.toMatchScreenshot();
        });

        it("should set selected today's day sr-text", () => {
            datepickerField
                .selectedDay()
                .should(
                    "contain.text",
                    `vald dag idag lördag${NBSP}24${NBSP}december${NBSP}2022`,
                );
        });
    });
});

describe("invalid date", () => {
    beforeEach(() => {
        setDate(today);
        setViewport(VIEWPORT.MOBILE);
        cy.mount(FDatepickerField, {
            props: {
                modelValue: "2022-02-31",
            },
        });
    });

    it("should be set in textfield", () => {
        datepickerField.input().should("have.value", "2022-02-31");
    });

    it("should show error", () => {
        datepickerField.textFieldErrorMessage().should("exist");
    });

    describe("open calendar", () => {
        beforeEach(() => {
            datepickerField.toggleCalendarButton().click();
        });

        it("should default show current month and not indicate any day is selected", () => {
            datepickerField
                .calendarCaption()
                .should("contain.text", "December 2022");
            datepickerField.selectedDay().should("not.exist");
        });

        it("should have entry focus on day 1 when date is invalid", () => {
            datepickerField
                .dayButton("2022-12-01")
                .should("have.prop", "tabindex", 0);
        });
    });
});

describe("invalid date and initial month set", () => {
    beforeEach(() => {
        setDate(today);
        setViewport(VIEWPORT.MOBILE);
        cy.mount(FDatepickerField, {
            props: {
                initialMonth: FDate.fromIso("2020-04-01"),
                modelValue: "2022-02-31",
            },
        });
    });

    describe("open calendar", () => {
        it("should show initial month and not indicate any day is selected", () => {
            datepickerField.toggleCalendarButton().click();
            datepickerField
                .calendarCaption()
                .should("contain.text", "April 2020");
            datepickerField.selectedDay().should("not.exist");
        });
    });
});

describe("no highlight today", () => {
    beforeEach(() => {
        setDate(today);
        setViewport(VIEWPORT.MOBILE);
        cy.mount(FDatepickerField, {
            props: {
                highlightToday: false,
                modelValue: "2022-12-24",
            },
        });
    });

    describe("open calendar", () => {
        it("should not highlight today", () => {
            datepickerField.toggleCalendarButton().click();
            datepickerField.highlightedDay().should("not.exist");
        });
    });
});

describe("open calendar in desktop with always inline", () => {
    beforeEach(() => {
        setDate(today);
        setViewport(VIEWPORT.DESKTOP);
        cy.mount(FDatepickerField, {
            props: {
                alwaysInline: true,
            },
        });
        datepickerField.toggleCalendarButton().realClick();
    });

    it("should show calendar inline", () => {
        cy.toMatchScreenshot();
    });
});

describe("disabled component", () => {
    beforeEach(() => {
        setDate(today);
        setViewport(VIEWPORT.MOBILE);
        cy.mount(FDatepickerField, {
            props: {
                disabled: true,
            },
        });
    });

    it("should disable textfield and calendar button", () => {
        datepickerField.toggleCalendarButton().should("be.disabled");
        datepickerField.input().should("be.disabled");
    });
});

describe("disabled days", () => {
    beforeEach(() => {
        ValidationService.clearAllStates();

        const template = /* HTML */ `
            <f-datepicker-field
                v-validation.invalidDates="{ invalidDates: { dates: ['2022-12-01', '2022-12-13'] }}"
            >
            </f-datepicker-field>
        `;

        setDate(today);
        setViewport(VIEWPORT.MOBILE);
        cy.mount(
            defineComponent({
                template,
                components: { FDatepickerField },
            }),
        );
    });

    describe("open calendar", () => {
        it("should set disabled day sr-text", () => {
            datepickerField.toggleCalendarButton().click();
            datepickerField
                .dayButton("2022-12-01")
                .should(
                    "contain.text",
                    `inte valbar torsdag${NBSP}1${NBSP}december${NBSP}2022`,
                );
        });

        it("should set corresponding days as disabled", () => {
            datepickerField.toggleCalendarButton().click();
            datepickerField.disabledDay("2022-12-01").should("exist");
            datepickerField.disabledDay("2022-12-13").should("exist");
        });
    });

    describe("open calendar and select disabled day", () => {
        beforeEach(() => {
            datepickerField.toggleCalendarButton().click();
            datepickerField.dayButton("2022-12-01").click();
        });

        it("should set value and show error message but not close calendar", () => {
            datepickerField
                .textFieldErrorMessage()
                .should("contain.text", "Du kan inte välja det här datumet.");
            datepickerField.calendar().should("exist");
        });

        it("should set aria-live message", () => {
            alertScreenReader
                .el()
                .should("contain.text", "Du kan inte välja det här datumet.");
        });
    });
});

describe("disabled weekdays", () => {
    beforeEach(() => {
        ValidationService.clearAllStates();

        const template = /* HTML */ `
            <f-datepicker-field
                v-validation.invalidWeekdays="{ invalidWeekdays: { days: [2, 4, 6] }}"
            ></f-datepicker-field>
        `;

        setDate(today);
        setViewport(VIEWPORT.MOBILE);
        cy.mount(
            defineComponent({
                template,
                components: { FDatepickerField },
            }),
        );
    });

    describe("open calendar", () => {
        it("should set corresponding days as disabled", () => {
            datepickerField.toggleCalendarButton().click();
            datepickerField.disabledDay("2022-12-05").should("not.exist"); // Monday
            datepickerField.disabledDay("2022-12-06").should("exist");
            datepickerField.disabledDay("2022-12-07").should("not.exist");
            datepickerField.disabledDay("2022-12-08").should("exist");
            datepickerField.disabledDay("2022-12-09").should("not.exist");
            datepickerField.disabledDay("2022-12-06").should("exist");
            datepickerField.disabledDay("2022-12-07").should("not.exist");
        });
    });
});

describe("mindate within month", () => {
    beforeEach(() => {
        ValidationService.clearAllStates();

        const template = /* HTML */ `
            <f-datepicker-field
                v-validation.minDate="{ minDate: { limit: '2022-12-10' }}"
            ></f-datepicker-field>
        `;

        setDate(today);
        setViewport(VIEWPORT.DESKTOP);
        cy.mount(
            defineComponent({
                template,
                components: { FDatepickerField },
            }),
        );
    });

    describe("open calendar", () => {
        it("should have approved design", () => {
            datepickerField.toggleCalendarButton().realClick();
            datepickerField.calendarCaption().should("have.focus");
            cy.toMatchScreenshot();
        });

        it("should set corresponding days to disabled", () => {
            datepickerField.toggleCalendarButton().click();
            datepickerField.disabledDay("2022-12-09").should("exist");
            datepickerField.disabledDay("2022-12-10").should("not.exist");
            datepickerField.disabledDay("2022-12-11").should("not.exist");
        });

        it("should set prevmonth button to `aria-disabled`", () => {
            datepickerField.toggleCalendarButton().click();
            datepickerField
                .navPrevButton()
                .should("have.attr", "aria-disabled", "true");
        });
    });

    describe("open calendar and click disabled prev month button", () => {
        beforeEach(() => {
            datepickerField.toggleCalendarButton().click();
            datepickerField.navPrevButton().click();
        });

        it("should not navigate", () => {
            datepickerField
                .calendarCaption()
                .should("contain.text", "December 2022");
        });

        it("should set aria-live message", () => {
            alertScreenReader
                .el()
                .should(
                    "contain.text",
                    "Du kan inte välja en dag före 10 december 2022",
                );
        });
    });

    describe("open calendar and navigate to prev month by pressing left arrow", () => {
        beforeEach(() => {
            datepickerField.toggleCalendarButton().click();
            datepickerField.dayButton("2022-12-01").focus();
            cy.focused().trigger("keydown", { code: "ArrowLeft" });
        });

        it("should not navigate", () => {
            datepickerField.dayButton("2022-12-01").should("have.focus");
        });

        it("should set aria-live message", () => {
            alertScreenReader
                .el()
                .should(
                    "contain.text",
                    "Du kan inte välja en dag före 10 december 2022",
                );
        });
    });

    describe("open calendar and navigate to prev month by pressing up arrow", () => {
        beforeEach(() => {
            datepickerField.toggleCalendarButton().click();
            datepickerField.dayButton("2022-12-04").focus();
            cy.focused().trigger("keydown", { code: "ArrowUp" });
        });

        it("should not navigate", () => {
            datepickerField.dayButton("2022-12-04").should("have.focus");
        });

        it("should set aria-live message", () => {
            alertScreenReader
                .el()
                .should(
                    "contain.text",
                    "Du kan inte välja en dag före 10 december 2022",
                );
        });
    });
});

describe("maxdate within month", () => {
    beforeEach(() => {
        ValidationService.clearAllStates();

        const template = /* HTML */ `
            <f-datepicker-field
                v-validation.maxDate="{ maxDate: { limit: '2022-12-23' }}"
            ></f-datepicker-field>
        `;

        setDate(today);
        setViewport(VIEWPORT.DESKTOP);
        cy.mount(
            defineComponent({
                template,
                components: { FDatepickerField },
            }),
        );
    });

    describe("open calendar", () => {
        it("should have approved design", () => {
            datepickerField.toggleCalendarButton().realClick();
            datepickerField.calendar().should("be.visible");
            datepickerField.calendarCaption().should("have.focus");
            cy.toMatchScreenshot();
        });

        it("should set corresponding days to disabled", () => {
            datepickerField.toggleCalendarButton().click();
            datepickerField.calendar().should("be.visible");
            datepickerField.disabledDay("2022-12-23").should("not.exist");
            datepickerField.disabledDay("2022-12-24").should("exist");
            datepickerField.disabledDay("2022-12-25").should("exist");
        });
    });

    describe("open calendar and click disabled next month button", () => {
        beforeEach(() => {
            datepickerField.toggleCalendarButton().click();
            datepickerField.calendar().should("be.visible");
            datepickerField.navNextButton().click();
        });

        it("should not navigate", () => {
            datepickerField
                .calendarCaption()
                .should("contain.text", "December 2022");
        });

        it("should set aria-live message", () => {
            alertScreenReader
                .el()
                .should(
                    "contain.text",
                    "Du kan inte välja en dag efter 23 december 2022",
                );
        });
    });

    describe("open calendar and navigate to next month by pressing right arrow", () => {
        beforeEach(() => {
            datepickerField.toggleCalendarButton().click();
            datepickerField.calendar().should("be.visible");
            datepickerField.dayButton("2022-12-31").focus();
            cy.focused().trigger("keydown", { code: "ArrowRight" });
        });

        it("should not navigate", () => {
            datepickerField.dayButton("2022-12-31").should("have.focus");
        });

        it("should set aria-live message", () => {
            alertScreenReader
                .el()
                .should(
                    "contain.text",
                    "Du kan inte välja en dag efter 23 december 2022",
                );
        });
    });

    describe("open calendar and navigate to next month by pressing down arrow", () => {
        beforeEach(() => {
            datepickerField.toggleCalendarButton().click();
            datepickerField.dayButton("2022-12-28").focus();
            cy.focused().trigger("keydown", { code: "ArrowDown" });
        });

        it("should not navigate", () => {
            datepickerField.dayButton("2022-12-28").should("have.focus");
        });

        it("should set aria-live message", () => {
            alertScreenReader
                .el()
                .should(
                    "contain.text",
                    "Du kan inte välja en dag efter 23 december 2022",
                );
        });
    });
});

describe("min- and maxdate within month", () => {
    beforeEach(() => {
        ValidationService.clearAllStates();

        const template = /* HTML */ `
            <f-datepicker-field
                v-validation.minDate.maxDate="{ minDate: { limit: '2022-12-10' }, maxDate: { limit: '2022-12-23' }}"
            ></f-datepicker-field>
        `;

        setDate(today);
        setViewport(VIEWPORT.MOBILE);
        cy.mount(
            defineComponent({
                template,
                components: { FDatepickerField },
            }),
        );
    });

    describe("open calendar", () => {
        it("should have approved design", () => {
            datepickerField.toggleCalendarButton().realClick();
            datepickerField.calendarCaption().should("have.focus");
            cy.toMatchScreenshot();
        });
    });
});

describe("popup-target", () => {
    beforeEach(() => {
        const template = /* HTML */ `
            <div>
                <div style="height: 1000px; background: hotpink"></div>
                <f-datepicker-field />
            </div>
        `;

        setDate(today);
        setViewport(VIEWPORT.DESKTOP);
        cy.mount(
            defineComponent({
                template,
                components: { FDatepickerField },
            }),
        );
    });

    it("should not scroll to top when datepicker is clicked", () => {
        datepickerField.toggleCalendarButton().click();
        cy.window().its("scrollY").should("be.greaterThan", 0);
    });
});

describe("density", () => {
    const DensityComponent = defineComponent({
        template: /* HTML */ `
            <density-wrapper>
                <f-datepicker-field v-model="datepickerField" maxlength="100">
                    Etikett-rubrik
                </f-datepicker-field>
            </density-wrapper>
        `,
        components: {
            DensityWrapper,
            FDatepickerField,
        },
        data() {
            return { datepickerField: "2024-01-01" };
        },
    });

    it(`should be densified`, () => {
        cy.viewport(densityWrapperWidth, densityWrapperHeight);
        cy.mount(DensityComponent);
        cy.toMatchScreenshot();
    });
});

describe("Visual", () => {
    for (const mode of forcedColorModes) {
        it(`should render correct styling for forced color mode '${mode}'`, () => {
            cy.viewport(300, 200);
            if (mode !== "none") {
                cy.prefersColorScheme(mode);
                cy.forcedColors("active");
            }
            cy.mount(FDatepickerFieldIconExample);
            cy.toMatchScreenshot();
        });
    }
});
