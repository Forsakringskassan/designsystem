---
title: Lägga till och ta bort rader i tabell
short-title: Lägga till och ta bort rader
layout: article
search:
    terms:
        - tabell
---

```import
FTableAddRemoveExample.vue
```

§§§ Användning

När användaren lägger till en rad ska den alltid läggas sist i tabellen.
Fokus ska vara kvar på Lägg till-knappen.

När användaren tar bort en rad ska fokus flyttas enligt prio:

1. cell i raden ovanför
2. cell i raden nedanför
3. till meddelande "Tabellen är tom" om att tabellen saknar rader.

Använd alltid en {@link FConfirmModal bekräftelsemodal} vid borttag av rader.

## Lägga till rader och paginering

När tabellen är paginerad och användaren kan lägga till rader bör tabellen ha sortering.
Annars kan inte användaren sortera om tabellen när nya rader tillkommit.

§§§ Kod

## Lägga till en rad

Använd [`Array.push()`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push) eller motsvarande för att lägga till en ny rad i din befintliga array med rader.

```ts nocompile
rows.value.push(newRow);
```

## Ta bort en rad

Använd metoden `withTabstopBehaviour` som tabellkomponenten exponerar för att fokus ska landa på prioriterad cell efter borttag.

Använd metoden `removeTableRows` för att smidigt ta bort en eller flera rader i din datamängd.
Metoden muterar din befintliga datamängd.

```ts
import { ref, useTemplateRef } from "vue";
import { assertRef } from "@fkui/logic";
import {
    type FTableApi,
    FButton,
    FTable,
    defineTableColumns,
    removeTableRows,
} from "@fkui/vue";

interface Row {
    namn: string;
}

const rows = ref<Row[]>([
    {
        namn: "Apelsin",
    },
]);

/* --- cut above --- */
const columns = defineTableColumns<Row>([
    {
        type: "text",
        header: "Frukt",
        key: "namn",
    },
    {
        type: "button",
        header: "Åtgärd",
        icon: "trashcan",
        screenreaderText() {
            return "Ta bort";
        },
        onClick: onRemoveRow,
    },
]);

const tableRef = useTemplateRef<FTableApi>("table");

function onRemoveRow(row: Row): void {
    assertRef(tableRef);

    tableRef.value.withTabstopBehaviour("row-removal", () => {
        removeTableRows(rows, row);
    });
}
```

```html static
<template>
    <f-table ref="table" :rows :columns> </f-table>
</template>
```

## Relaterat

{@link FTable Kod för tabell}

{@link create-delete-rows Lägga till och ta bort rader i tabell}

§§§
