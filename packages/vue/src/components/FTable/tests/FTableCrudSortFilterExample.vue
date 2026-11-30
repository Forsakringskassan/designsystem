<script setup lang="ts">
import { ref, useTemplateRef } from "vue";
import {
    FButton,
    FCrudDataset,
    FSortFilterDataset,
    FTable,
    FTextField,
    defineTableColumns,
    removeTableRows,
} from "@fkui/vue";

interface Row {
    text: string;
}

const crud = useTemplateRef("crud");

const columns = defineTableColumns<Row>([
    {
        type: "text",
        header: "Text",
        key: "text",
        editable: true,
    },
    {
        type: "button",
        header: "Åtgärd",
        icon: "trashcan",
        size: "shrink",
        text(row) {
            return `Ta bort ${row.text}`;
        },
        onClick: (row) => {
            crud.value?.deleteItem(row);
        },
    },
]);

const rows = ref<Row[]>([
    { text: "Apelsin" },
    { text: "Banan" },
    { text: "Citron" },
    { text: "Druva" },
    { text: "Fikon" },
    { text: "Granatapple" },
]);

const sortableAttributes = { text: "Text" };
const selectedRows = ref<Row[]>([]);

function beforeCreate(): Row {
    return { text: "Äpple" };
}

function onRemoveSelectedRows(): void {
    removeTableRows(rows, selectedRows);
}

function onChangeDataset(): void {
    rows.value = [
        { text: "Annan apelsin" },
        { text: "Annan banan" },
        { text: "Annan citron" },
        { text: "Annan druva" },
        { text: "Annat fikon" },
        { text: "Annat granatapple" },
    ];
}
</script>

<template>
    <h2>Tabell i crud-dataset med editering, flerval, filtrering och sortering</h2>
    <p>
        I detta exempel visas hur tabellen fungerar tillsammans med <code>f-sort-filter-dataset</code> inuti
        <code>f-crud-dataset</code>. Rader läggs till och tas bort via <code>f-crud-dataset</code>.
    </p>

    <p data-test="selected-count">Valda rader: {{ selectedRows.length }}</p>

    <f-button size="medium" variant="secondary" @click="onRemoveSelectedRows"> Ta bort markerade rader </f-button>
    <f-button data-test="change-dataset" size="medium" variant="secondary" @click="onChangeDataset">
        Ändra dataset
    </f-button>
    <f-crud-dataset ref="crud" v-model="rows" :before-create>
        <template #add-button> Lägg till rad </template>
        <template #default>
            <f-sort-filter-dataset v-test="'filter'" :data="rows" :sortable-attributes show-sort show-filter>
                <template #default="{ sortFilterResult }">
                    <f-table
                        v-model:selected-rows="selectedRows"
                        :rows="sortFilterResult"
                        :columns
                        selectable="multi"
                    ></f-table>
                </template>
            </f-sort-filter-dataset>
        </template>

        <template #add="{ item }">
            <f-text-field v-model="item.text" v-validation.maxLength="{ maxLength: { length: 100 } }" type="text">
                Text
            </f-text-field>
        </template>

        <template #delete="{ item }"> Vill du verkligen ta bort "{{ item.text }}"? </template>
    </f-crud-dataset>
</template>
