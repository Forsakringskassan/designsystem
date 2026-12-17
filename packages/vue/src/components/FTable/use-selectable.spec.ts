import { ref, toValue } from "vue";
import { flushPromises } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { setItemIdentifiers } from "../../utils";
import { useSelectable } from "./use-selectable";

interface Row {
    id: number;
    value?: string;
}

describe("selectableRowState(row)", () => {
    it("should return `true` when selected row", () => {
        expect.assertions(1);
        const rows = ref<Row[]>([{ id: 1 }, { id: 2 }]);
        setItemIdentifiers(rows.value);
        const selectedRows = ref([rows.value[1]]);

        const { selectableRowState } = useSelectable({
            selectable: "multi",
            selectedRows,
            rows,
        });

        expect(selectableRowState(rows.value[1])).toBeTruthy();
    });

    it("should return `false` when not selected row", () => {
        expect.assertions(1);
        const rows: Row[] = [{ id: 1 }, { id: 2 }];
        setItemIdentifiers(rows);
        const selectedRows = ref([rows[0]]);

        const { selectableRowState } = useSelectable({
            selectable: "multi",
            selectedRows,
            rows,
        });

        expect(selectableRowState(rows[1])).toBeFalsy();
    });
});

describe("12.1 single select", () => {
    describe("toggleSelectableRow(row", () => {
        it("should select row when nothing selected", () => {
            expect.assertions(4);
            const rows: Row[] = [{ id: 1 }, { id: 2 }];
            setItemIdentifiers(rows);
            const selectedRows = ref([]);

            const { toggleSelectableRow, selectableRowState } = useSelectable({
                selectable: "single",
                selectedRows,
                rows,
            });

            expect(selectableRowState(rows[0])).toBeFalsy();
            expect(selectableRowState(rows[1])).toBeFalsy();
            toggleSelectableRow(rows[0]);
            expect(selectableRowState(rows[0])).toBeTruthy();
            expect(selectableRowState(rows[1])).toBeFalsy();
        });

        it("should select row and unselect previous selected row", () => {
            expect.assertions(4);
            const rows = ref<Row[]>([{ id: 1 }, { id: 2 }]);
            setItemIdentifiers(rows.value);
            const selectedRows = ref([rows.value[0]]);

            const { toggleSelectableRow, selectableRowState } = useSelectable({
                selectable: "single",
                selectedRows,
                rows,
            });

            expect(selectableRowState(rows.value[0])).toBeTruthy();
            expect(selectableRowState(rows.value[1])).toBeFalsy();
            toggleSelectableRow(rows.value[1]);
            expect(selectableRowState(rows.value[0])).toBeFalsy();
            expect(selectableRowState(rows.value[1])).toBeTruthy();
        });
    });
});

describe("12.1 multi select", () => {
    describe("selectableHeaderState", () => {
        it("should return `false` when no rows selected", () => {
            expect.assertions(1);
            const { selectableHeaderState } = useSelectable({
                selectable: "multi",
                selectedRows: ref([]),
                rows: [],
            });

            expect(selectableHeaderState()).toBeFalsy();
        });

        it("should return `indeterminate` when some rows selected", () => {
            expect.assertions(1);
            const rows = ref<Row[]>([{ id: 1 }, { id: 2 }]);
            setItemIdentifiers(rows.value);
            const selectedRows = ref([rows.value[1]]);

            const { selectableHeaderState } = useSelectable({
                selectable: "multi",
                selectedRows,
                rows,
            });

            expect(selectableHeaderState()).toBe("indeterminate");
        });

        it("should return `true` when all rows selected", () => {
            expect.assertions(1);
            const rows = ref<Row[]>([{ id: 1 }, { id: 2 }]);
            setItemIdentifiers(rows.value);
            const selectedRows = ref([...rows.value]);

            const { selectableHeaderState } = useSelectable({
                selectable: "multi",
                selectedRows,
                rows,
            });

            expect(selectableHeaderState()).toBeTruthy();
        });
    });

    describe("toggleSelectableHeader()", () => {
        it("should trigger checked state and select all rows when unchecked state", async () => {
            expect.assertions(3);
            const rows: Row[] = [{ id: 1 }, { id: 2 }];
            setItemIdentifiers(rows);
            const selectedRows = ref([]);

            const { selectableHeaderState, toggleSelectableHeader } =
                useSelectable({
                    selectable: "multi",
                    selectedRows,
                    rows,
                });

            expect(selectableHeaderState()).toBeFalsy();
            toggleSelectableHeader();
            await flushPromises();
            expect(selectableHeaderState()).toBeTruthy();
            expect(selectedRows.value).toHaveLength(2);
        });

        it("should trigger checked state and select all rows when indeterminate state", () => {
            expect.assertions(3);
            const rows = ref<Row[]>([{ id: 1 }, { id: 2 }]);
            setItemIdentifiers(rows.value);
            const selectedRows = ref([rows.value[1]]);

            const { selectableHeaderState, toggleSelectableHeader } =
                useSelectable({
                    selectable: "multi",
                    selectedRows,
                    rows,
                });

            expect(selectableHeaderState()).toBe("indeterminate");
            toggleSelectableHeader();
            expect(selectableHeaderState()).toBeTruthy();
            expect(selectedRows.value).toHaveLength(2);
        });

        it("should trigger unchecked state and unselect all rows when checked state", async () => {
            expect.assertions(3);
            const rows = ref<Row[]>([{ id: 1 }, { id: 2 }]);
            setItemIdentifiers(rows.value);
            const selectedRows = ref([...rows.value]);

            const { selectableHeaderState, toggleSelectableHeader } =
                useSelectable({
                    selectable: "multi",
                    selectedRows,
                    rows,
                });

            expect(selectableHeaderState()).toBeTruthy();
            toggleSelectableHeader();
            await flushPromises();
            expect(selectableHeaderState()).toBeFalsy();
            expect(selectedRows.value).toHaveLength(0);
        });
    });

    describe("toggleSelectableRow(row)", () => {
        it("should get header state `indeterminate` and row state `checked` when nothing selected", async () => {
            expect.assertions(2);
            const rows: Row[] = [{ id: 1 }, { id: 2 }];
            setItemIdentifiers(rows);
            const selectedRows = ref([]);

            const {
                selectableHeaderState,
                toggleSelectableRow,
                selectableRowState,
            } = useSelectable({
                selectable: "multi",
                selectedRows,
                rows,
            });

            toggleSelectableRow(rows[1]);
            await flushPromises();
            expect(selectableHeaderState()).toBe("indeterminate");
            expect(selectableRowState(rows[1])).toBeTruthy();
        });

        it("should get header state checked and all rows checked when selecting row by row", async () => {
            expect.assertions(3);
            const rows: Row[] = [{ id: 1 }, { id: 2 }];
            setItemIdentifiers(rows);
            const selectedRows = ref([]);

            const {
                selectableHeaderState,
                toggleSelectableRow,
                selectableRowState,
            } = useSelectable({
                selectable: "multi",
                selectedRows,
                rows,
            });

            toggleSelectableRow(rows[0]);
            toggleSelectableRow(rows[1]);
            await flushPromises();
            expect(selectableHeaderState()).toBeTruthy();
            expect(selectableRowState(rows[0])).toBeTruthy();
            expect(selectableRowState(rows[1])).toBeTruthy();
        });

        it("should get header state `indeterminate` and row unchecked when all selected", async () => {
            expect.assertions(4);
            const rows = ref<Row[]>([{ id: 1 }, { id: 2 }]);
            setItemIdentifiers(rows.value);
            const selectedRows = ref([...rows.value]);

            const {
                selectableHeaderState,
                toggleSelectableRow,
                selectableRowState,
            } = useSelectable({
                selectable: "multi",
                selectedRows,
                rows,
            });

            expect(selectableHeaderState()).toBeTruthy();
            toggleSelectableRow(rows.value[1]);
            await flushPromises();
            expect(selectableHeaderState()).toBe("indeterminate");
            expect(selectableRowState(rows.value[0])).toBeTruthy();
            expect(selectableRowState(rows.value[1])).toBeFalsy();
        });
    });
});

describe("7.7 Dataset change updates selection", () => {
    it("should update bulk checkbox state when all rows are selected and a new row is added", async () => {
        expect.assertions(3);
        const rows = ref<Row[]>([{ id: 1 }, { id: 2 }]);
        setItemIdentifiers(rows.value);
        const selectedRows = ref([...rows.value]);

        const { selectableHeaderState } = useSelectable({
            selectable: "multi",
            selectedRows,
            rows,
        });

        expect(selectableHeaderState()).toBeTruthy();
        rows.value.push({ id: 3 });
        setItemIdentifiers(rows.value);
        await flushPromises();

        expect(selectedRows.value).toMatchObject([{ id: 1 }, { id: 2 }]);
        expect(selectableHeaderState()).toBe("indeterminate");
    });

    it("should update selected rows when an included row is removed", async () => {
        expect.assertions(1);
        const rows = ref<Row[]>([{ id: 1 }, { id: 2 }]);
        setItemIdentifiers(rows.value);
        const selectedRows = ref([...rows.value]);

        useSelectable({
            selectable: "multi",
            selectedRows,
            rows,
        });

        rows.value.shift();
        await flushPromises();
        expect(selectedRows.value).toMatchObject([{ id: 2 }]);
    });

    it("should clear all selected rows and bulk checkbox when rows are replaced", async () => {
        expect.assertions(3);
        const rows = ref<Row[]>([{ id: 1 }, { id: 2 }]);
        setItemIdentifiers(rows.value);
        const selectedRows = ref([...rows.value]);

        const { selectableHeaderState } = useSelectable({
            selectable: "multi",
            selectedRows,
            rows,
        });

        expect(selectableHeaderState()).toBeTruthy();
        rows.value = [{ id: 3 }, { id: 4 }];
        setItemIdentifiers(rows.value);
        await flushPromises();

        expect(selectedRows.value).toEqual([]);
        expect(selectableHeaderState()).toBeFalsy();
    });

    it("should not clear selected rows when row details are updated", async () => {
        expect.assertions(4);
        const rows = ref<Row[]>([
            { id: 1, value: "foo" },
            { id: 2, value: "baz" },
        ]);
        setItemIdentifiers(rows.value);
        const selectedRows = ref([toValue(rows)[0]]);
        const { selectableRowState, selectableHeaderState } = useSelectable({
            selectable: "multi",
            selectedRows,
            rows,
        });

        expect(selectableHeaderState()).toBe("indeterminate");
        expect(selectableRowState(toValue(rows)[0])).toBeTruthy();

        rows.value[0].value = "baz";
        await flushPromises();

        expect(selectableHeaderState()).toBe("indeterminate");
        expect(selectableRowState(toValue(rows)[0])).toBeTruthy();
    });

    it("should not clear selected rows when rows are sorted", async () => {
        expect.assertions(6);
        const rows = ref<Row[]>([
            { id: 1, value: "foo" },
            { id: 2, value: "baz" },
        ]);
        setItemIdentifiers(rows.value);
        const selectedRows = ref([toValue(rows)[0]]);

        const { selectableRowState, selectableHeaderState } = useSelectable({
            selectable: "multi",
            selectedRows,
            rows,
        });

        expect(selectableHeaderState()).toBe("indeterminate");
        expect(selectableRowState(toValue(rows)[0])).toBeTruthy();
        expect(selectableRowState(toValue(rows)[1])).toBeFalsy();

        const newRows = [...rows.value].toReversed();
        setItemIdentifiers(newRows);
        rows.value = newRows;
        await flushPromises();

        expect(selectableHeaderState()).toBe("indeterminate");
        expect(selectableRowState(toValue(rows)[0])).toBeFalsy();
        expect(selectableRowState(toValue(rows)[1])).toBeTruthy();
    });
});

describe("selectable changed", () => {
    it("should use the correct selection mode", async () => {
        expect.assertions(2);
        const rows: Row[] = [{ id: 1 }, { id: 2 }];
        setItemIdentifiers(rows);
        const selectable = ref<"single" | "multi" | undefined>("multi");
        const selectedRows = ref<Row[]>([]);

        const { toggleSelectableRow } = useSelectable({
            selectable,
            selectedRows,
            rows,
        });

        selectable.value = "single";
        await flushPromises();
        toggleSelectableRow(rows[0]);
        toggleSelectableRow(rows[1]);
        expect(selectedRows.value).toEqual([rows[1]]);

        selectable.value = "multi";
        await flushPromises();
        toggleSelectableRow(rows[0]);
        toggleSelectableRow(rows[1]);
        expect(selectedRows.value).toEqual([rows[0], rows[1]]);
    });

    it("should clear selected rows when selectable mode changes", async () => {
        expect.assertions(4);
        const rows = ref<Row[]>([{ id: 1 }, { id: 2 }]);
        setItemIdentifiers(rows.value);
        const selectable = ref<"single" | "multi" | undefined>("multi");
        const selectedRows = ref<Row[]>([...rows.value]);

        const { toggleSelectableRow } = useSelectable({
            selectable,
            selectedRows,
            rows,
        });
        await flushPromises();
        expect(selectedRows.value).toHaveLength(2);

        selectable.value = "single";
        await flushPromises();
        expect(selectedRows.value).toEqual([]);

        toggleSelectableRow(toValue(rows)[1]);
        expect(selectedRows.value).toEqual([toValue(rows)[1]]);

        selectable.value = "multi";
        await flushPromises();
        expect(selectedRows.value).toEqual([]);
    });

    it("should update selectableHeaderState", async () => {
        expect.assertions(4);
        const rows = ref<Row[]>([{ id: 1 }, { id: 2 }]);
        setItemIdentifiers(rows.value);
        const selectable = ref<"single" | "multi" | undefined>(undefined);
        const selectedRows = ref<Row[]>([...rows.value]);

        const { selectableHeaderState } = useSelectable({
            selectable,
            selectedRows,
            rows,
        });
        await flushPromises();
        expect(selectableHeaderState()).toBeFalsy();

        selectable.value = "multi";
        await flushPromises();
        expect(selectableHeaderState()).toBeFalsy();

        selectedRows.value = [...rows.value];
        await flushPromises();
        expect(selectableHeaderState()).toBeTruthy();

        selectable.value = "single";
        await flushPromises();
        expect(selectableHeaderState()).toBeFalsy();
    });

    it("should select all rows with header toggle after enabling multi select", async () => {
        expect.assertions(1);
        const rows: Row[] = [{ id: 1 }, { id: 2 }];
        setItemIdentifiers(rows);
        const selectable = ref<"single" | "multi" | undefined>(undefined);
        const selectedRows = ref<Row[]>([]);

        const { toggleSelectableHeader } = useSelectable({
            selectable,
            selectedRows,
            rows,
        });

        selectable.value = "multi";
        await flushPromises();
        toggleSelectableHeader();
        await flushPromises();
        expect(selectedRows.value).toHaveLength(2);
    });
});
