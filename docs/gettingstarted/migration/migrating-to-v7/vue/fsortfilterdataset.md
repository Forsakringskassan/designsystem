---
title: "Version 7 migreringsguide: FSortFilterDataset"
short-title: "FSortFilterDataset"
name: migrating-to-v7-FSortFilterDataset
layout: article
---

## `placeholderFilter` har ersatts av `filterLabel`

Propen `placeholderFilter` var redan deprekerad och är nu borttagen.
Den ersätts av `filterLabel`, som är identisk i funktion.

```diff
 <f-sort-filter-dataset
-    placeholder-filter="Lorem ipsum"
+    filter-label="Lorem ipsum"
 >
```

::: details 🤖 Prompt för AI Agenter

Sök efter `placeholderFilter` på `FSortFilterDataset` och `<f-sort-filter-dataset>` i applikationen.
Ersätt propen med `filterLabel`.

Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::

## Sortering och filtrering är dolda som standard

Sorteringslistan och sökfältet visas inte längre som standard.
Du väljer själv vilka kontroller som ska visas, så att användaren bara ser de som behövs.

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

Sök efter `FSortFilterDataset` och `<f-sort-filter-dataset>` i applikationen.
Lägg till `show-sort` och `show-filter` där motsvarande kontroll tidigare visades.
Ta bort statiska `:show-sort="false"` och `:show-filter="false"`; behåll dynamiska värden.

Be användaren kontrollera sorterings- och filterkontrollerna visuellt.
Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::

## Ny lista med befintliga rader räknas som redigering

Tidigare sorterades och filtrerades listan om varje gång `data` sattes till en ny lista.
Det gjorde att uppdateringar som ersätter listan, till exempel från {@link FCrudDataset datamängdredigeraren}, tömde sökningen och markerade rader.

Nu räknas en ny lista som innehåller någon av de tidigare raderna som en redigering, på samma sätt som när raderna ändras direkt i listan:

- Nya rader läggs till sist i stället för att sorteras in.
- Raderna filtreras inte om.
- Sökningen och markerade rader i tabellen behålls, tidigare tömdes de.
- Sorteringslistan återställs till "Välj" eftersom listan inte längre är sorterad.

Om den nya listan inte innehåller någon av de tidigare raderna, till exempel när data hämtas på nytt från servern, sorteras och filtreras listan om som tidigare.

I de flesta fall behöver du inte ändra något.
Användaren sorterar om genom att välja sortering igen och filtrerar om genom att ändra sökningen.
Om applikationen ändå måste sortera om direkt kan du ersätta listan med nya objekt, till exempel `items.value = items.value.map((it) => ({ ...it }))`.
Då töms även sökningen och de markerade raderna.

Läs mer om {@link FSortFilterDataset#redigering_av_innehall redigering av innehåll}.

::: details 🤖 Prompt för AI Agenter

Sök efter användningar av `FSortFilterDataset` och `<f-sort-filter-dataset>` där `data` ersätts med en ny lista som innehåller befintliga rader, till exempel via `filter()`, `map()` eller `FCrudDataset`.
Ändra inget om koden inte förutsätter omsortering, omfiltrering eller tömd sökning.
Rapportera sådana beroenden med fil och plats i stället för att ändra beteendet.

:::
