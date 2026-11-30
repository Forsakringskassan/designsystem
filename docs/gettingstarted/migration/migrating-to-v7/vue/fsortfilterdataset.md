---
title: "Version 7 migreringsguide: FSortFilterDataset"
short-title: "FSortFilterDataset"
name: migrating-to-v7-FSortFilterDataset
layout: article
---

Propen `placeholderFilter` är borttagen och ersatt med `filterLabel`.

```diff
 <f-sort-filter-dataset
-    placeholder-filter="Lorem ipsum"
+    filter-label="Lorem ipsum"
 >
```

::: details 🤖 Prompt för AI Agenter

För varje användning av propen `placeholderFilter` på komponenten `FSortFilterDataset`, ersätt med propen med `filterLabel`.
Propen är identisk i funktion.

Verifiera resultatet genom att bygga projektet och köra enhetstester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::

Sorteringslistan och sökfältet är nu dolda som standard.
Ange `showSort` och `showFilter` för att visa dem, om du tidigare förlitade dig på standardvärdena.
Du kan ange dem oberoende av varandra.

```diff
 <f-sort-filter-dataset
     :data="items"
     :sortable-attributes
+    show-sort
+    show-filter
 >
```

Om du redan anger proparna med `true`, `false` eller dynamiska värden behåller de samma funktion.
Förvald sortering och sortering via tabellens kolumnrubriker påverkas inte av att sorteringslistan döljs.

::: details 🤖 Prompt för AI Agenter

För varje användning av `FSortFilterDataset`, lägg till `show-sort` respektive `show-filter` där propen saknas och motsvarande kontroll tidigare visades.
Ta bort statiska `:show-sort="false"` och `:show-filter="false"` eftersom kontrollerna nu är dolda som standard.
Behåll explicita `true`-värden och dynamiska värden.

Verifiera resultatet genom att bygga projektet och köra enhetstester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::
