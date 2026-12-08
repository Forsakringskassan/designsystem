---
title: "Version 7 migreringsguide: FInteractiveTable"
short-title: "FInteractiveTable"
name: migrating-to-v7-FInteractiveTable
layout: article
---

`FInteractiveTable` stödjer inte längre `TableScroll.VERTICAL` och `TableScroll.BOTH`.
Vertikal scroll i tabeller var redan deprekerad och är nu borttagen.
Anledningen är att scrollbara ytor är svåra att göra tillgängliga för alla användare.

```diff
 <f-interactive-table
   :rows
-  :scroll="TableScroll.VERTICAL"
 ></f-interactive-table>
```

Vi rekommenderar att undvika vertikal scroll, behöver du trots allt det så behöver det implementeras i applikationen.

**Tänk på att** scrollbara ytor måste gå att tangentbordsnavigera för att vara tillgängliga.

::: details 🤖 Prompt för AI Agenter

Sök efter `TableScroll.VERTICAL` och `TableScroll.BOTH` i applikationen.
Rapportera förekomsterna och föreslå att ta bort `VERTICAL` respektive ersätta `BOTH` med `HORIZONTAL`.
Gör inga ändringar innan användaren har godkänt förslaget.

Efter godkända ändringar: be användaren kontrollera tabellernas utseende och tangentbordsnavigering.
Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::
