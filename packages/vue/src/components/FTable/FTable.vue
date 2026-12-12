<script
    setup
    lang="ts"
    generic="
        T extends object,
        KeyAttribute extends keyof T = keyof T,
        ExpandableAttribute extends TableNestedKeyOf<T> = TableNestedKeyOf<T>
    "
>
import {
    type ComponentPublicInstance,
    type HTMLAttributes,
    type Ref,
    computed,
    onBeforeUnmount,
    onMounted,
    provide,
    ref,
    toValue,
    useSlots,
    useTemplateRef,
} from "vue";
import { assertRef, assertSet } from "@fkui/logic";
import { useSlotUtils } from "../../composables";
import { useTranslate } from "../../plugins";
import { type ItemIdentifier, setItemIdentifiers } from "../../utils";
import { useCrudDatasetPresenter } from "../FCrudDataset/crud-dataset-presenter";
import { FSortFilterDatasetInjected, useSortFilterDatasetEvents } from "../FSortFilterDataset";
import ITableExpandButton from "./ITableExpandButton.vue";
import ITableExpandable from "./ITableExpandable.vue";
import ITableHeader from "./ITableHeader.vue";
import ITableHeaderSelectable from "./ITableHeaderSelectable.vue";
import ITableSelectable from "./ITableSelectable.vue";
import { isFTableCellApi, tableCellApiSymbol } from "./f-table-api";
import { activateCell, maybeNavigateToCell, setDefaultCellTarget, stopEdit } from "./f-table.logic";
import { getBodyRowCount } from "./get-body-row-count";
import { getMetaRows } from "./get-meta-rows";
import { useSelectableRowSource } from "./selectable-row-source";
import { stopEditKey } from "./start-stop-edit";
import { type NormalizedTableColumn, type TableColumn, normalizeTableColumns } from "./table-column";
import { type TableNestedKeyOf } from "./table-nested-key-of";
import { usePopupError } from "./use-popup-error";
import { useSelectable } from "./use-selectable";
import { useTabstop } from "./use-tabstop";

const selectedRows = defineModel<T[]>("selectedRows", { default: () => [] });

const {
    columns: rawColumns,
    rows,
    keyAttribute = undefined,
    rowClass = undefined,
    striped,
    disableDividers,
    selectable = undefined,
    expandableAttribute = undefined,
} = defineProps<{
    columns: Array<TableColumn<T, KeyAttribute>>;
    rows: T[];
    keyAttribute?: KeyAttribute;
    /**
     * Optional callback for setting classes on table rows (`<tr>` element).
     */
    rowClass?: (row: T) => HTMLAttributes["class"];
    striped?: boolean;
    disableDividers?: boolean;
    /**
     * Enables row selection, either a single row (`"single"`) or multiple rows (`"multi"`).
     * Changing selection mode clears `selectedRows`.
     */
    selectable?: "single" | "multi";
    expandableAttribute?: ExpandableAttribute;
}>();

defineSlots<{
    /**
     * Slot for table caption
     */
    caption?(): void;
    /**
     * Slot for content when table is empty
     */
    empty?(): void;
    /**
     * Slot for table footer
     */
    footer?(): void;
    /**
     * Slot for rendering custom expandable content
     */
    expandable?(bindings: {
        /**
         * The expanded row (from the expandable attribute of the parent row)
         */
        row: ExpandedContent;
    }): void;
}>();

const sortFilterDatasetEvents = useSortFilterDatasetEvents();

type ExpandedContent = Required<T>[ExpandableAttribute] extends unknown[]
    ? Required<T>[ExpandableAttribute][number]
    : never;

const $t = useTranslate();
const { hasSlot } = useSlotUtils();
const tableRef = useTemplateRef("table");
const expandedKeys: Ref<Set<ItemIdentifier>> = ref(new Set());
const expandableAttributeName = computed(() => expandableAttribute);

const keyedRows = computed(() => setItemIdentifiers(rows, keyAttribute, expandableAttributeName.value));
const { rows: selectableSourceRows, isProvided: isSelectableSourceProvided } = useSelectableRowSource();
const selectableRows = computed(() => {
    if (!isSelectableSourceProvided.value) {
        return keyedRows.value;
    }

    return setItemIdentifiers(selectableSourceRows.value as T[], keyAttribute, expandableAttributeName.value);
});

const metaRows = computed(() => getMetaRows(keyedRows.value, expandedKeys.value, expandableAttributeName.value));
const isTreegrid = computed(() => Boolean(expandableAttributeName.value));
const role = computed(() => (isTreegrid.value ? "treegrid" : "grid"));

const hasCaption = computed(() => {
    return hasSlot("caption", {}, { stripClasses: [] });
});

const isEmpty = computed((): boolean => {
    return metaRows.value.length === 0;
});

const ariaRowcount = computed((): number | undefined => {
    if (!isTreegrid.value) {
        return undefined;
    }

    const footerRow = hasFooter.value ? 1 : 0;

    if (!hasColumns.value) {
        return footerRow;
    }

    const headerRow = 1;
    const bodyRows = getBodyRowCount(keyedRows.value, expandableAttributeName.value);
    return bodyRows + headerRow + footerRow;
});

// Total number of rendered columns, including expand and select columns.
const fullColspan = computed((): number => {
    if (!hasColumns.value) {
        return 0;
    }

    let count = columns.value.length;

    if (isTreegrid.value) {
        count += 1;
    }

    if (selectable) {
        count += 1;
    }

    return count;
});

// Number of columns for expanded rows, excluding the expand button column.
const expandedColspan = computed((): number => {
    return fullColspan.value - 1;
});

const hasFooter = computed((): boolean => {
    return hasSlot("footer");
});

const normalizedColumns = computed(() => normalizeTableColumns(rawColumns));
const columns = computed(() => normalizedColumns.value.filter((col) => toValue(col.enabled)));
const hasColumns = computed(() => columns.value.length > 0);

const tableClasses = computed(() => {
    return [
        "table-ng",
        {
            "table-ng--striped": striped,
            "table-ng--divided": !disableDividers,
        },
    ];
});

const slots = useSlots();
const hasExpandableSlot = computed(() => {
    return Boolean(slots.expandable);
});

/* eslint-disable-next-line @typescript-eslint/require-await -- technical debt */
async function stopEditHandler(
    element: HTMLElement,
    reason: "enter" | "escape" | "tab" | "shift-tab" | "blur",
): Promise<void> {
    stopEdit(element, reason);
}

provide(stopEditKey, stopEditHandler);

function getRowClass(row: T): HTMLAttributes["class"] {
    return typeof rowClass === "function" ? rowClass(row) : undefined;
}

function onToggleExpanded(key: ItemIdentifier): void {
    if (expandedKeys.value.has(key)) {
        expandedKeys.value.delete(key);
    } else {
        expandedKeys.value.add(key);
    }
}

function onKeydown(e: KeyboardEvent): void {
    maybeNavigateToCell(e);

    if (e.defaultPrevented || (e.key !== "Enter" && e.key !== " ")) {
        return;
    }

    if (!(e.target instanceof Element)) {
        return;
    }

    const cell = e.target.closest<HTMLElement>("td, th");

    if (!cell) {
        return;
    }

    const targetEl = activateCell(cell, { focus: true });

    if (e.key === " " && e.target === cell) {
        e.preventDefault();
    }

    // If keyboard focus is on the cell rather than the actual target,
    // forward activation to the target just like the click handler does
    if (targetEl.contains(e.target)) {
        return;
    }

    e.preventDefault();
    targetEl.click();
}

function onClick(e: MouseEvent): void {
    const cell = (e.target as HTMLElement).closest<HTMLElement>("td, th");
    if (!cell) {
        return;
    }

    const targetEl = activateCell(cell, { focus: true });

    // If you haven't clicked on target, click on it.
    if (e.target instanceof Node && !targetEl.contains(e.target)) {
        targetEl.click();
    }
}

function onTableFocusin(e: FocusEvent): void {
    assertRef(tableRef);

    const target = e.target;

    if (!(target instanceof HTMLElement)) {
        return;
    }

    for (const it of tableRef.value.querySelectorAll<HTMLElement>(`[tabindex="0"]`)) {
        if (it !== target) {
            it.setAttribute("tabindex", "-1");
        }
    }

    // Native select needs to become the active tabstop
    // when reached through table navigation.
    if (target instanceof HTMLSelectElement) {
        target.tabIndex = 0;
    }
}

function isInExpandable(el: HTMLElement): boolean {
    if (!el.parentElement) {
        return false;
    }
    return Boolean(el.parentElement.closest(".table-ng__custom-expandable"));
}

function onTableFocusout(e: FocusEvent): void {
    const { target, relatedTarget } = e;
    const validFocus = target instanceof HTMLElement && relatedTarget instanceof HTMLElement;
    if (!validFocus) {
        return;
    }
    if (isInExpandable(target)) {
        return;
    }

    if (!tableRef.value) {
        return;
    }

    const outsideTable = !tableRef.value.contains(relatedTarget);

    if (outsideTable) {
        const cell = target.closest<HTMLElement>("td, th");

        if (cell) {
            activateCell(cell, { focus: false });
        }
    } else {
        target.tabIndex = -1;
    }
}

const { sort, registerCallbackOnSort, registerCallbackOnMount } = FSortFilterDatasetInjected();
const sortableColumns = ref<PropertyKey[]>([]);
const sortedColumn = ref<PropertyKey>("");
const sortedAscending = ref(false);

function callbackSortableColumns(columnNames: PropertyKey[]): void {
    sortableColumns.value = columnNames;
}

function callbackOnSort(columnName: PropertyKey, ascending: boolean): void {
    sortedColumn.value = columnName;
    sortedAscending.value = ascending;
}

function isSortEnabled(column: NormalizedTableColumn<T, KeyAttribute>): boolean {
    if (!column.sortable) {
        return false;
    }

    /* eslint-disable-next-line @typescript-eslint/prefer-includes -- technical debt */
    return sortableColumns.value.indexOf(String(column.sortable)) > -1;
}

function getSortOrder(column: NormalizedTableColumn<T, KeyAttribute>): "unsorted" | "ascending" | "descending" {
    if (sortedColumn.value !== column.sortable) {
        return "unsorted";
    }
    return sortedAscending.value ? "ascending" : "descending";
}

function onToggleSortOrder(sortable: string): void {
    if (sortable === sortedColumn.value) {
        if (sortedAscending.value) {
            sort(sortable, false);
        } else {
            sort("", true);
        }
    } else {
        sort(sortable, true);
    }
}

function bindCellApiRef(ref: Element | ComponentPublicInstance | null): void {
    if (!isFTableCellApi(ref)) {
        return;
    }

    const apiEl = toValue(ref.tabstopEl);
    if (!apiEl) {
        return;
    }

    const cell = apiEl.closest<HTMLElement>("td, th");
    assertSet(cell);
    cell[tableCellApiSymbol] = ref;
}

function isAriaSelected(level: number = 1, row: T): boolean {
    return level < 2 && selectableRowState(row);
}

const { onPopupError, onClosePopupError, activeErrorAnchor } = usePopupError();

const { selectableHeaderState, toggleSelectableHeader, selectableRowState, toggleSelectableRow } = useSelectable({
    selectable: () => selectable,
    selectedRows,
    rows: selectableRows,
});

const tableApi = useTabstop(tableRef, metaRows);
defineExpose(tableApi);

useCrudDatasetPresenter<T>({
    nestedKey: expandableAttributeName,
    handleDelete(_row, commit) {
        void tableApi.withTabstopBehaviour("row-removal", commit);
    },
});

onMounted(() => {
    assertRef(tableRef);

    registerCallbackOnMount(callbackSortableColumns);
    registerCallbackOnSort(callbackOnSort);
    sortFilterDatasetEvents.onFilter(() => (selectedRows.value = []));
    /* eslint-disable-next-line @typescript-eslint/no-floating-promises -- technical debt */
    setDefaultCellTarget(tableRef.value);
});

onBeforeUnmount(() => {
    selectedRows.value = [];
});
</script>

<template>
    <table
        ref="table"
        :role
        :class="tableClasses"
        :aria-rowcount
        @focusin="onTableFocusin"
        @focusout="onTableFocusout"
        @click="onClick"
        @keydown="onKeydown"
    >
        <caption v-if="hasCaption" data-test="caption">
            <slot name="caption"></slot>
        </caption>
        <thead v-if="hasColumns">
            <tr class="table-ng__row" :aria-rowindex="isTreegrid ? 1 : undefined">
                <th
                    v-if="isTreegrid"
                    scope="col"
                    tabindex="-1"
                    class="table-ng__column table-ng__column--expandable"
                ></th>
                <i-table-header-selectable
                    v-if="selectable"
                    :ref="bindCellApiRef"
                    :state="selectableHeaderState()"
                    :selectable
                    @toggle="toggleSelectableHeader"
                />

                <i-table-header
                    v-for="column in columns"
                    :key="column.id"
                    :column
                    :sort-enabled="isSortEnabled(column)"
                    :sort-order="getSortOrder(column)"
                    scope="col"
                    @toggle-sort-order="onToggleSortOrder"
                ></i-table-header>
            </tr>
        </thead>

        <tbody v-if="hasColumns">
            <template v-if="isEmpty">
                <tr class="table-ng__row--empty">
                    <td :colspan="fullColspan" class="table-ng__cell" @keydown.space.prevent>
                        <slot name="empty"> {{ $t("fkui.ftable.empty.text", "Tabellen är tom") }} </slot>
                    </td>
                </tr>
            </template>
            <tr
                v-for="{ key, row, level, setsize, posinset, rowindex, isExpandable, isExpanded } in metaRows"
                v-else
                :key
                class="table-ng__row"
                :class="getRowClass(row)"
                :aria-rowindex="isTreegrid ? rowindex + 1 : undefined"
                :aria-level="level"
                :aria-setsize="setsize"
                :aria-posinset="posinset"
                :aria-selected="isAriaSelected(level, row)"
            >
                <i-table-expand-button
                    v-if="isTreegrid"
                    :ref="bindCellApiRef"
                    :is-expandable
                    :is-expanded
                    :row-key="key"
                    @toggle="onToggleExpanded"
                ></i-table-expand-button>

                <i-table-expandable v-if="level! > 1 && hasExpandableSlot" :colspan="expandedColspan">
                    <!-- @todo "typeof row" is a lie, row is not T but T | T[ExpandableAttribute] -->
                    <slot name="expandable" v-bind="{ row: row as ExpandedContent }" />
                </i-table-expandable>

                <template v-else>
                    <i-table-selectable
                        v-if="selectable"
                        :ref="bindCellApiRef"
                        :level
                        :selectable
                        :state="selectableRowState(row)"
                        :row
                        @toggle="toggleSelectableRow"
                    />

                    <template v-for="column in columns" :key="column.id">
                        <component
                            :is="column.component"
                            v-if="'component' in column"
                            :ref="bindCellApiRef"
                            :row
                            :column
                            :active-error-anchor
                            @close-error="onClosePopupError"
                            @on-error="onPopupError"
                        ></component>
                        <component :is="column.render(row)" v-else-if="'render' in column" :row></component>
                    </template>
                </template>
            </tr>
        </tbody>
        <tfoot v-if="hasFooter">
            <tr class="table-ng__row" :aria-rowindex="ariaRowcount">
                <td :colspan="fullColspan" class="table-ng__cell--custom" @keydown.space.prevent>
                    <slot name="footer"></slot>
                </td>
            </tr>
        </tfoot>
    </table>
</template>
