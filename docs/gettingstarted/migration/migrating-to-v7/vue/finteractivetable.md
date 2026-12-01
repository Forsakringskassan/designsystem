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

Summera för användaren vilka förekomster av `TableScroll.VERTICAL` och `TableScroll.BOTH` som förekommer i applikationen.
Per rekommendation från designsystemet föreslå att för `TableScroll.VERTICAL` ta bort användning och för `TableScroll.BOTH` ersätta med `TableScroll.HORIZONTAL`.
Gör inga ändringar förrän användaren bekräftat vilka åtgärder som ska göras.

Verifiera resultatet genom att bygga projektet och köra enhetstester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::
