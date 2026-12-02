<script setup lang="ts">
import { computed, ref } from "vue";
import { FFieldset, FRadioField, FTable, defineTableColumns } from "@fkui/vue";

interface Row {
    id: string;
    text: string;
}

const columns = defineTableColumns<Row>([
    {
        type: "text",
        header: "Text",
        key: "text",
    },
]);

const rows = ref<Row[]>(
    Array.from({ length: 3 }, (_, index) => ({
        id: String(index + 1),
        text: `Row ${index + 1}`,
    })),
);

const selectionMode = ref<"none" | "single" | "multi">("none");
const selectable = computed(() => (selectionMode.value === "none" ? undefined : selectionMode.value));
const selectedRows = ref<Row[]>([]);
</script>

<template>
    <h2>Byta radval medan tabellen visas</h2>
    <p>När radval ändras töms valda rader.</p>

    <f-fieldset name="selection-mode">
        <template #label> Radval </template>
        <f-radio-field v-model="selectionMode" value="none"> Inget </f-radio-field>
        <f-radio-field v-model="selectionMode" value="single"> Enkelval </f-radio-field>
        <f-radio-field v-model="selectionMode" value="multi"> Flerval </f-radio-field>
    </f-fieldset>

    <p data-test="selected-count">Valda rader: {{ selectedRows.length }}</p>
    <f-table v-model:selected-rows="selectedRows" :rows :columns key-attribute="id" :selectable />
</template>
