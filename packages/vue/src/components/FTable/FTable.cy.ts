import { type VNode, h, ref } from "vue";
import { FTablePageObject } from "../../cypress";
import { FValidationForm } from "../FValidationForm";
import FTable from "./FTable.vue";
import { defineTableColumns } from "./table-column";
import FTableSortFilterExample from "./tests/FTableSortFilterExample.vue";
import FTableTabstopExample from "./tests/FTableTabstopExample.vue";

const table = new FTablePageObject();

const forcedColorModes = ["none", "dark", "light"] as const;

function renderButton(
    text: string,
    options?: { dataTest?: string; onClick?: () => void; type?: string },
): VNode {
    return h(
        "button",
        {
            type: options?.type ?? "button",
            "data-test": options?.dataTest,
            onClick: options?.onClick,
        },
        text,
    );
}

function getTestSelector(value: string): string {
    return `[data-test="${value}"]`;
}

describe("1. 3 Table test – right-aligned column", () => {
    interface Row {
        text: string;
        nested?: Row[];
    }

    const expandableAttribute = "nested";

    const rows = ref<Row[]>([
        {
            text: "A1",
            nested: [{ text: "A2 justering av text" }, { text: "A3" }],
        },
        { text: "B1", nested: [{ text: "B2" }, { text: "B3" }] },
    ]);

    const columns = defineTableColumns<Row>([
        {
            type: "text",
            header: "Höger Redigerbar",
            key: "text",
            wrap: true,
            description: "Högerjusterad redigerbar text",
            align: "right",
            editable: true,
            label: () => "Input label",
        },
        {
            type: "text",
            header: "Höger Statisk",
            key: "text",
            wrap: true,
            description: "Högerjusterad statisk text",
            align: "right",
        },
        {
            type: "text",
            header: "Vänster Redigerbar ",
            key: "text",
            wrap: true,
            description: "Vänsterjusterad redigerbar text",
            align: "left",
            editable: true,
            label: () => "Input label",
        },
        {
            type: "text",
            header: "Vänster Statisk",
            key: "text",
            wrap: true,
            description: "Vänsterjusterad statisk text",
            align: "left",
        },
    ]);

    it("should verify that text column is left/right alignment and formatted correctly (visual)", () => {
        cy.viewport(600, 500);
        cy.mount(() =>
            h(
                FTable<Row>,
                {
                    rows: rows.value,
                    columns,
                    expandableAttribute,
                },
                {
                    caption() {
                        return "Verifierar att kolumner kan vara höger- och vänsterjusterade";
                    },
                },
            ),
        );
        table.expandButton(2).focus().click();
        table.expandButton(1).focus().click();

        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);

        table.el().toMatchScreenshot();
    });
});

describe("1.5 Separator", () => {
    interface Row {
        rowheader: string;
        text: string;
        input: string;
        button: string;
        anchor: string;
        dropdown: string;
        checkbox: boolean;
        radio: boolean;
        nested?: Row[];
    }

    const rawRows: Row[] = [
        {
            rowheader: "A1",
            text: "A2",
            input: "A3",
            button: "A4",
            anchor: "A5",
            dropdown: "Foo",
            checkbox: false,
            radio: false,

            nested: [
                {
                    rowheader: "A-A1",
                    text: "A-A2",
                    input: "A-A3",
                    button: "A-A4",
                    anchor: "A-A5",
                    dropdown: "Foo",
                    checkbox: false,
                    radio: false,
                },
            ],
        },
        {
            rowheader: "B1",
            text: "B2",
            input: "B3",
            button: "B4",
            anchor: "B5",
            dropdown: "Foo",
            checkbox: false,
            radio: false,
        },
        {
            rowheader: "C1",
            text: "C2",
            input: "C3",
            button: "C4",
            anchor: "C5",
            dropdown: "Foo",
            checkbox: false,
            radio: false,

            nested: [
                {
                    rowheader: "C-A1",
                    text: "C-A2",
                    input: "C-A3",
                    button: "C-A4",
                    anchor: "C-A5",
                    dropdown: "Foo",
                    checkbox: false,
                    radio: false,
                },
                {
                    rowheader: "C-B1",
                    text: "C-B2",
                    input: "C-B3",
                    button: "C-B4",
                    anchor: "C-B5",
                    dropdown: "Foo",
                    checkbox: false,
                    radio: false,
                },
            ],
        },
    ];
    const rows = ref<Row[]>(rawRows.map(({ nested, ...row }) => ({ ...row })));
    const expandableAttribute = "nested";
    const expandableRows = ref<Row[]>(rawRows.map((row) => ({ ...row })));
    const columns = defineTableColumns<Row>([
        {
            type: "rowheader",
            header: "Rowheader",
            key: "rowheader",
        },
        {
            type: "text",
            header: "Text",
            key: "text",
        },
        {
            type: "text",
            header: "Input",
            key: "input",
            editable: true,
            label: () => "Input label",
            value: (row) => row.input,
        },
        {
            type: "button",
            header: "Button",
            key: "button",
            icon: "trashcan",
            screenreaderText: (row) => row.button,
        },
        {
            header: "Anchor",
            type: "anchor",
            key: "anchor",
            href: "#",
            text: (row) => row.anchor,
        },
    ]);

    it("should have correct striped appearence (visual check) ", () => {
        cy.mount(() =>
            h(
                FTable<Row>,
                {
                    rows: expandableRows.value,
                    columns,
                    expandableAttribute,
                    striped: true,
                },
                {
                    caption() {
                        return "Verifierar att varannan rad är färgade även vid expanderade rader.";
                    },
                },
            ),
        );

        table.expandButton(3).click();
        table.expandButton(1).click();
        cy.toMatchScreenshot();
    });

    it("should not render divider when disableDividers is set (visual)", () => {
        cy.mount(() =>
            h(
                FTable<Row>,
                { rows: rows.value, columns, disableDividers: true },
                {
                    caption() {
                        return "Verifierar att radavskiljare inte renderas när disableDividers är satt.";
                    },
                },
            ),
        );

        cy.get("table")
            .should("have.class", "table-ng")
            .and("not.have.class", "table-ng__divided");

        cy.toMatchScreenshot();
    });
});

describe("3.1 Feedback to user on invalid input components", () => {
    it("should not display error when initial value is valid", () => {
        interface Row {
            text: string;
        }

        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Max 5",
                editable: true,
                key: "text",
                label: () => "text",
                validation: {
                    maxLength: { length: 5 },
                },
            },
        ]);

        const rows: Row[] = [
            {
                text: "12345",
            },
        ];

        cy.mount(() =>
            h(FTable<Row>, { rows: ref<Row[]>(rows).value, columns }),
        );

        table
            .cell({ row: 1, col: 1 })
            .should("not.have.class", "table-ng__cell--error");
    });

    it("should display error when initial value is invalid", () => {
        interface Row {
            text: string;
        }

        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Max 5",
                editable: true,
                key: "text",
                label: () => "text",
                validation: {
                    maxLength: { length: 5 },
                },
            },
        ]);

        const rows: Row[] = [
            {
                text: "123456",
            },
        ];

        cy.mount(() =>
            h(FTable<Row>, { rows: ref<Row[]>(rows).value, columns }),
        );

        table
            .cell({ row: 1, col: 1 })
            .should("have.class", "table-ng__cell--error");
    });

    it("should display error when invalid value is entered", () => {
        interface Row {
            text: string;
        }

        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Max 5",
                editable: true,
                key: "text",
                label: () => "text",
                validation: {
                    maxLength: { length: 5 },
                },
            },
        ]);

        const rows: Row[] = [
            {
                text: "",
            },
        ];

        cy.mount(() =>
            h(FTable<Row>, { rows: ref<Row[]>(rows).value, columns }),
        );

        table.cell({ row: 1, col: 1 }).click();
        cy.focused().type("123456");
        cy.focused().blur();
        table
            .cell({ row: 1, col: 1 })
            .should("have.class", "table-ng__cell--error");
    });

    it("should not display error while editing value", () => {
        interface Row {
            text: string;
        }

        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Max 5",
                editable: true,
                key: "text",
                label: () => "text",
                validation: {
                    maxLength: { length: 5 },
                },
            },
        ]);

        const rows: Row[] = [
            {
                text: "123456",
            },
        ];

        cy.mount(() =>
            h(FTable<Row>, { rows: ref<Row[]>(rows).value, columns }),
        );

        table.cell({ row: 1, col: 1 }).click();
        table
            .cell({ row: 1, col: 1 })
            .should("have.class", "table-ng__cell--error");
        cy.focused().type("7");
        table
            .cell({ row: 1, col: 1 })
            .should("not.have.class", "table-ng__cell--error");
        cy.focused().blur();
        table
            .cell({ row: 1, col: 1 })
            .should("have.class", "table-ng__cell--error");
    });

    it("should not display error after correction", () => {
        interface Row {
            text: string;
        }

        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Max 5",
                editable: true,
                key: "text",
                label: () => "text",
                validation: {
                    maxLength: { length: 5 },
                },
            },
        ]);

        const rows: Row[] = [
            {
                text: "123456",
            },
        ];

        cy.mount(() =>
            h(FTable<Row>, { rows: ref<Row[]>(rows).value, columns }),
        );

        table.cell({ row: 1, col: 1 }).click();
        table
            .cell({ row: 1, col: 1 })
            .should("have.class", "table-ng__cell--error");
        cy.focused().clear();
        cy.focused().type("12345");
        cy.focused().blur();
        table
            .cell({ row: 1, col: 1 })
            .should("not.have.class", "table-ng__cell--error");
    });

    it("should retain original value when directly pressing escape on started edit", () => {
        interface Row {
            text: string;
        }

        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Max 5",
                editable: true,
                key: "text",
                label: () => "text",
                validation: {
                    maxLength: { length: 5 },
                },
            },
        ]);

        const rows: Row[] = [
            {
                text: "12345",
            },
        ];

        cy.mount(() =>
            h(FTable<Row>, { rows: ref<Row[]>(rows).value, columns }),
        );

        table
            .cell({ row: 1, col: 1 })
            .should("not.have.class", "table-ng__cell--error");
        table.cell({ row: 1, col: 1 }).click();
        table.cell({ row: 1, col: 1 }).get("input").should("have.focus");
        table.cell({ row: 1, col: 1 }).press("Escape");
        table.cell({ row: 1, col: 1 }).should("have.focus");
        table
            .cell({ row: 1, col: 1 })
            .should("not.have.class", "table-ng__cell--error");
    });

    it("should retain original value when editing valid value and pressing escape", () => {
        interface Row {
            text: string;
        }

        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Max 5",
                editable: true,
                key: "text",
                label: () => "text",
                validation: {
                    maxLength: { length: 5 },
                },
            },
        ]);

        const rows: Row[] = [
            {
                text: "12345",
            },
        ];

        cy.mount(() =>
            h(FTable<Row>, { rows: ref<Row[]>(rows).value, columns }),
        );

        table
            .cell({ row: 1, col: 1 })
            .should("not.have.class", "table-ng__cell--error");
        table.cell({ row: 1, col: 1 }).click();
        cy.focused().type("6");
        cy.focused().press("Escape");
        table.cell({ row: 1, col: 1 }).should("have.focus");
        table.cell({ row: 1, col: 1 }).should("contain.text", "12345");
        table
            .cell({ row: 1, col: 1 })
            .should("not.have.class", "table-ng__cell--error");
    });

    it("should retain original value when editing invalid value and pressing escape", () => {
        interface Row {
            text: string;
        }

        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Max 5",
                editable: true,
                key: "text",
                label: () => "text",
                validation: {
                    maxLength: { length: 5 },
                },
            },
        ]);

        const rows: Row[] = [
            {
                text: "123456",
            },
        ];

        cy.mount(() =>
            h(FTable<Row>, { rows: ref<Row[]>(rows).value, columns }),
        );

        table
            .cell({ row: 1, col: 1 })
            .should("have.class", "table-ng__cell--error");
        table.cell({ row: 1, col: 1 }).click();
        cy.focused().clear();
        cy.focused().press("Escape");
        table.cell({ row: 1, col: 1 }).should("have.focus");
        table.cell({ row: 1, col: 1 }).should("contain.text", "123456");
        table
            .cell({ row: 1, col: 1 })
            .should("have.class", "table-ng__cell--error");
    });

    it("should emit validation events when validation is used", () => {
        interface Row {
            text: string;
        }

        const columns = defineTableColumns<Row>([
            {
                type: "text:number",
                header: "Real validation",
                editable: true,
                key: "text",
                label: () => "text",
            },
        ]);

        const rows: Row[] = [
            {
                text: "1234",
            },
        ];

        const onValidity = cy.spy().as("onValidity");
        const onComponentValidity = cy.spy().as("onComponentValidity");
        cy.mount(() =>
            h(FTable<Row>, {
                rows: ref<Row[]>(rows).value,
                columns,
                onValidity,
                onComponentValidity,
            }),
        );

        cy.get("@onValidity").should("have.been.called");
        cy.get("@onComponentValidity").should("have.been.called");

        onValidity.resetHistory();
        onComponentValidity.resetHistory();
        table.cell({ row: 1, col: 1 }).click();
        cy.focused().type("edit{enter}");

        cy.get("@onValidity").should("have.been.called");
        cy.get("@onComponentValidity").should("have.been.called");
    });

    it("should not emit validation events when no validation is used", () => {
        interface Row {
            text: string;
        }

        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Fake validation",
                editable: true,
                key: "text",
                label: () => "text",
            },
        ]);

        const rows: Row[] = [
            {
                text: "1234",
            },
        ];

        const onValidity = cy.spy().as("onValidity");
        const onComponentValidity = cy.spy().as("onComponentValidity");
        cy.mount(() =>
            h(FTable<Row>, {
                rows: ref<Row[]>(rows).value,
                columns,
                onValidity,
                onComponentValidity,
            }),
        );

        cy.get("@onValidity").should("not.have.been.called");
        cy.get("@onComponentValidity").should("not.have.been.called");

        onValidity.resetHistory();
        onComponentValidity.resetHistory();
        table.cell({ row: 1, col: 1 }).click();
        cy.focused().type("edit{enter}");

        cy.get("@onValidity").should("not.have.been.called");
        cy.get("@onComponentValidity").should("not.have.been.called");
    });

    it("should display popup on focus and hide when typing", () => {
        interface Row {
            text: string;
        }

        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Max 5",
                editable: true,
                key: "text",
                label: () => "text",
                validation: {
                    maxLength: { length: 5 },
                },
            },
        ]);

        const rows: Row[] = [
            {
                text: "123456",
            },
        ];

        cy.mount(() =>
            h(FTable<Row>, { rows: ref<Row[]>(rows).value, columns }),
        );

        table.cell({ row: 1, col: 1 }).focus().should("have.focus");
        cy.get(".popup-error").should("be.visible");

        cy.focused().click();
        cy.focused().type("7");

        cy.get(".popup-error").should("not.exist");

        // Step out from edit mode
        table.cell({ row: 1, col: 1 }).focus().should("have.focus");
    });

    it("should remain invalid after temporary edit that returns to the same invalid vaule", () => {
        interface Row {
            text: string;
        }

        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Max 5",
                editable: true,
                key: "text",
                label: () => "text",
                validation: {
                    maxLength: { length: 5 },
                },
            },
        ]);

        const rows: Row[] = [
            {
                text: "123456",
            },
        ];

        cy.mount(() =>
            h(FTable<Row>, { rows: ref<Row[]>(rows).value, columns }),
        );

        table
            .cell({ row: 1, col: 1 })
            .should("have.class", "table-ng__cell--error");

        table.cell({ row: 1, col: 1 }).click();

        cy.focused().type(" ");

        cy.focused().type("{backspace}");

        cy.focused().type("{enter}");

        table
            .cell({ row: 1, col: 1 })
            .should("have.class", "table-ng__cell--error");
    });

    it("should render popup arrow correctly for wide invalid cells in edit mode (visual)", () => {
        interface Row {
            text: string;
        }

        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Lång redigerbar kolumn",
                editable: true,
                key: "text",
                label: () => "text",
                validation: {
                    maxLength: { length: 5 },
                },
            },
        ]);

        const rows: Row[] = [
            {
                text: "012345678901234567890",
            },
            {
                text: "01234",
            },
            {
                text: "01234",
            },
        ];

        cy.mount(() =>
            h(
                FTable<Row>,
                { rows: ref<Row[]>(rows).value, columns },
                {
                    caption() {
                        return "Verifierar att felpopupens pil positioneras korrekt i bred cell.";
                    },
                },
            ),
        );

        table.cell({ row: 1, col: 1 }).click();
        table.cell({ row: 1, col: 1 }).find("input").should("be.focused");

        cy.get(".popup-error").should("be.visible");

        table.el().toMatchScreenshot();

        // Step out from edit mode
        table.cell({ row: 1, col: 1 }).focus().should("have.focus");
    });

    describe("Visual", () => {
        for (const mode of Object.values(forcedColorModes)) {
            it(`should render invalid cell styling and tooltip, mode ${mode} (visual)`, () => {
                interface Row {
                    text: string;
                }

                const columns = defineTableColumns<Row>([
                    {
                        type: "text",
                        header: "Max 5",
                        editable: true,
                        key: "text",
                        label: () => "text",
                        validation: {
                            maxLength: { length: 5 },
                        },
                    },
                ]);

                const rows: Row[] = [
                    { text: "12345" },
                    { text: "123456" },
                    { text: "12345" },
                    { text: "12345" },
                ];

                if (mode !== "none") {
                    cy.prefersColorScheme(mode);
                    cy.forcedColors("active");
                }

                cy.mount(() =>
                    h(
                        FTable<Row>,
                        { rows: ref<Row[]>(rows).value, columns },
                        {
                            caption() {
                                return "Verifierar felindikering och tooltip vid ogiltigt värde.";
                            },
                        },
                    ),
                );

                table
                    .cell({ row: 2, col: 1 })
                    .should("have.class", "table-ng__cell--error")
                    .trigger("mouseenter");

                cy.get(".popup-error").should("be.visible");

                table.el().toMatchScreenshot();
            });
        }
    });
});

describe("3.6 Feedback to user on table validation errors at submit", () => {
    it("should validate a required value cleared by another cell", () => {
        interface Row {
            category: string;
            amount: number | string | null;
        }

        const rows = ref<Row[]>([{ category: "A", amount: 42 }]);
        const columns = defineTableColumns<Row>([
            {
                type: "select",
                header: "Kategori",
                key: "category",
                options: ["A", "B"],
                update(row, value) {
                    row.category = value;
                    row.amount = null;
                },
            },
            {
                type: "text:number",
                header: "Belopp",
                key: "amount",
                editable: true,
                validation: {
                    required: {},
                },
            },
        ]);
        const onSubmit = cy.spy().as("onSubmit");

        cy.mount(() =>
            h(FValidationForm, { useErrorList: false, onSubmit }, () => [
                h(FTable<Row>, {
                    rows: rows.value,
                    columns,
                }),
                renderButton("submit", { type: "submit" }),
            ]),
        );

        table.cell({ row: 1, col: 2 }).click();
        cy.focused().clear();
        cy.focused().type("100{enter}");

        table.select({ row: 1, col: 1 }).select("B");
        cy.wrap(rows.value[0]).should("have.property", "amount", null);

        cy.get('button[type="submit"]').click();

        table
            .cell({ row: 1, col: 2 })
            .should("have.class", "table-ng__cell--error")
            .and("have.attr", "aria-invalid", "true");
        cy.get("@onSubmit").should("not.have.been.called");
    });

    it("should focus on first error when form is submitted", () => {
        interface Row {
            text: string;
        }

        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Max 5",
                editable: true,
                key: "text",
                label: () => "text",
                validation: {
                    maxLength: { length: 5 },
                },
            },
        ]);

        const rows: Row[] = [
            {
                text: "1234",
            },
            {
                text: "123456", // first invalid
            },
            {
                text: "12345",
            },
            {
                text: "1234567",
            },
        ];

        cy.mount(() =>
            h(FValidationForm, { useErrorList: false }, () => [
                h(FTable<Row>, {
                    rows: ref<Row[]>(rows).value,
                    columns,
                }),
                renderButton("submit", { type: "submit" }),
            ]),
        );

        cy.get("button").click();

        table.cell({ row: 2, col: 1 }).should("have.focus");
    });
});

describe("Select column validation", () => {
    interface Row {
        option: string;
    }

    const columns = defineTableColumns<Row>([
        {
            type: "select",
            header: "Option",
            key: "option",
            editable: true,
            options: ["Foo", "Bar", "Baz"],
            label: () => "Option",
            validation: {
                required: {},
            },
        },
    ]);

    it("should display required error when submitting an empty select", () => {
        const rows: Row[] = [{ option: "" }];

        cy.mount(() =>
            h(FValidationForm, { useErrorList: false }, () => [
                h(FTable<Row>, {
                    rows,
                    columns,
                }),
                renderButton("submit", { type: "submit" }),
            ]),
        );

        table
            .cell({ row: 1, col: 1 })
            .should("not.have.class", "table-ng__cell--error");

        cy.get('button[type="submit"]').click();

        table
            .cell({ row: 1, col: 1 })
            .should("have.class", "table-ng__cell--error")
            .and("have.attr", "aria-invalid", "true");
    });

    it("should clear required error when a valid option is selected", () => {
        const rows: Row[] = [{ option: "" }];

        cy.mount(() =>
            h(FValidationForm, { useErrorList: false }, () => [
                h(FTable<Row>, {
                    rows,
                    columns,
                }),
                renderButton("submit", { type: "submit" }),
            ]),
        );

        cy.get('button[type="submit"]').click();

        table
            .cell({ row: 1, col: 1 })
            .should("have.class", "table-ng__cell--error");

        table.cell({ col: 1, row: 1 }).click();
        table.cell({ col: 1, row: 1 }).find("select").select("Foo");

        table
            .cell({ col: 1, row: 1 })
            .should("contain.text", "Foo")
            .and("not.have.class", "table-ng__cell--error");
    });
});

describe("4.4 Home and End keyboard behavior", () => {
    interface Row {
        text: string;
        nested?: Row[];
    }

    const expandableAttribute = "nested";

    const rows = ref<Row[]>([
        { text: "A1", nested: [{ text: "A2" }, { text: "A3" }] },
        { text: "B1", nested: [{ text: "B2" }, { text: "B3" }] },
    ]);

    const columns = defineTableColumns<Row>([
        {
            type: "text",
            header: "A",
            key: "text",
        },
    ]);

    it("should handle Home, End, Ctrl+Home and Ctrl+End correctly", () => {
        cy.mount(() =>
            h(FTable<Row>, {
                rows: rows.value,
                columns,
                expandableAttribute,
            }),
        );

        table.expandButton(2).focus().click();
        table.expandButton(1).focus().click();

        table.cell({ row: 3, col: 2 }).focus().click();

        cy.focused().press(Cypress.Keyboard.Keys.HOME);
        table.cell({ row: 3, col: 1 }).should("have.focus");

        table.cell({ row: 6, col: 2 }).focus().click();
        table.cell({ row: 6, col: 2 }).should("have.focus");

        cy.focused().type("{ctrl}{home}");
        table.expandButton(1).should("have.focus");

        cy.focused().press(Cypress.Keyboard.Keys.END);
        table.cell({ row: 1, col: 2 }).should("have.focus");

        cy.focused().type("{ctrl}{end}");
        table.cell({ row: 6, col: 2 }).should("have.focus");
    });
});

describe("6 Expandable table", () => {
    interface Row {
        text: string;
        nested?: Row[];
    }

    const expandableAttribute = "nested";

    const rows = ref<Row[]>([
        { text: "A1", nested: [{ text: "A2" }, { text: "A3" }] },
        { text: "B1", nested: [{ text: "B2" }, { text: "B3" }] },
    ]);

    const columns = defineTableColumns<Row>([
        {
            type: "text",
            header: "A",
            key: "text",
        },
    ]);

    it("6.1 should expand row when pressing Enter on expand cell", () => {
        cy.mount(() =>
            h(FTable<Row>, {
                rows: rows.value,
                columns,
                expandableAttribute,
            }),
        );

        table.expandButton(2).focus();
        table.expandButton(2).type("{enter}");
        table.expandButton(1).focus();
        table.expandButton(1).type("{enter}");

        table.rows().should("have.length", 6);
        table.cell({ row: 2, col: 2 }).should("contain.text", "A2");
        table.cell({ row: 3, col: 2 }).should("contain.text", "A3");

        table.cell({ row: 5, col: 2 }).should("contain.text", "B2");
        table.cell({ row: 6, col: 2 }).should("contain.text", "B3");
    });

    it("6.1 should expand row when pressing Space on expand cell", () => {
        cy.mount(() =>
            h(FTable<Row>, { rows: rows.value, columns, expandableAttribute }),
        );

        table.expandButton(2).focus();
        table.expandButton(2).press(Cypress.Keyboard.Keys.SPACE);

        table.expandButton(1).focus();
        table.expandButton(1).press(Cypress.Keyboard.Keys.SPACE);

        table.rows().should("have.length", 6);
        table.cell({ row: 2, col: 2 }).should("contain.text", "A2");
        table.cell({ row: 3, col: 2 }).should("contain.text", "A3");

        table.cell({ row: 5, col: 2 }).should("contain.text", "B2");
        table.cell({ row: 6, col: 2 }).should("contain.text", "B3");
    });

    describe("6.2 Keyboard navigation", () => {
        interface NavigationRow {
            text: string;
            nested?: NavigationRow[];
        }

        const navRows = ref<NavigationRow[]>([
            { text: "A1", nested: [{ text: "A2" }] },
            { text: "B1" },
        ]);

        const navColumns = defineTableColumns<NavigationRow>([
            {
                type: "text",
                header: "A",
                key: "text",
            },
            {
                type: "text",
                header: "B",
                key: "text",
            },
            {
                type: "text",
                header: "C",
                key: "text",
            },
        ]);

        it("should have correct arrow navigation in the expanded rows", () => {
            cy.mount(() =>
                h(FTable<NavigationRow>, {
                    rows: navRows.value,
                    columns: navColumns,
                    expandableAttribute,
                }),
            );

            table.expandButton(1).click();

            // column 1
            cy.focused().press(Cypress.Keyboard.Keys.DOWN);
            table.cell({ row: 2, col: 1 }).should("have.focus");
            cy.focused().press(Cypress.Keyboard.Keys.DOWN);
            table.cell({ row: 3, col: 1 }).should("have.focus");

            // column 2
            cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
            table.cell({ row: 3, col: 2 }).should("have.focus");
            cy.focused().press(Cypress.Keyboard.Keys.UP);
            table.cell({ row: 2, col: 2 }).should("have.focus");
            cy.focused().press(Cypress.Keyboard.Keys.UP);
            table.cell({ row: 1, col: 2 }).should("have.focus");

            // column 3
            cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
            table.cell({ row: 1, col: 3 }).should("have.focus");
            cy.focused().press(Cypress.Keyboard.Keys.DOWN);
            table.cell({ row: 2, col: 3 }).should("have.focus");
            cy.focused().press(Cypress.Keyboard.Keys.DOWN);
            table.cell({ row: 3, col: 3 }).should("have.focus");

            // row
            cy.focused().press(Cypress.Keyboard.Keys.UP);
            table.cell({ row: 2, col: 3 }).should("have.focus");
            cy.focused().press(Cypress.Keyboard.Keys.LEFT);
            table.cell({ row: 2, col: 2 }).should("have.focus");
            cy.focused().press(Cypress.Keyboard.Keys.LEFT);
            table.cell({ row: 2, col: 1 }).should("have.focus");
        });

        it("should have correct arrow navigation in custom expanded row", () => {
            cy.mount(() =>
                h(
                    FTable<NavigationRow>,
                    {
                        rows: navRows.value,
                        columns: navColumns,
                        expandableAttribute,
                    },
                    { expandable: () => "Foo" },
                ),
            );

            table.expandButton(1).click();

            // column 1
            cy.focused().press(Cypress.Keyboard.Keys.DOWN);
            table.cell({ row: 2, col: 1 }).should("have.focus");
            cy.focused().press(Cypress.Keyboard.Keys.DOWN);
            table.cell({ row: 3, col: 1 }).should("have.focus");

            // column 2
            cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
            table.cell({ row: 3, col: 2 }).should("have.focus");
            cy.focused().press(Cypress.Keyboard.Keys.UP);
            table.cell({ row: 2, col: 2 }).should("have.focus");
            cy.focused().press(Cypress.Keyboard.Keys.UP);
            table.cell({ row: 1, col: 2 }).should("have.focus");

            // column 3
            cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
            table.cell({ row: 1, col: 3 }).should("have.focus");
            cy.focused().press(Cypress.Keyboard.Keys.DOWN);
            table.cell({ row: 2, col: 2 }).should("have.focus");
            cy.focused().press(Cypress.Keyboard.Keys.DOWN);
            table.cell({ row: 3, col: 3 }).should("have.focus");
        });

        it("should scroll the target cell when it is clipped by a scroll container", () => {
            interface Row {
                text: string;
            }

            const rows = ref<Row[]>([{ text: "A1" }]);

            const columns = defineTableColumns<Row>([
                { type: "text", header: "A", key: "text" },
                { type: "text", header: "B", key: "text" },
            ]);

            cy.mount(() =>
                h(
                    "div",
                    {
                        style: {
                            overflowX: "auto",
                            width: "100px",
                        },
                    },
                    [h(FTable<Row>, { rows: rows.value, columns })],
                ),
            );

            cy.get("table")
                .parent()
                .then(($container) => {
                    const container = $container[0];

                    cy.stub(container, "getBoundingClientRect").returns({
                        left: 0,
                        right: 100,
                        top: 0,
                        bottom: 20,
                        width: 100,
                        height: 20,
                        x: 0,
                        y: 0,
                        toJson: () => undefined,
                    });

                    Object.defineProperties(container, {
                        clientWidth: {
                            value: 100,
                            configurable: true,
                        },
                        scrollWidth: {
                            value: 200,
                            configurable: true,
                        },
                    });
                });

            cy.get("table").then(($table) => {
                const { rows } = $table[0];
                const firstCell = rows[1].cells[0];
                const secondCell = rows[1].cells[1];

                cy.stub(secondCell, "getBoundingClientRect").returns({
                    left: 80,
                    right: 180,
                    top: 0,
                    bottom: 20,
                    width: 100,
                    height: 20,
                    x: 80,
                    y: 0,
                    json: () => undefined,
                });

                cy.stub(secondCell, "scrollIntoView").as("scrollIntoView");

                cy.wrap(firstCell).focus();
                cy.wrap(firstCell).should("have.focus");
            });

            cy.focused().press(Cypress.Keyboard.Keys.RIGHT);

            cy.get("@scrollIntoView").should("have.been.calledWith", {
                block: "nearest",
                inline: "nearest",
            });
        });

        it("should not scroll the target cell when it is already visible", () => {
            interface Row {
                text: string;
            }

            const rows = ref<Row[]>([{ text: "A1" }]);

            const columns = defineTableColumns<Row>([
                { type: "text", header: "A", key: "text" },
                { type: "text", header: "B", key: "text" },
            ]);

            cy.mount(() =>
                h(
                    "div",
                    {
                        style: {
                            overflowX: "auto",
                            width: "100px",
                        },
                    },
                    [h(FTable<Row>, { rows: rows.value, columns })],
                ),
            );

            cy.get("table")
                .parent()
                .then(($container) => {
                    const container = $container[0];

                    cy.stub(container, "getBoundingClientRect").returns({
                        left: 0,
                        right: 100,
                        top: 0,
                        bottom: 20,
                        width: 100,
                        height: 20,
                        x: 0,
                        y: 0,
                        toJson: () => undefined,
                    });
                });

            cy.get("table").then(($table) => {
                const { rows } = $table[0];
                const firstCell = rows[1].cells[0];
                const secondCell = rows[1].cells[1];

                cy.stub(secondCell, "getBoundingClientRect").returns({
                    left: 10,
                    right: 90,
                    top: 0,
                    bottom: 20,
                    width: 100,
                    height: 20,
                    x: 0,
                    y: 0,
                    json: () => undefined,
                });

                cy.stub(secondCell, "scrollIntoView").as("scrollIntoView");

                cy.wrap(firstCell).focus();
                cy.wrap(firstCell).should("have.focus");
            });

            cy.focused().press(Cypress.Keyboard.Keys.RIGHT);

            cy.get("@scrollIntoView").should("not.have.been.called");
        });
    });

    describe("6.3 Collapse expanded row", () => {
        const rows = ref<Row[]>([
            { text: "A1", nested: [{ text: "A2" }, { text: "A3" }] },
            { text: "B1", nested: [{ text: "B2" }, { text: "B3" }] },
        ]);

        const columns = defineTableColumns<Row>([
            {
                type: "rowheader",
                header: "A",
                key: "text",
            },
        ]);

        it("should collapse expanded row when pressing Enter on expand button", () => {
            cy.mount(() =>
                h(FTable<Row>, {
                    rows: rows.value,
                    columns,
                    expandableAttribute,
                }),
            );

            table.rows().should("have.length", 2);

            table.expandButton(2).focus().type("{enter}");
            table.expandButton(1).focus().type("{enter}");

            table.rows().should("have.length", 6);
            //collapse
            table.expandButton(4).focus().type("{enter}");
            table.expandButton(1).focus().type("{enter}");

            table.rows().should("have.length", 2);
        });

        it("should collapse expanded row when pressing Space on expand button", () => {
            cy.mount(() =>
                h(FTable<Row>, {
                    rows: rows.value,
                    columns,
                    expandableAttribute,
                }),
            );

            table.rows().should("have.length", 2);

            table.expandButton(2).focus();
            table.expandButton(2).press(Cypress.Keyboard.Keys.SPACE);
            table.expandButton(1).focus();
            table.expandButton(1).press(Cypress.Keyboard.Keys.SPACE);

            table.rows().should("have.length", 6);

            //collapse
            table.expandButton(4).focus();
            table.expandButton(4).press(Cypress.Keyboard.Keys.SPACE);
            table.expandButton(1).focus();
            table.expandButton(1).press(Cypress.Keyboard.Keys.SPACE);

            table.rows().should("have.length", 2);
        });
    });
});

describe("5 tabstop", () => {
    interface TabstopRow {
        foo: string;
        bar: string;
    }

    function mountTabstopTestbed(): {
        buttonBeforeTable: string;
        buttonAfterTable: string;
        buttonAddRow: string;
        buttonRemoveRow: string;
    } {
        const rows = ref<TabstopRow[]>([
            { foo: "1", bar: "alpha" },
            { foo: "2", bar: "beta" },
            { foo: "3", bar: "gamma" },
        ]);

        const columns = defineTableColumns<TabstopRow>([
            {
                type: "text",
                header: "foo",
                key: "foo",
            },
            {
                type: "button",
                header: "remove",
                icon: "trashcan",
                screenreaderText(row) {
                    return row.bar;
                },
                onClick(row) {
                    rows.value.splice(rows.value.indexOf(row), 1);
                },
            },
        ]);

        const buttonBeforeTable = "button-before-table";
        const buttonAfterTable = "button-after-table";
        const buttonAddRow = "button-add-row";
        const buttonRemoveRow = "button-remove-row";
        const counter = ref(4);

        cy.mount(() =>
            h("div", [
                renderButton("Before table", { dataTest: buttonBeforeTable }),
                h(FTable<TabstopRow>, {
                    rows: rows.value,
                    columns,
                }),
                renderButton("After table", { dataTest: buttonAfterTable }),
                renderButton("Add row", {
                    dataTest: buttonAddRow,
                    onClick() {
                        rows.value.push({
                            foo: String(counter.value++),
                            bar: "Added row",
                        });
                    },
                }),
                renderButton("Remove row", {
                    dataTest: buttonRemoveRow,
                    onClick: () => rows.value.shift(),
                }),
            ]),
        );

        return {
            buttonBeforeTable: getTestSelector(buttonBeforeTable),
            buttonAfterTable: getTestSelector(buttonAfterTable),
            buttonAddRow: getTestSelector(buttonAddRow),
            buttonRemoveRow: getTestSelector(buttonRemoveRow),
        };
    }

    interface NavigationRow {
        staticText: string;
        editText: string;
        select: string;
        staticSelect: string;
        checkbox: boolean;
        button: string;
        anchor: string;
        custom: string;
        children?: NavigationRow[];
    }

    function mountNavigationTestbed(slots?: object): {
        buttonBeforeTable: string;
    } {
        const expandableAttribute = "children";

        const rows = ref<NavigationRow[]>([
            {
                staticText: "awesome static text",
                editText: "awesome edit text",
                staticSelect: "awesome static option",
                select: "awesome option",
                checkbox: true,
                button: "awesome button",
                anchor: "awesome anchor",
                custom: "awesome custom",
                children: [
                    {
                        staticText: "child static text",
                        editText: "child edit text",
                        staticSelect: "another static option",
                        select: "another option",
                        checkbox: false,
                        button: "child button",
                        anchor: "child anchor",
                        custom: "child custom",
                    },
                ],
            },
        ]);

        const columns = defineTableColumns<NavigationRow>([
            {
                type: "text",
                header: "static text header",
                key: "staticText",
            },
            {
                type: "text",
                editable: true,
                header: "edit text header",
                key: "editText",
                label: () => "edit text label",
            },
            {
                type: "select",
                header: "static select header",
                options: ["awesome option", "catastrophic option"],
                key: "staticSelect",
                label: () => "select label",
                editable: false,
            },
            {
                type: "select",
                header: "select header",
                options: ["awesome option", "catastrophic option"],
                key: "select",
                label: () => "select label",
            },
            {
                type: "checkbox",
                header: "checkbox header",
                key: "checkbox",
                label: () => "checkbox label",
            },
            {
                type: "button",
                header: "button header",
                screenreaderText(row) {
                    return row.button;
                },
                icon: "bell",
            },
            {
                type: "anchor",
                header: "anchor header",
                text(row) {
                    return row.anchor;
                },
                href: "awesome href",
            },
        ]);

        const buttonBeforeTable = "button-before-table";

        cy.viewport(1200, 600);
        cy.mount(() =>
            h("div", [
                renderButton("Before table", { dataTest: buttonBeforeTable }),
                h(
                    /* eslint-disable-next-line @typescript-eslint/no-unsafe-argument -- false positive (vue-tsc) */
                    FTable<NavigationRow>,
                    {
                        rows: rows.value,
                        columns,
                        expandableAttribute,
                        selectable: "multi",
                    },
                    slots,
                ),
            ]),
        );

        return {
            buttonBeforeTable: getTestSelector(buttonBeforeTable),
        };
    }

    it("5.1 should default to first datacell", () => {
        const { buttonBeforeTable } = mountTabstopTestbed();
        cy.get(buttonBeforeTable).focus();
        cy.focused().press(Cypress.Keyboard.Keys.TAB);

        table.cell({ row: 1, col: 1 }).should("have.focus");
    });

    it("5.1 should leave table on tab", () => {
        const { buttonBeforeTable, buttonAfterTable } = mountTabstopTestbed();
        cy.get(buttonBeforeTable).focus();
        cy.focused().press(Cypress.Keyboard.Keys.TAB);
        cy.focused().press(Cypress.Keyboard.Keys.TAB);
        cy.get(buttonAfterTable).should("have.focus");
    });

    it("5.2 should only have one tabstop", () => {
        const { buttonBeforeTable } = mountTabstopTestbed();
        table.cell({ row: 2, col: 1 }).as("td").click();
        cy.focused().press(Cypress.Keyboard.Keys.TAB);
        cy.focused().should("contain.text", "After table");
        cy.get(buttonBeforeTable).focus();
        cy.focused().press(Cypress.Keyboard.Keys.TAB);
        cy.get("@td").should("have.focus");
    });

    it("5.3 should have tabstop on focused element", () => {
        const { buttonBeforeTable } = mountTabstopTestbed();
        cy.get(buttonBeforeTable).focus();
        cy.focused().press(Cypress.Keyboard.Keys.TAB);
        cy.focused().should("contain.text", "1");
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        cy.focused().should("contain.text", "alpha");
    });

    it("5.4 should fallback according to first-cell mode when current tabstop is removed", () => {
        const { buttonBeforeTable } = mountTabstopTestbed();
        cy.get(buttonBeforeTable).focus();
        cy.focused().press(Cypress.Keyboard.Keys.TAB);
        cy.focused().should("contain.text", "1");
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        cy.focused().click();
        cy.focused().should("contain.text", "2");
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        cy.focused().click();
        cy.focused().should("contain.text", "3");
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        cy.focused().click();
        cy.focused().should("contain.text", "Tabellen är tom");
    });

    it("5.5/5.6 should fallback according to sticky mode with priority when current tabstop is removed", () => {
        cy.mount(FTableTabstopExample);

        table.cell({ row: 2, col: 3 }).should("contain.text", "beta");
        table.cell({ row: 2, col: 3 }).click();
        cy.focused().should("contain.text", "alpha");
        cy.focused().click();
        cy.focused().should("contain.text", "gamma");
        cy.focused().click();
        cy.focused().should("contain.text", "Tabellen är tom");
    });

    it("5.6 expanded row should fallback according to sticky mode with priority when current tabstop is removed", () => {
        cy.mount(FTableTabstopExample);

        table.cell({ row: 3, col: 1 }).click();
        table.cell({ row: 5, col: 3 }).should("contain.text", "gamma_sub2");
        table.cell({ row: 5, col: 3 }).click();
        cy.focused().should("contain.text", "gamma_sub1");
        cy.focused().click();
        cy.focused().should("contain.text", "gamma");
        cy.focused().click();
        cy.focused().should("contain.text", "beta");
    });

    it("5.6 expanded child row should fallback to row above with the same column when current tabstop is removed", () => {
        cy.mount(FTableTabstopExample);

        table.cell({ row: 1, col: 1 }).click();
        table.cell({ row: 2, col: 3 }).should("contain.text", "alpha_sub1");
        table.cell({ row: 2, col: 3 }).click();
        cy.focused().should("contain.text", "alpha");
    });

    it("should not set focus when removing rows from outside table", () => {
        const { buttonRemoveRow } = mountTabstopTestbed();
        cy.get(buttonRemoveRow).focus();
        cy.focused().click();
        cy.get(buttonRemoveRow).should("be.focused");
        cy.focused().click();
        cy.get(buttonRemoveRow).should("be.focused");
        cy.focused().click();
        cy.get(buttonRemoveRow).should("be.focused");
    });

    it("should set tabstop to first cell when a first row is added", () => {
        const { buttonBeforeTable, buttonAddRow } = mountTabstopTestbed();
        cy.get(buttonBeforeTable).focus();
        cy.focused().press(Cypress.Keyboard.Keys.TAB);
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        cy.focused().click();
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        cy.focused().click();
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        cy.focused().click();
        cy.get(buttonAddRow).click();
        table.cell({ row: 1, col: 1 }).should("have.attr", "tabindex", "0");
    });

    it("should set correct tabstop for all types of headers, cells and footer on navigation", () => {
        const slots = {
            footer() {
                return "footer";
            },
        };
        const { buttonBeforeTable } = mountNavigationTestbed(slots);
        cy.get(buttonBeforeTable).focus();
        cy.focused().press(Cypress.Keyboard.Keys.TAB);
        // {1, 1}: expand button
        cy.focused().click();
        cy.focused()
            .should("have.prop", "tagName", "BUTTON")
            .should("have.attr", "aria-expanded", "true")
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        // {1, 2}: selectable checkbox
        cy.focused().click();
        cy.focused()
            .should("have.prop", "tagName", "INPUT")
            .should("have.attr", "type", "checkbox")
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        // {1, 3}: static text
        cy.focused()
            .should("have.prop", "tagName", "TD")
            .should("contain.text", "awesome static text")
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        // {1, 4}: edit text
        cy.focused()
            .should("have.prop", "tagName", "TD")
            .should("contain.text", "awesome edit text")
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        // {1, 5}: static select
        cy.focused()
            .should("have.prop", "tagName", "TD")
            .should("contain.text", "awesome static option")
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        // {1, 6}: select
        cy.focused()
            .should("have.prop", "tagName", "SELECT")
            .should("contain.text", "awesome option")
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        // {1, 7}: checkbox
        cy.focused()
            .should("have.prop", "tagName", "INPUT")
            .should("have.attr", "type", "checkbox")
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        // {1, 8}: button
        cy.focused()
            .should("have.prop", "tagName", "BUTTON")
            .should("contain.text", "awesome button")
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        // {1, 9}: anchor
        cy.focused()
            .should("have.prop", "tagName", "A")
            .should("contain.text", "awesome anchor")
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.UP);
        // {0, 9}: anchor header
        cy.focused()
            .should("have.prop", "tagName", "TH")
            .should("contain.text", "anchor header", true)
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.LEFT);
        // {0, 8}: button header
        cy.focused()
            .should("have.prop", "tagName", "TH")
            .should("contain.text", "button header", true)
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.LEFT);
        // {0, 7}: checkbox header
        cy.focused()
            .should("have.prop", "tagName", "TH")
            .should("contain.text", "checkbox header", true)
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.LEFT);
        // {0, 6}: select header
        cy.focused()
            .should("have.prop", "tagName", "TH")
            .should("contain.text", "select header", true)
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.LEFT);
        // {0, 5}: static select header
        cy.focused()
            .should("have.prop", "tagName", "TH")
            .should("contain.text", "static select header", true)
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.LEFT);
        // {0, 4}: edit text header
        cy.focused()
            .should("have.prop", "tagName", "TH")
            .should("contain.text", "edit text header", true)
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.LEFT);
        // {0, 3}: static text header
        cy.focused()
            .should("have.prop", "tagName", "TH")
            .should("contain.text", "static text header", true)
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.LEFT);
        // {0, 2}: selectable header
        cy.focused()
            .should("have.prop", "tagName", "INPUT")
            .should("have.attr", "type", "checkbox")
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.LEFT);
        // {0, 1}: expand header (empty)
        cy.focused()
            .should("have.prop", "tagName", "TH")
            .should("not.have.text")
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.DOWN);
        // {1, 1}: expand
        cy.focused().press(Cypress.Keyboard.Keys.DOWN);
        // {2, 1}: expand for child (empty)
        cy.focused()
            .should("have.prop", "tagName", "TD")
            .should("not.have.text")
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.DOWN);
        // {3, 1}: expand footer
        cy.focused()
            .should("have.prop", "tagName", "TD")
            .should("have.text", "footer")
            .should("have.attr", "tabindex", 0);
        cy.focused().press(Cypress.Keyboard.Keys.UP);
        // {2, 1}: expand for child (empty)
        cy.focused()
            .should("have.prop", "tagName", "TD")
            .should("not.have.text")
            .should("have.attr", "tabindex", 0);
    });

    it("should set correct tabstop for all types of headers, cells and footer on click", () => {
        const slots = {
            footer() {
                return "footer";
            },
        };
        mountNavigationTestbed(slots);

        // {1, 1}: expand button
        table.cell({ row: 1, col: 1 }).click();
        cy.focused()
            .should("have.prop", "tagName", "BUTTON")
            .should("have.attr", "aria-expanded", "true")
            .should("have.attr", "tabindex", 0);
        // {1, 2}: selectable checkbox
        table.cell({ row: 1, col: 2 }).click();
        cy.focused()
            .should("have.prop", "tagName", "INPUT")
            .should("have.attr", "type", "checkbox")
            .should("have.attr", "tabindex", 0);
        // {1, 3}: static text
        table.cell({ row: 1, col: 3 }).click();
        cy.focused()
            .should("have.prop", "tagName", "TD")
            .should("contain.text", "awesome static text")
            .should("have.attr", "tabindex", 0);
        // {1, 4}: edit text
        table.cell({ row: 1, col: 4 }).click();
        cy.focused()
            .should("have.prop", "tagName", "INPUT")
            .should("have.attr", "tabindex", 0);
        // {1, 5}: static select
        table.cell({ row: 1, col: 5 }).click();
        cy.focused()
            .should("have.prop", "tagName", "TD")
            .should("contain.text", "awesome static option")
            .should("have.attr", "tabindex", 0);
        // {1, 6}: select
        table.cell({ row: 1, col: 6 }).click();
        cy.focused()
            .should("have.prop", "tagName", "SELECT")
            .should("contain.text", "awesome option")
            .should("have.attr", "tabindex", 0);
        // {1, 7}: checkbox
        table.cell({ row: 1, col: 7 }).click();
        cy.focused()
            .should("have.prop", "tagName", "INPUT")
            .should("have.attr", "type", "checkbox")
            .should("have.attr", "tabindex", 0);
        // {1, 8}: button
        table.cell({ row: 1, col: 8 }).click();
        cy.focused()
            .should("have.prop", "tagName", "BUTTON")
            .should("contain.text", "awesome button")
            .should("have.attr", "tabindex", 0);
        // {0, 9}: anchor header
        table.header(9).click();
        cy.focused()
            .should("have.prop", "tagName", "TH")
            .should("contain.text", "anchor header", true)
            .should("have.attr", "tabindex", 0);
        // {0, 8}: button header
        table.header(8).click();
        cy.focused()
            .should("have.prop", "tagName", "TH")
            .should("contain.text", "button header", true)
            .should("have.attr", "tabindex", 0);
        // {0, 7}: checkbox header
        table.header(7).click();
        cy.focused()
            .should("have.prop", "tagName", "TH")
            .should("contain.text", "checkbox header", true)
            .should("have.attr", "tabindex", 0);
        // {0, 6}: select header
        table.header(6).click();
        cy.focused()
            .should("have.prop", "tagName", "TH")
            .should("contain.text", "select header", true)
            .should("have.attr", "tabindex", 0);
        // {0, 5}: static select header
        table.header(5).click();
        cy.focused()
            .should("have.prop", "tagName", "TH")
            .should("contain.text", "static select header", true)
            .should("have.attr", "tabindex", 0);
        // {0, 4}: edit text header
        table.header(4).click();
        cy.focused()
            .should("have.prop", "tagName", "TH")
            .should("contain.text", "edit text header", true)
            .should("have.attr", "tabindex", 0);
        // {0, 3}: static text header
        table.header(3).click();
        cy.focused()
            .should("have.prop", "tagName", "TH")
            .should("contain.text", "static text header", true)
            .should("have.attr", "tabindex", 0);
        // {0, 2}: selectable header
        table.header(2).click();
        cy.focused()
            .should("have.prop", "tagName", "INPUT")
            .should("have.attr", "type", "checkbox")
            .should("have.attr", "tabindex", 0);
        // {0, 1}: expand header (empty)
        table.header(1).click();
        cy.focused()
            .should("have.prop", "tagName", "TH")
            .should("not.have.text")
            .should("have.attr", "tabindex", 0);
        // {2, 1}: expand for child (empty)
        table.cell({ row: 2, col: 1 }).click();
        cy.focused()
            .should("have.prop", "tagName", "TD")
            .should("not.have.text")
            .should("have.attr", "tabindex", 0);
        // {3, 1}: expand footer
        table.footer().click();
        cy.focused()
            .should("have.prop", "tagName", "TD")
            .should("have.text", "footer")
            .should("have.attr", "tabindex", 0);
    });

    it("should allow tab navigation in and out of expanded row", () => {
        const { buttonBeforeTable } = mountNavigationTestbed();

        table.expandButton(1).click();
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        cy.focused().press(Cypress.Keyboard.Keys.DOWN);
        table.cell({ row: 2, col: 3 }).should("have.focus");

        cy.focused().realPress(["Shift", "Tab"]);
        cy.get(buttonBeforeTable).should("have.focus");

        cy.focused().press(Cypress.Keyboard.Keys.TAB);
        table.cell({ row: 2, col: 3 }).should("have.focus");
    });

    it("should allow tab navigation in and out of custom expanded row", () => {
        const slots = { expandable: () => "Foo" };
        const { buttonBeforeTable } = mountNavigationTestbed(slots);

        table.expandButton(1).click();
        cy.focused().press(Cypress.Keyboard.Keys.RIGHT);
        cy.focused().press(Cypress.Keyboard.Keys.DOWN);
        table.cell({ row: 2, col: 2 }).should("have.focus");

        cy.focused().realPress(["Shift", "Tab"]);
        cy.get(buttonBeforeTable).should("have.focus");

        cy.focused().press(Cypress.Keyboard.Keys.TAB);
        table.cell({ row: 2, col: 2 }).should("have.focus");
    });
});

describe("Radio button single‑select functionality in table", () => {
    interface Row {
        text: string;
    }

    const rows = ref<Row[]>([{ text: "A1" }, { text: "A2" }]);

    const columns = defineTableColumns<Row>([
        {
            type: "text",
            header: "A",
            key: "text",
        },
    ]);

    it("should allow selecting only one row at a time by clicking its radio button", () => {
        cy.mount(() =>
            h(FTable<Row>, {
                rows: rows.value,
                columns,
                selectable: "single",
            }),
        );
        table.selectInput(1).should("not.be.checked");
        table.selectInput(2).should("not.be.checked");

        table.selectInput(2).click();
        table.selectInput(1).should("not.be.checked");
        table.selectInput(2).should("be.checked").and("be.focused");

        table.selectInput(1).click();
        table.selectInput(1).should("be.checked").and("be.focused");
        table.selectInput(2).should("not.be.checked");
    });

    it("should allow selecting only one row using the space key", () => {
        const selectedRows: Row[] = [];
        cy.mount(() =>
            h(FTable<Row>, {
                rows: rows.value,
                columns,
                selectable: "single",
                selectedRows,
            }),
        );
        table.selectInput(1).should("not.be.checked");
        table.selectInput(2).should("not.be.checked");

        table.selectInput(2).focus().press(Cypress.Keyboard.Keys.SPACE);

        table.selectInput(1).should("not.be.checked");
        table.selectInput(2).should("be.checked").and("be.focused");

        table.selectInput(1).focus().press(Cypress.Keyboard.Keys.SPACE);
        table.selectInput(1).should("be.checked").and("be.focused");
        table.selectInput(2).should("not.be.checked");
    });

    it(`should render radio buttons, single select correctly (visual check)`, () => {
        const selectedRows: Row[] = [];
        cy.mount(() =>
            h(
                FTable<Row>,
                {
                    rows: rows.value,
                    columns,
                    selectable: "single",
                    selectedRows,
                },
                {
                    caption() {
                        return "Verifierar att radioknappar är renderade korrekt vid enkelval.";
                    },
                },
            ),
        );

        table.selectInput(2).focus().press(Cypress.Keyboard.Keys.SPACE);
        cy.toMatchScreenshot();
    });

    it("should not have bulk operation for single select", () => {
        const selectedRows: Row[] = [];
        cy.mount(() =>
            h(FTable<Row>, {
                rows: rows.value,
                columns,
                selectable: "single",
                selectedRows,
            }),
        );

        table.selectHeaderInput().should("not.exist");
    });
});

describe("7 Bulk Operation ", () => {
    describe("7.2 Bulk Operation Checkbox States", () => {
        interface Row {
            text: string;
        }

        const rows = ref<Row[]>([{ text: "A1" }, { text: "A2" }]);

        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "A",
                key: "text",
            },
        ]);

        it("should show indeterminate state when some rows are selected (visual check)", () => {
            const selectedRows = ref<Row[]>([]);
            cy.mount(() =>
                h(
                    FTable<Row>,
                    {
                        rows: rows.value,
                        columns,
                        selectable: "multi",
                        selectedRows: selectedRows.value,
                        "onUpdate:selectedRows": (value: Row[]) => {
                            selectedRows.value = value;
                        },
                    },
                    {
                        caption() {
                            return "Verifierar att övre kryssrutan är delvis vald när inte alla rader är valda.";
                        },
                    },
                ),
            );

            table.selectInput(1).focus().click();
            cy.toMatchScreenshot();
        });

        it("should show state when selected with click", () => {
            const selectedRows = ref<Row[]>([]);
            cy.mount(() =>
                h(FTable<Row>, {
                    rows: rows.value,
                    columns,
                    selectable: "multi",
                    selectedRows: selectedRows.value,
                    "onUpdate:selectedRows": (value: Row[]) => {
                        selectedRows.value = value;
                    },
                }),
            );

            table
                .selectHeaderInput()
                .should("not.be.checked")
                .and("have.prop", "indeterminate", false);
            table.selectInput(1).should("not.be.checked");
            table.selectInput(2).should("not.be.checked");
            //select row
            table.selectInput(1).focus().click();

            table
                .selectHeaderInput()
                .should("not.be.checked")
                .and("have.prop", "indeterminate", true);

            table.selectInput(1).should("be.checked");
            table.selectInput(2).should("not.be.checked");
            //select all rows
            table.selectHeaderInput().focus().click();

            table
                .selectHeaderInput()
                .should("be.checked")
                .and("have.prop", "indeterminate", false);
            table.selectInput(1).should("be.checked");
            table.selectInput(2).should("be.checked");
            //deselect all rows
            table.selectHeaderInput().focus().click();

            table
                .selectHeaderInput()
                .should("not.be.checked")
                .and("have.prop", "indeterminate", false);
            table.selectInput(1).should("not.be.checked");
            table.selectInput(2).should("not.be.checked");
        });

        it("should show state when selected with space", () => {
            const selectedRows = ref<Row[]>([]);
            cy.mount(() =>
                h(FTable<Row>, {
                    rows: rows.value,
                    columns,
                    selectable: "multi",
                    selectedRows: selectedRows.value,
                    "onUpdate:selectedRows": (value: Row[]) => {
                        selectedRows.value = value;
                    },
                }),
            );
            //select row
            table.selectInput(1).focus().press(Cypress.Keyboard.Keys.SPACE);

            table
                .selectHeaderInput()
                .should("not.be.checked")
                .and("have.prop", "indeterminate", true);

            table.selectInput(1).should("be.checked");
            table.selectInput(2).should("not.be.checked");

            //select all rows
            table
                .selectHeaderInput()
                .focus()
                .press(Cypress.Keyboard.Keys.SPACE);

            table
                .selectHeaderInput()
                .should("be.checked")
                .and("have.prop", "indeterminate", false);
            table.selectInput(1).should("be.checked");
            table.selectInput(2).should("be.checked");
        });
    });

    describe("7.4 Bulk selection in expandable", () => {
        interface Row {
            text: string;
            expandableRows?: Row[];
        }

        const expandableAttribute = "expandableRows";

        const rows = ref<Row[]>([
            { text: "A1", expandableRows: [{ text: "A2" }] },
            { text: "B1" },
            { text: "C1", expandableRows: [{ text: "C2" }] },
        ]);

        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "A",
                key: "text",
            },
            {
                type: "text",
                header: "B",
                key: "text",
            },
        ]);

        it("should allow selecting all top-level rows in expandable table", () => {
            const selectedRows = ref<Row[]>([]);
            cy.mount(() =>
                h(FTable<Row>, {
                    rows: rows.value,
                    columns,
                    expandableAttribute,
                    selectable: "multi",
                    selectedRows: selectedRows.value,
                    "onUpdate:selectedRows": (value: Row[]) => {
                        selectedRows.value = value;
                    },
                }),
            );

            table.expandButton(3).click();
            table.expandButton(1).click();

            table.selectHeaderInput().focus().click();

            table
                .selectHeaderInput()
                .should("be.checked")
                .and("have.prop", "indeterminate", false);
            table.selectInput(1).should("be.checked");
            table.cell({ row: 2, col: 2 }).should("be.empty");
            table.selectInput(3).should("be.checked");
            table.selectInput(4).should("be.checked");
            table.cell({ row: 5, col: 2 }).should("be.empty");
        });

        it("should allow selecting top-level row in expandable table", () => {
            const selectedRows = ref<Row[]>([]);
            cy.mount(() =>
                h(FTable<Row>, {
                    rows: rows.value,
                    columns,
                    expandableAttribute,
                    selectable: "multi",
                    selectedRows: selectedRows.value,
                    "onUpdate:selectedRows": (value: Row[]) => {
                        selectedRows.value = value;
                    },
                }),
            );

            table.expandButton(3).click();
            table.expandButton(1).click();
            table.selectInput(1).focus().click();

            table
                .selectHeaderInput()
                .should("not.be.checked")
                .and("have.prop", "indeterminate", true);

            table.selectInput(1).should("be.checked");
            table.cell({ row: 2, col: 2 }).should("be.empty");
            table.selectInput(3).should("not.be.checked");
            table.selectInput(4).should("not.be.checked");
            table.cell({ row: 5, col: 2 }).should("be.empty");
        });
    });
});

describe("select cell non-editable", () => {
    interface Row {
        option: string;
    }

    const rows = ref<Row[]>([{ option: "Foo" }, { option: "Bar" }]);
    const columns = defineTableColumns<Row>([
        {
            type: "select",
            header: "Header",
            options: ["Foo", "Bar", "Baz"],
            key: "option",
            label: () => "Label",
            editable: false,
        },
    ]);

    it("should not open select on click (visual)", () => {
        cy.mount(() =>
            h(
                FTable<Row>,
                {
                    rows: rows.value,
                    columns,
                },
                {
                    caption() {
                        return "select cell should be static";
                    },
                },
            ),
        );

        table.cell({ row: 2, col: 1 }).click();
        cy.toMatchScreenshot();
    });
});

describe("select cell", () => {
    interface Row {
        option: string;
    }

    const rows = ref<Row[]>([]);
    const columns = defineTableColumns<Row>([
        {
            type: "select",
            header: "Header",
            options: ["Foo", "Bar", "Baz"],
            key: "option",
            label: () => "Label",
        },
    ]);

    beforeEach(() => {
        rows.value = [{ option: "Foo" }, { option: "Bar" }];
    });

    it("should set value when selecting a native option", () => {
        /* eslint-disable-next-line unicorn/no-non-function-verb-prefix -- technical debt */
        const setValueRows = ref<Row[]>([{ option: "Foo" }, { option: "Bar" }]);
        cy.mount(() =>
            h(FTable<Row>, {
                rows: setValueRows.value,
                columns,
            }),
        );

        table.select({ row: 1, col: 1 }).select("Baz");
        table.cell({ row: 1, col: 1 }).should("contain.text", "Baz");
        table.cell({ row: 2, col: 1 }).should("contain.text", "Bar");
    });

    it("1.2 should not focus next row on selecting option with enter", () => {
        cy.mount(() => h(FTable<Row>, { rows: rows.value, columns }));

        table.select({ row: 1, col: 1 }).select("Baz");
        table.cell({ row: 2, col: 1 }).should("not.have.focus");
    });

    it("should keep focus on select after choosing an option on last row", () => {
        cy.mount(() => h(FTable<Row>, { rows: rows.value, columns }));

        table.select({ row: 2, col: 1 }).select("Baz");
        table.select({ row: 2, col: 1 }).should("have.focus");
    });

    it("should keep focus on select after choosing an option on last row with footer", () => {
        cy.mount(() =>
            h(
                FTable<Row>,
                {
                    rows: rows.value,
                    columns,
                },
                {
                    footer() {
                        return "Lorem ipsum";
                    },
                },
            ),
        );

        table.select({ row: 2, col: 1 }).select("Baz");
        table.select({ row: 2, col: 1 }).should("have.focus");
    });

    it("should move focus out of select cell on tab", () => {
        cy.mount(() => h(FTable<Row>, { rows: rows.value, columns }));

        table.cell({ row: 1, col: 1 }).focus();
        cy.focused().press(Cypress.Keyboard.Keys.ENTER);
        cy.focused().press(Cypress.Keyboard.Keys.TAB);

        table.cell({ row: 1, col: 1 }).should("not.be.focused");
    });

    it("should move focus out of select cell on shift-tab", () => {
        cy.mount(() => h(FTable<Row>, { rows: rows.value, columns }));

        table.cell({ row: 1, col: 1 }).focus();
        cy.focused().press(Cypress.Keyboard.Keys.ENTER);
        cy.focused().realPress(["Shift", "Tab"]);

        table.cell({ row: 1, col: 1 }).should("not.be.focused");
    });

    it("should move focus out of select cell on click outside", () => {
        cy.mount(() => h(FTable<Row>, { rows: rows.value, columns }));

        table.cell({ row: 1, col: 1 }).click();

        cy.get("body").realClick({ position: "topLeft" });
        table.cell({ row: 1, col: 1 }).should("not.be.focused");
    });

    it("1.1 should have correct styling when open", () => {
        cy.mount(() =>
            h(
                FTable<Row>,
                {
                    rows: rows.value,
                    columns,
                },
                {
                    caption() {
                        return "select cell should have correct styling when open";
                    },
                },
            ),
        );

        table
            .select({ row: 2, col: 1 })
            .should("be.visible")
            .and("have.value", "Bar")
            .realClick();
        cy.toMatchScreenshot();
        cy.get("body").realClick({ position: "topLeft" });
    });

    it("should have correct styling when focused", () => {
        cy.mount(() =>
            h(
                FTable<Row>,
                {
                    rows: rows.value,
                    columns,
                },
                {
                    caption() {
                        return "select cell should have correct styling when focused";
                    },
                },
            ),
        );

        table.cell({ row: 2, col: 1 }).focus();
        table.cell({ row: 2, col: 1 }).should("have.focus");
        cy.toMatchScreenshot();
        cy.get("body").realClick({ position: "topLeft" });
    });

    it("1.3 should not wrap around when navigating an open select", () => {
        cy.mount(() => h(FTable<Row>, { rows: rows.value, columns }));

        table.select({ row: 1, col: 1 }).select("Foo").realClick();
        cy.focused().press(Cypress.Keyboard.Keys.UP);
        cy.focused().press(Cypress.Keyboard.Keys.ENTER);
        table.select({ row: 1, col: 1 }).should("have.value", "Foo");

        table.select({ row: 1, col: 1 }).select("Baz").realClick();
        cy.focused().press(Cypress.Keyboard.Keys.DOWN);
        cy.focused().press(Cypress.Keyboard.Keys.ENTER);
        table.select({ row: 1, col: 1 }).should("have.value", "Baz");
    });
});

describe("editable cell", () => {
    interface Row {
        text: string;
    }

    const rows = ref<Row[]>([{ text: "Foo" }, { text: "Bar" }]);

    it("should move to next row on Enter after clearing a directly typed value with validation", () => {
        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Text",
                editable: true,
                key: "text",
                label: () => "text",
                validation: {
                    required: {},
                    maxLength: { length: 5 },
                },
            },
        ]);

        cy.mount(() => h(FTable<Row>, { rows: rows.value, columns }));

        table.cell({ row: 1, col: 1 }).focus().should("have.focus");

        cy.focused().type("Baz");

        table.cell({ row: 1, col: 1 }).find("input").should("have.focus");

        cy.focused().clear();
        cy.focused().press(Cypress.Keyboard.Keys.ENTER);

        table.cell({ row: 2, col: 1 }).should("have.focus");
    });

    it("should move to next row on Enter after clearing a directly typed value without validation", () => {
        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Text",
                editable: true,
                key: "text",
                label: () => "text",
            },
        ]);

        cy.mount(() => h(FTable<Row>, { rows: rows.value, columns }));

        table.cell({ row: 1, col: 1 }).focus().should("have.focus");

        cy.focused().type("Baz");

        table.cell({ row: 1, col: 1 }).find("input").should("have.focus");

        cy.focused().clear();
        cy.focused().press(Cypress.Keyboard.Keys.ENTER);

        table.cell({ row: 2, col: 1 }).should("have.focus");
    });

    it("should render static and editable text cells with the same height", () => {
        interface Row {
            staticText: string;
            editableText: string;
        }

        const rows = ref<Row[]>([
            { staticText: "Static", editableText: "Editable" },
        ]);

        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Static",
                key: "staticText",
            },
            {
                type: "text",
                header: "Editable",
                editable: true,
                key: "editableText",
                label: () => "Editable text",
            },
        ]);

        cy.mount(() => h(FTable<Row>, { rows: rows.value, columns }));

        table.cell({ row: 1, col: 1 }).then(($staticCell) => {
            table.cell({ row: 1, col: 2 }).then(($editableCell) => {
                expect($staticCell[0].getBoundingClientRect().height).to.equal(
                    $editableCell[0].getBoundingClientRect().height,
                );
            });
        });
    });

    it("should render static-only and editable text rows with the same height", () => {
        interface Row {
            text: string;
        }

        const staticRows = ref<Row[]>([{ text: "Text" }]);
        const editableRows = ref<Row[]>([{ text: "Text" }]);

        const staticColumns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Static",
                key: "text",
            },
        ]);

        const editableColumns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Editable",
                editable: true,
                key: "text",
                label: () => "Editable text",
            },
        ]);

        cy.mount(() =>
            h("div", [
                h(FTable<Row>, {
                    rows: staticRows.value,
                    columns: staticColumns,
                }),
                h(FTable<Row>, {
                    rows: editableRows.value,
                    columns: editableColumns,
                }),
            ]),
        );

        cy.get(".table-ng").should("have.length", 2);

        cy.get(".table-ng")
            .eq(0)
            .find("tbody tr")
            .first()
            .then(($staticRow) => {
                cy.get(".table-ng")
                    .eq(1)
                    .find("tbody tr")
                    .first()
                    .then(($editableRow) => {
                        expect(
                            $staticRow[0].getBoundingClientRect().height,
                        ).to.be.closeTo(
                            $editableRow[0].getBoundingClientRect().height,
                            0.1,
                        );
                    });
            });
    });
});

describe("13 Cell interaction states", () => {
    interface Row {
        plain: string;
        text: string;
        button: string;
    }

    const columns = defineTableColumns<Row>([
        {
            type: "text",
            header: "Plain",
            key: "plain",
        },
        {
            type: "text",
            header: "Editable",
            editable: true,
            key: "text",
            label: () => "text",
        },
        {
            type: "button",
            header: "Button",
            key: "button",
            icon: "trashcan",
            screenreaderText: (row) => row.button,
        },
    ]);

    const rows = ref<Row[]>([
        { plain: "A1", text: "A2", button: "A3" },
        { plain: "B1", text: "B2", button: "B3" },
    ]);

    for (const mode of Object.values(forcedColorModes)) {
        it(`13.1 should render focus underline on editable cell, mode ${mode} (visual)`, () => {
            if (mode !== "none") {
                cy.prefersColorScheme(mode);
                cy.forcedColors("active");
            }

            cy.mount(() =>
                h(
                    FTable<Row>,
                    { rows: rows.value, columns },
                    {
                        caption() {
                            return "Verifierar understrykning för redigerbar cell";
                        },
                    },
                ),
            );

            table.cell({ row: 1, col: 2 }).click();
            table.cell({ row: 1, col: 2 }).find("input").should("be.focused");

            table.el().toMatchScreenshot();
        });
    }

    for (const mode of Object.values(forcedColorModes)) {
        it(`13.2 should render focus outline on column header, mode ${mode} (visual)`, () => {
            if (mode !== "none") {
                cy.prefersColorScheme(mode);
                cy.forcedColors("active");
            }
            const modeDescription =
                mode === "none" ? " (normal mode)" : ` (${mode} mode)`;
            cy.mount(() =>
                h(
                    FTable<Row>,
                    { rows: rows.value, columns },
                    {
                        caption() {
                            return `Verifierar fokusmarkering för kolumnrubrik ${modeDescription}`;
                        },
                    },
                ),
            );

            table.header(2).click();
            table.header(2).should("be.focused");

            table.el().toMatchScreenshot();
        });
    }

    for (const mode of Object.values(forcedColorModes)) {
        it(`13.3 should render focus outline on bulk selection header cell, ${mode} (visual)`, () => {
            interface Row {
                text: string;
            }

            const rows = ref<Row[]>([{ text: "A1" }, { text: "A2" }]);

            const columns = defineTableColumns<Row>([
                {
                    type: "text",
                    header: "A",
                    key: "text",
                },
            ]);

            const selectedRows: Row[] = [];

            if (mode !== "none") {
                cy.prefersColorScheme(mode);
                cy.forcedColors("active");
            }
            const modeDescription =
                mode === "none" ? " (normal mode)" : ` (${mode} mode)`;

            cy.mount(() =>
                h(
                    FTable<Row>,
                    {
                        rows: rows.value,
                        columns,
                        selectable: "multi",
                        selectedRows,
                    },
                    {
                        caption() {
                            return `Verifierar fokusmarkering för markeringskolumnens rubrik ${modeDescription}`;
                        },
                    },
                ),
            );

            table.selectHeaderInput().focus().should("be.focused");

            table.el().toMatchScreenshot();
        });
    }

    it("should not render hover background on editable cell while editing (visual)", () => {
        cy.mount(() =>
            h(
                FTable<Row>,
                { rows: rows.value, columns },
                {
                    caption() {
                        return "Verifierar att redigerbar cell inte visar hoverbakgrund i redigeringsläge";
                    },
                },
            ),
        );

        table.cell({ row: 1, col: 2 }).click();
        table.cell({ row: 1, col: 2 }).find("input").should("be.focused");

        table.cell({ row: 1, col: 2 }).realHover();

        table.el().toMatchScreenshot();
    });
});

describe("columns", () => {
    it("should not render column when toggling enabled to false", () => {
        const rows = ref([{ foo: "1", bar: "alpha" }]);
        const fooEnabled = ref(true);
        const columns = defineTableColumns<{ foo: string; bar: string }>([
            {
                type: "text",
                header: "foo",
                key: "foo",
                enabled: fooEnabled,
            },
            {
                type: "text",
                header: "bar",
                key: "bar",
            },
        ]);

        cy.mount(() =>
            h("div", [
                renderButton("Toggle first column enabled", {
                    onClick: () => (fooEnabled.value = !fooEnabled.value),
                }),
                h(FTable<{ foo: string; bar: string }>, {
                    rows: rows.value,
                    columns,
                }),
            ]),
        );

        table.header(1).should("contain.text", "foo");
        cy.get("button").click();
        table.header(1).should("contain.text", "bar");
        cy.get("button").click();
        table.header(1).should("contain.text", "foo");
    });

    it("should preserve input focus when another column's enabled is changed", () => {
        interface Row {
            text: string;
            land: string;
            bob: string;
        }

        const showLand = ref(true);
        const rows = ref<Row[]>([
            { text: "value", land: "Land namn", bob: "bob" },
        ]);
        const columns = defineTableColumns<Row>([
            {
                type: "text",
                header: "Text",
                key: "text",
                editable: true,
                label: () => "Text",
            },
            {
                type: "text",
                header: "Land",
                key: "land",
                editable: true,
                label: () => "Land",
                enabled: showLand,
            },
            {
                type: "text",
                header: "Bob",
                key: "bob",
                editable: true,
                label: () => "bob",
            },
        ]);

        cy.mount(() => h(FTable<typeof rows>, { rows: rows.value, columns }));

        showLand.value = true;
        table.header(2).should("contain.text", "Land");

        table.cell({ row: 1, col: 1 }).focus().should("have.focus");
        cy.focused().click();
        table.cell({ row: 1, col: 1 }).find("input").should("have.focus");

        table
            .cell({ row: 1, col: 1 })
            .find("input")
            .should("be.focused")
            .then(() => (showLand.value = false));

        table.header(2).should("not.contain.text", "Land");
        table.cell({ row: 1, col: 1 }).find("input").should("be.focused");
    });

    describe("Sorting icon forced colors", () => {
        for (const mode of Object.values(forcedColorModes)) {
            it(`should show active sort icon in forced colors mode ${mode} (visual)`, () => {
                if (mode !== "none") {
                    cy.prefersColorScheme(mode);
                    cy.forcedColors("active");
                }

                cy.mount(FTableSortFilterExample);

                cy.get("table thead th").eq(1).toMatchScreenshot();
            });
        }
    });
});

describe("with wrapping text cell values", () => {
    interface Row {
        static: string;
        editable: string;
    }

    const columns = defineTableColumns<Row>([
        {
            type: "text",
            header: "Static",
            editable: false,
            wrap: true,
            key: "static",
            label: () => "text",
        },
        {
            type: "text",
            header: "Editable",
            editable: true,
            wrap: true,
            key: "editable",
            label: () => "text",
        },
    ]);

    const rows = ref<Row[]>([
        {
            static: "A2",
            editable:
                "Attack feet behind the couch destroy couch flop over give attitude hide when guests come over hopped up on goofballs hunt anything that moves intently stare at the same spot bag stretch, claw drapes swat at dog lick butt intently sniff hand rub.",
        },
        {
            static: "Bag stretch intently stare at the same spot destroy couch hunt anything that moves hopped up on goofballs behind the couch, make muffins shake treat claw drapes.",
            editable: "Hej",
        },
    ]);

    it("should wrap overflowing text (visual)", () => {
        cy.mount(() =>
            h(
                FTable<Row>,
                { rows: rows.value, columns },
                {
                    caption() {
                        return "Verifierar att texten radbryter när den flödar över";
                    },
                },
            ),
        );

        table.el().toMatchScreenshot();
    });

    it("should wrap text next to a shrink column", () => {
        const row = {
            text: "This long text should wrap onto several lines in the narrow table.",
            value: "33",
        };
        const columns = defineTableColumns<typeof row>([
            {
                type: "text",
                header: "This long header text should wrap onto several lines in the narrow table.",
                key: "text",
                wrap: true,
                size: "shrink",
            },
            {
                type: "text",
                header: "A long shrink column header",
                key: "value",
                size: "shrink",
            },
        ]);

        cy.viewport(500, 400);
        cy.mount(() =>
            h(
                "div",
                { style: { width: "320px" } },
                h(FTable<typeof row>, {
                    rows: [row],
                    columns,
                }),
            ),
        );

        cy.get(".table-ng__cell--static__text--wrap").should(($element) => {
            const range = document.createRange();
            range.selectNodeContents($element[0]);
            expect(range.getClientRects().length).to.be.greaterThan(1);
        });
        table.el().toMatchScreenshot();
    });
});

describe("visible", () => {
    interface Row {
        static: string;
        editable: string;
        select: string;
        rowheader: string;
    }

    const defaultColumns = defineTableColumns<Row>([
        {
            type: "text",
            header: "Static text",
            key: "static",
            label: () => "text",
        },
        {
            type: "text",
            header: "Editable text",
            key: "editable",
            editable: true,
            label: () => "text",
        },
        {
            type: "button",
            header: "button",
            icon: "trashcan",
            screenreaderText: () => "button",
        },
        {
            type: "anchor",
            header: "anchor",
            href: "",
            text: () => "text",
        },
        {
            type: "checkbox",
            header: "checkbox",
            label: () => "checkbox",
        },
        {
            type: "rowheader",
            key: "rowheader",
            header: "row header",
            text: () => "rowheader",
        },
        {
            type: "menu",
            header: "Menu",
            screenreaderText: () => "text",
        },
        {
            type: "select",
            header: "Select",
            key: "select",
            options: ["op1", "op2"],
            label: () => "Select",
        },
        {
            type: "select",
            header: "Select non-editable",
            key: "select",
            options: ["op1", "op2"],
            editable: false,
            label: () => "Select non-editable",
        },
    ]);

    const rows = ref<Row[]>([
        {
            static: "A2",
            editable: "Attack",
            select: "op1",
            rowheader: "header",
        },
    ]);

    it("should show cell content when visible is undefined", () => {
        cy.mount(() =>
            h(FTable<Row>, {
                rows: rows.value,
                columns: defaultColumns,
            }),
        );

        for (let i = 1; i <= defaultColumns.length; i++) {
            table.cell({ row: 1, col: i }).should("not.be.empty");
        }
    });

    it("should not show cell content when visible is function that returns false", () => {
        const columns = defaultColumns.map((column) => ({
            ...column,
            visible: () => false,
        }));

        cy.mount(() => h(FTable<Row>, { rows: rows.value, columns }));

        for (let i = 1; i <= columns.length; i++) {
            table.cell({ row: 1, col: i }).should("be.empty");
        }
    });

    it("should show cell content when visible is function that returns true", () => {
        const columns = defaultColumns.map((column) => ({
            ...column,
            visible: () => true,
        }));

        cy.mount(() => h(FTable<Row>, { rows: rows.value, columns }));

        for (let i = 1; i <= columns.length; i++) {
            table.cell({ row: 1, col: i }).should("not.be.empty");
        }
    });
});
