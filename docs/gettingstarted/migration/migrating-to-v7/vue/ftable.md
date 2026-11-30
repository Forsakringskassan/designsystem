---
title: "Version 7 migreringsguide: FTable"
short-title: "FTable"
name: migrating-to-v7-FTable
layout: article
---

Egenskapen `text` bytt namn till `screenreaderText` för tabellkolumner av typen `"button"` och `"menu"` i `FTable`.
Ändringen förtydligar att strängen som returneras endast används som tillgänglighetstext för skärmläsare och inte visas visuellt i cellen.

## Migrering av kolumndefinitioner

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

Search the codebase for `defineTableColumns` and column objects containing `type: "button"` or `type: "menu"`.
Rename `text` to `screenreaderText` on matching column objects.
Run TypeScript type-checking (`tsc`) to verify no remaining type errors exist.

Verifiera resultatet genom att bygga projektet och köra relevanta tester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.
:::

## Datamängder `useDatasetRef`

Det metadata-baserade datamängds-API:et är borttaget.
Det omfattar typen `Dataset<T>`, typerna `DatasetArrayMetadata` och `DatasetElementMetadata` samt funktionerna `useDatasetRef()`, `datasetIterator()` och `getDatasetMetadata()`.

Använd vanliga arrayer eller Vue-refar i stället för `useDatasetRef()`.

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

Sök igenom applikationen efter `Dataset<T>`, `DatasetArrayMetadata`, `DatasetElementMetadata`, `useDatasetRef()`, `datasetIterator()`, `getDatasetMetadata()` och `removeDatasetRows()`.

Migrera till vanliga arrayer eller Vue-refar.
Använd `ref<T[]>(...)` när raderna behöver vara reaktiva och en vanlig array när de inte ändras.
Ta bort beroenden av datasetmetadata och uppdatera importer och typannoteringar.
För nästlade rader i `FTable`, ange egenskapen med `expandable-attribute`.
Ersätt `removeDatasetRows()` med `removeTableRows()` och ange egenskapen för nästlade rader när det behövs.
Om befintlig funktionalitet använder metadata för att visa positioner, beräkna positionen utifrån applikationens data och bevara den avsedda presentationen.

Verifiera resultatet genom att bygga projektet och köra relevanta tester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::
