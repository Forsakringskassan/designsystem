<script setup lang="ts">
import { ref } from "vue";
import {
    type FCrudDatasetCommitCreate,
    type FCrudDatasetCommitDelete,
    FButton,
    FCrudDataset,
    FInteractiveTable,
    FSortFilterDataset,
    FTableButton,
    FTableColumn,
    FTextField,
    removeTableRows,
} from "@fkui/vue";

interface Row {
    text: string;
}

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
    <h2>Interaktiv tabell i crud-dataset med editering, flerval, filtrering och sortering</h2>
    <p>
        I detta exempel visas hur <code>f-interactive-table</code> fungerar tillsammans med
        <code>f-sort-filter-dataset</code> inuti <code>f-crud-dataset</code>. Rader läggs till och tas bort via
        <code>f-crud-dataset</code>.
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
    <f-crud-dataset v-model="rows" :on-create :on-delete>
        <template #add-button> Lägg till rad </template>
        <template #default="{ deleteItem }">
            <f-sort-filter-dataset v-test="'filter'" :data="rows" :sortable-attributes show-sort show-filter>
                <template #default="{ sortFilterResult }">
                    <!-- [html-validate-disable-block deprecated -- legacy table example] -->
                    <f-interactive-table v-model="selectedRows" :rows="sortFilterResult" selectable="multi">
                        <template #caption> Frukter </template>
                        <template #selectable-description="{ row }"> Välj {{ row.text }} </template>
                        <template #default="{ row }">
                            <f-table-column name="text" title="Text" type="text">
                                <f-text-field
                                    v-model="row.text"
                                    v-validation.maxLength="{ maxLength: { length: 100 } }"
                                >
                                    <span class="sr-only">Text</span>
                                </f-text-field>
                            </f-table-column>
                            <f-table-column name="action" title="Åtgärd" type="action" shrink>
                                <f-table-button icon="trashcan" @click="deleteItem(row)">
                                    Ta bort {{ row.text }}
                                </f-table-button>
                            </f-table-column>
                        </template>
                    </f-interactive-table>
                </template>
            </f-sort-filter-dataset>
        </template>
    </f-crud-dataset>
</template>
