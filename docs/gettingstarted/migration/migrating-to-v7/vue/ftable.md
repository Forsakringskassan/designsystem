---
title: "Version 7 migreringsguide: FTable"
short-title: "FTable"
name: migrating-to-v7-FTable
layout: article
---

## `text` har bytt namn till `screenreaderText`

Egenskapen `text` heter nu `screenreaderText` för tabellkolumner av typen `"button"` och `"menu"` i `FTable`.
Namnet förtydligar att strängen endast används som text för skärmläsare och inte visas i cellen.

Uppdatera samtliga kolumner med `type: "button"` eller `type: "menu"` i `defineTableColumns` genom att byta ut `text` mot `screenreaderText`:

```diff
 const columns = defineTableColumns<Row>([
     {
         type: "button",
         header: "Button",
         description: "Column 4",
         key: "button",
         icon: "trashcan",
-        text(row) {
+        screenreaderText(row) {
             return row.button;
         },
     }
 ]);
```

::: details 🤖 Prompt för AI Agenter

Sök efter `defineTableColumns` i applikationen.
Byt `text` till `screenreaderText` endast i kolumner av typen `button` eller `menu`.

Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.
:::

## Datamängder `useDatasetRef`

Det metadatabaserade datamängds-API:et var redan deprekerat och är nu borttaget.
Tabellen kan ta emot rader direkt från vanliga arrayer och Vue-refar, så du behöver inte längre `useDatasetRef()`.

Borttaget är typen `Dataset<T>`, typerna `DatasetArrayMetadata` och `DatasetElementMetadata` samt funktionerna `useDatasetRef()`, `datasetIterator()` och `getDatasetMetadata()`.

Använd vanliga arrayer eller Vue-refar i stället för `useDatasetRef()`:

```diff
-const rows = useDatasetRef<Row>(initialRows);
+const rows = ref<Row[]>(initialRows);
```

För nästlade tabellrader anger du egenskapen med `expandable-attribute`:

```diff
-const rows = useDatasetRef<Row>(initialRows, "children");
+const rows = ref<Row[]>(initialRows);
```

```diff
-<f-table :rows :columns></f-table>
+<f-table :rows :columns expandable-attribute="children"></f-table>
```

Den relaterade funktionen `removeDatasetRows()` är också borttagen.
Ersätt den med {@link removeTableRows `removeTableRows()`}.
Ange `expandableAttribute` när rader ska kunna tas bort från nästlade arrayer:

```diff
-removeDatasetRows(rows, row);
+removeTableRows(rows, row, "children");
```

::: details 🤖 Prompt för AI Agenter

Sök efter `Dataset<T>`, `DatasetArrayMetadata`, `DatasetElementMetadata`, `useDatasetRef()`, `datasetIterator()`, `getDatasetMetadata()` och `removeDatasetRows()` i applikationen.
Ersätt dem enligt följande:

- Använd en vanlig array eller `ref<T[]>(...)` beroende på om raderna behöver vara reaktiva.
  Ta bort metadata-beroenden och uppdatera importer och typer.
- För nästlade rader i `FTable` och `<f-table>`, ange `expandable-attribute`.
  Ersätt `removeDatasetRows()` med `removeTableRows()` och ange egenskapen för nästlade rader vid behov.
- Om metadata används för att visa radpositioner, beräkna dem från applikationens data och bevara presentationen.

Be användaren granska tabeller och radpositioner visuellt.
Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::
