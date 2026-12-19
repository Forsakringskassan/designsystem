---
title: Välja rader i tabell
short-title: Välja rader
layout: article
search:
    terms:
        - tabell
---

```import nomarkup
FTableBulkExampleMulti.vue
```

Användaren kan välja en eller flera rader i tabellen genom komponenterna radioknapp respektive kryssruta.

§§§ Användning

## Flerval

Om tabellen har kryssruta (flerval) ingår även funktionen för bulkoperation i tabellen.

### Bulkoperation

Bulkoperation innebär att användaren kan välja ett antal rader och utföra åtgärd/operation för alla valda rader samtidigt.

```import live-example
FTableBulkLiveExample.vue
```

### Ta bort rader vid bulkoperation

Om användaren kan ta bort rader eller innehåll i tabellen genom bulkoperation behöver du se till att användaren får bekräfta före borttagande.

## Enkelval

```import nomarkup
FTableBulkExampleSingle.vue
```

§§§ Kod

## Sätta upp flerval

Använd `selectable="multi"` för att låta användaren välja flera rader i tabellen.

Valda rader exponeras genom `v-model:selected-rows`.

```ts nocompile
const selectedRows = ref<Row[]>([]);
```

```html static
<f-table
    v-model:selected-rows="selectedRows"
    :columns
    :rows
    selectable="multi"
></f-table>
```

`selectedRows` innehåller de radobjekt som användaren har valt.

### Bulkoperation

Vid flerval kan du utföra bulkoperationer på de valda raderna.

Om användaren kan ta bort innehåll från tabellen bör du låta användaren bekräfta åtgärden innan den genomförs.

```ts
import { ref } from "vue";
import { removeTableRows, useModal } from "@fkui/vue";

interface Row {
    frukt: string;
}

const rows = ref<Row[]>([
    { frukt: "Apelsin" },
    { frukt: "Banan" },
    { frukt: "Päron" },
]);

/* --- cut above --- */

const selectedRows = ref<Row[]>([]);

const { confirmModal } = useModal();

async function removeSelected(): Promise<void> {
    if (selectedRows.value.length === 0) {
        return;
    }

    const selectedCount = selectedRows.value.length;
    const selectedFruitText =
        selectedCount === 1 ? "vald frukt" : "valda frukter";

    const confirmed = await confirmModal({
        heading: "Ta bort frukt(er)",
        content: `Är du säker att du vill ta bort ${selectedCount} ${selectedFruitText}?`,
        confirm: "Ja, ta bort",
        dismiss: "Nej, behåll",
    });

    if (confirmed) {
        removeTableRows(rows, selectedRows);
    }
}
```

```html static
<f-button size="medium" variant="secondary" @click="removeSelected">
    Ta bort valda
</f-button>

<f-table
    v-model:selected-rows="selectedRows"
    :columns
    :rows
    selectable="multi"
></f-table>
```

Innehåller texten antal?

Du kan använda `fkui/i18n-translate` när texten innehåller antal och skicka med antal som parameter, till exempel `count`.
Det gör det enklare att hantera forumuleringar för singular och plural i översatta texter.

{@link translate-text Läs mer om att anpassa och översätta text.}

{@link create-delete-rows Läs mer om att lägga till och ta bort rader.}

## Sätta upp enkelval

Använd `selectable="single"` för att låta användaren välja en rad i taget.

Vid enkelval innehåller `selectedRows` högst en rad.

```ts nocompile
const selectedRows = ref<Row[]>([]);
```

```html static
<f-table
    v-model:selected-rows="selectedRows"
    :columns
    :rows
    selectable="single"
></f-table>
```

## Textnycklar

Det är möjligt att anpassa skärmläsartexter vid flerval (bulkkryssruta, kryssruta) och enkelval (radioknapp).

:::api
translation:ITableHeaderSelectable
:::

:::api
translation:ITableSelectable
:::

## Relaterat

{@link FTable Kod för tabell}

§§§
