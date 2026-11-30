<script setup lang="ts">
import { ref, useTemplateRef } from "vue";
import {
    type FCrudDatasetCommitCreate,
    type FCrudDatasetCommitDelete,
    FButton,
    FCrudDataset,
    FSortFilterDataset,
    FTable,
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
        screenreaderText(row) {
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

function onCreate(commit: FCrudDatasetCommitCreate<Row>): void {
    commit({ text: "Äpple" });
}

function onDelete(_row: Row, commit: FCrudDatasetCommitDelete): void {
    commit();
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
    <ul>
        <li>När du väljer "Välj alla" markeras alla synliga rader.</li>
        <li>När du lägger till eller tar bort rader uppdateras bulkstatus.</li>
        <li>När du lägger till rader placeras de sist.</li>
        <li>
            Konsumenten ansvarar för att tömma valda rader efter en bulkoperation. Ett undantag är när rader tags bort,
            då försvinner de även från valda rader.
        </li>
        <li>
            När du filtrerar rensas tidigare val och filtrering, sortering körs om. Rader som inte längre matchar
            filtreras bort och nya rader hamnar enligt sortering.
        </li>
        <li>
            När du sorterar behålls valda rader och filtrering, filtrering körs om (om det fanns nya rader tillagda sist
            så sorteras de nu om).
        </li>
        <li>Vid redigering filtreras inte tabellen om, även om nya värdet ej matchar filter.</li>
        <li>Vid redigering sorteras inte tabellen om, sortingval sätts till ovald ("Välj").</li>
        <li>När man helt ersätter dataset, så nollställs filter och val nollställs.</li>
    </ul>

    <p data-test="selected-count">Valda rader: {{ selectedRows.length }}</p>

    <f-button size="medium" variant="secondary" @click="onRemoveSelectedRows"> Ta bort markerade rader </f-button>
    <f-button data-test="change-dataset" size="medium" variant="secondary" @click="onChangeDataset">
        Ändra dataset
    </f-button>
    <f-crud-dataset ref="crud" v-model="rows" :on-create :on-delete>
        <template #add-button> Lägg till rad </template>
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
    </f-crud-dataset>
</template>
