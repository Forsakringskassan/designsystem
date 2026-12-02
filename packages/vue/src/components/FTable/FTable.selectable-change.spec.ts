import { type Ref, defineComponent, h, nextTick, ref } from "vue";
import { type VueWrapper, flushPromises, mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import FTable from "./FTable.vue";
import { defineTableColumns } from "./table-column";

interface Row {
    id: number;
}

type Selectable = "single" | "multi" | undefined;

interface MountedParent {
    wrapper: VueWrapper;
    /** Parent state bound with `v-model:selected-rows` */
    selectedRows: Ref<Row[]>;
    /** Changes the `selectable` prop and waits for the table to re-render */
    setSelectable: (value: Selectable) => Promise<void>;
}

const columns = defineTableColumns<Row>([
    {
        type: "text",
        header: "ID",
        key: "id",
    },
]);

/**
 * Mounts `FTable` in a parent which owns `selectable` and a reactive
 * `v-model:selected-rows`, so `selectable` can change while the table is
 * mounted. Resolves once the table has settled after mount.
 */
async function mountWithParent(
    initialSelectable: Selectable,
): Promise<MountedParent> {
    const selectable = ref<Selectable>(initialSelectable);
    const selectedRows = ref<Row[]>([]);
    const rows = ref<Row[]>([{ id: 1 }, { id: 2 }, { id: 3 }]);
    const Parent = defineComponent({
        setup() {
            return () =>
                h(FTable<Row>, {
                    rows: rows.value,
                    columns,
                    selectable: selectable.value,
                    selectedRows: selectedRows.value,
                    "onUpdate:selectedRows": (value: Row[]) => {
                        selectedRows.value = value;
                    },
                });
        },
    });
    const wrapper = mount(Parent, { attachTo: document.body });
    await flushPromises();

    async function setSelectable(value: Selectable): Promise<void> {
        selectable.value = value;
        await nextTick();
    }

    return { wrapper, selectedRows, setSelectable };
}

describe("changing `selectable` while mounted", () => {
    it("should select all rows with header checkbox after enabling multi select", async () => {
        expect.assertions(2);
        const { wrapper, selectedRows, setSelectable } =
            await mountWithParent(undefined);

        await setSelectable("multi");
        const headerCheckbox = wrapper.get<HTMLInputElement>(
            "thead input[type='checkbox']",
        );
        await headerCheckbox.trigger("change");

        expect(selectedRows.value).toHaveLength(3);
        expect(headerCheckbox.element.checked).toBeTruthy();
    });

    it("should select all rows when clicking header cell after enabling multi select", async () => {
        expect.assertions(2);
        const { wrapper, selectedRows, setSelectable } =
            await mountWithParent(undefined);

        await setSelectable("multi");
        await wrapper
            .get("thead th.table-ng__column--selectable")
            .trigger("click");

        expect(selectedRows.value).toHaveLength(3);
        expect(document.activeElement).toBe(
            wrapper.get("thead input[type='checkbox']").element,
        );
    });

    it("should select row with row checkbox after enabling multi select", async () => {
        expect.assertions(1);
        const { wrapper, selectedRows, setSelectable } =
            await mountWithParent(undefined);

        await setSelectable("multi");
        await wrapper.get("tbody input[type='checkbox']").trigger("change");

        expect(selectedRows.value).toEqual([{ id: 1 }]);
    });

    it("should select row when clicking selectable cell after enabling multi select", async () => {
        expect.assertions(2);
        const { wrapper, selectedRows, setSelectable } =
            await mountWithParent(undefined);

        await setSelectable("multi");
        await wrapper
            .get("tbody td.table-ng__cell--selectable")
            .trigger("click");

        expect(selectedRows.value).toEqual([{ id: 1 }]);
        expect(document.activeElement).toBe(
            wrapper.get("tbody input[type='checkbox']").element,
        );
    });

    it("should select one row at a time after changing from multi to single select", async () => {
        expect.assertions(1);
        const { wrapper, selectedRows, setSelectable } =
            await mountWithParent("multi");

        await setSelectable("single");
        const radios = wrapper.findAll("tbody input[type='radio']");
        await radios[0].trigger("change");
        await radios[1].trigger("change");

        expect(selectedRows.value).toEqual([{ id: 2 }]);
    });

    it("should select several rows after changing from single to multi select", async () => {
        expect.assertions(1);
        const { wrapper, selectedRows, setSelectable } =
            await mountWithParent("single");

        await setSelectable("multi");
        const checkboxes = wrapper.findAll("tbody input[type='checkbox']");
        await checkboxes[0].trigger("change");
        await checkboxes[1].trigger("change");

        expect(selectedRows.value).toEqual([{ id: 1 }, { id: 2 }]);
    });

    it("should focus header checkbox when clicking header cell after changing from single to multi select", async () => {
        expect.assertions(1);
        const { wrapper, setSelectable } = await mountWithParent("single");

        await setSelectable("multi");
        await wrapper
            .get("thead th.table-ng__column--selectable")
            .trigger("click");

        expect(document.activeElement).toBe(
            wrapper.get("thead input[type='checkbox']").element,
        );
    });

    it.each`
        from        | to
        ${"multi"}  | ${"single"}
        ${"single"} | ${"multi"}
        ${"multi"}  | ${undefined}
        ${"single"} | ${undefined}
    `(
        "should clear selected rows when changing from $from to $to",
        async ({ from, to }: { from: Selectable; to: Selectable }) => {
            expect.assertions(3);
            const { wrapper, selectedRows, setSelectable } =
                await mountWithParent(from);
            await wrapper.get("tbody input").trigger("change");
            expect(selectedRows.value).toHaveLength(1);

            await setSelectable(to);

            expect(selectedRows.value).toEqual([]);
            expect(
                wrapper.findAll("tbody tr[aria-selected='true']"),
            ).toHaveLength(0);
        },
    );

    it("should not update selected rows when changing selectable with nothing selected", async () => {
        expect.assertions(1);
        const { selectedRows, setSelectable } = await mountWithParent("multi");
        const selectedRowsBeforeChange = selectedRows.value;

        await setSelectable("single");

        expect(selectedRows.value).toBe(selectedRowsBeforeChange);
    });
});
