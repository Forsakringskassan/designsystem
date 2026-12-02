import {
    type MaybeRefOrGetter,
    type Ref,
    ref,
    toValue,
    watch,
    watchEffect,
} from "vue";
import { assertRef } from "@fkui/logic";
import { type ItemIdentifier, findItemIdentifier } from "../../utils";

function rowKey(row: unknown): ItemIdentifier {
    return findItemIdentifier(row) ?? "";
}

/** @internal */
export function useSelectable<T>(options: {
    /**
     * Read on every use, so the selection mode can change while the table is
     * mounted.
     */
    selectable: MaybeRefOrGetter<"single" | "multi" | undefined>;
    selectedRows: Ref<T[]>;
    rows: MaybeRefOrGetter<T[]>;
}): {
    selectableHeaderState: () => boolean | "indeterminate";
    toggleSelectableHeader: () => void;
    selectableRowState: (row: T) => boolean;
    toggleSelectableRow: (row: T) => void;
} {
    const { selectable, selectedRows, rows } = options;

    const headerState = ref<boolean | "indeterminate">(false);

    function selectableHeaderState(): boolean | "indeterminate" {
        return headerState.value;
    }

    // `selectedRows` update resolves new `headerState`
    watchEffect(() => {
        switch (selectedRows.value.length) {
            case 0:
                headerState.value = false;
                break;
            case toValue(rows).length:
                headerState.value = true;
                break;
            default:
                headerState.value = "indeterminate";
                break;
        }
    });

    function toggleSelectableHeader(): void {
        if (toValue(selectable) !== "multi") {
            return;
        }

        // if empty table, just toggle visual state (don't resolve from `selectedRows`)
        if (toValue(rows).length === 0) {
            headerState.value = headerState.value !== true;
            return;
        }

        if (headerState.value !== true) {
            selectedRows.value = [...toValue(rows)];
        } else {
            selectedRows.value = [];
        }
    }

    function toggleSelectableRow(row: T): void {
        assertRef(selectedRows);

        const selectionMode = toValue(selectable);

        if (!selectionMode) {
            return;
        }

        if (selectionMode === "single") {
            selectedRows.value = [row];
            return;
        }

        const index = selectedRows.value.indexOf(row);

        if (index === -1) {
            selectedRows.value.push(row);
        } else {
            selectedRows.value.splice(index, 1);
        }
    }

    function selectableRowState(row: T): boolean {
        if (!toValue(selectable)) {
            return false;
        }

        const key = rowKey(row);
        return selectedRows.value.some(
            (selectedRow) => rowKey(selectedRow) === key,
        );
    }

    // Changing the selection mode, including turning selection on or off,
    // starts over with nothing selected.
    watch(
        () => toValue(selectable),
        () => {
            headerState.value = false;

            if (selectedRows.value.length === 0) {
                return;
            }

            selectedRows.value = [];
        },
    );

    watch(
        () => toValue(rows),
        (newValue) => {
            if (!toValue(selectable)) {
                return;
            }

            selectedRows.value = selectedRows.value.filter((it) =>
                newValue.includes(it),
            );
        },
        { deep: 1, immediate: true },
    );

    return {
        toggleSelectableHeader,
        toggleSelectableRow,
        selectableHeaderState,
        selectableRowState,
    };
}
