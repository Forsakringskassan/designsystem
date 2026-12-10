---
title: "Version 7 migreringsguide: Cypress"
short-title: "Cypress"
name: migrating-to-v7-cypress
layout: article
search:
    terms:
        - Cypress
        - PageObject
---

## `FCalenderDayPageobject`

Aliaset `FCalenderDayPageobject` är borttaget och ersatt med `FCalendarDayPageObject`.
Aliaset var en deprekerad variant med felstavat namn.
Byt namn på pageobjektet, inga övriga åtgärder behöver göras.

::: details 🤖 Prompt för AI Agenter

Sök efter `FCalenderDayPageobject` i Cypress-testerna och ersätt varje förekomst med `FCalendarDayPageObject`.

Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::

## `FFileItemPageObject`

Metoden `typeOfFileIcon()` är borttagen och ersatt med `typeOfFile()`.
`typeOfFileIcon()` var ett deprekerat alias.
Båda är funktionellt ekvivalenta och inga övriga åtgärder behöver göras.

::: details 🤖 Prompt för AI Agenter

Sök efter `FFileItemPageObject.typeOfFileIcon()` i Cypress-testerna och ersätt varje anrop med `typeOfFile()`.

Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::

## `FTableColumnPageObject`

Pageobjektet `FTableColumnPageObject` var redan deprekerat och är nu borttaget.
Trots namnet representerade det en rad i tabellen, vilket var missvisande.
Du anropar i stället {@link FInteractiveTablePageObject.cell `cell()`} (och i vissa fall {@link FInteractiveTablePageObject.header `header()`}) på `FInteractiveTablePageObject()`.
Då pekar du ut en specifik cell i stället för en hel rad.

::: details 🤖 Prompt för AI Agenter

Sök efter `FTableColumnPageObject` i Cypress-testerna och ersätt det med `FInteractiveTablePageObject.cell({ row, col })`.
Använd `header()` för rubrikraden.
Både rad och kolumn är 1-baserade.
Om rad eller kolumn inte går att fastställa, rapportera användningen för manuell granskning i stället för att gissa.

Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::

## `FInteractiveTablePageObject`

Metoderna `columnItem()`, `headerRowItem()` och `checkbox()` var redan deprekerade och är nu borttagna.
Ersättarna är mer precisa: de pekar ut en specifik cell, kolumnrubrik eller kryssruta i stället för en hel rad.

### `columnItem()`

Metoden `columnItem()` är borttagen och ersatt med {@link FInteractiveTablePageObject.cell `cell()`} (och i vissa fall {@link FInteractiveTablePageObject.header `header()`}).

Notera att `cell()` refererar till en specifik tabellcell (`<td>` element) och inte hela tabellraden (`<tr>` element) samt att `FTableColumnPageObject` är 0-indexerat (första kolumnen är 0, andra är 1, osv) medans `cell()` är 1-indexerat.

```ts name=column-item hidden nocompile
import { FInteractiveTablePageObject } from "@fkui/vue/cypress";

/* --- cut above --- */

const table = new FInteractiveTablePageObject();
table
    .columnItem(1)
    .tableRowBodyContent(0)
    .should("contain.text", "Content for Row 1 Column 1");
table
    .columnItem(1)
    .tableRowBodyContent(1)
    .should("contain.text", "Content for Row 1 Column 2");
```

```ts compare=column-item
import { FInteractiveTablePageObject } from "@fkui/vue/cypress";

/* --- cut above --- */

const table = new FInteractiveTablePageObject();
table
    .cell({ row: 1, col: 1 })
    .should("contain.text", "Content for Row 1 Column 1");
table
    .cell({ row: 1, col: 2 })
    .should("contain.text", "Content for Row 1 Column 2");
```

`table.columnItem(0).tableRowHeaderContent().eq(N)` ska ersättas med `table.header(N + 1)`.

Behöver man tillgång till `<td>` elementen direkt (exempelvis för att assert antal kolumner med `.should("have.length")`) kan man använda `table.row(N).find("td")`.

Behöver man tillgång till checkbox för valbara rader kan man använda `table.selectable(N)`.

::: details 🤖 Prompt för AI Agenter

Sök efter anrop till `columnItem()` på `FInteractiveTablePageObject` i Cypress-testerna.
Ersätt varje kedja med `cell({ row, col })` för samma cell.
Avgör rad och kolumn från argumenten och kedjade anrop; båda indexen i `cell()` är 1-baserade.
Om anropet avser tabellhuvudet, använd `header()`.
Rapportera användningar där den avsedda cellen inte kan fastställas i stället för att gissa.

Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::

### `headerRowItem()`

Metoden `headerRowItem()` är borttagen och ersatt med {@link FInteractiveTablePageObject.header `header()`}.

Notera att `header()` refererar till en specifik kolumnrubrik (`<th>` element) och inte hela tabellhuvudet (`<thead>` element) samt att `tableRowHeaderContent().eq()` är 0-indexerat (första kolumnen är 0, andra är 1, osv) medans `header()` är 1-indexerat.

```ts name=header-row hidden nocompile
import { FInteractiveTablePageObject } from "@fkui/vue/cypress";

/* --- cut above --- */

const table = new FInteractiveTablePageObject();
table
    .headerRowItem()
    .tableRowHeaderContent()
    .eq(0)
    .should("contain.text", "Column 1");
```

```ts compare=header-row
import { FInteractiveTablePageObject } from "@fkui/vue/cypress";

/* --- cut above --- */

const table = new FInteractiveTablePageObject();
table.header(1).should("contain.text", "Column 1");
```

Behöver man tillgång till `<th>` elementen direkt (exempelvis för att assert antal kolumner med `.should("have.length")`) kan man använda `table.headersRow()`.

::: details 🤖 Prompt för AI Agenter

Sök efter anrop till `headerRowItem()` på `FInteractiveTablePageObject` i Cypress-testerna.
Ersätt `headerRowItem().tableRowHeaderContent().eq(index)` med `header(index + 1)`.
Rapportera andra användningar som inte passar det mönstret för manuell granskning.

Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::

### `checkbox()`

Metoden `checkbox()` är borttagen och ersatt med `FInteractiveTablePageObject.selectable()`.

::: details 🤖 Prompt för AI Agenter

Sök efter `FInteractiveTablePageObject.checkbox()` i Cypress-testerna och ersätt varje anrop med `selectable()`.

Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::

## `FTextareaFieldPageObject`

Metoden `errorIcon()` var redan deprekerad och är nu borttagen.
Den har ingen ersättare.

## `ICalendarNavbarPageObject`

Metoden `text()` är borttagen och ersatt med `title()`.
`text()` var ett deprekerat alias.
Båda är funktionellt ekvivalenta och inga övriga åtgärder behöver göras.

```diff
 const navbar = new ICalendarNavbarPageObject();
-navbar.text().should("contain.text", "Lorem ipsum");
+navbar.title().should("contain.text", "Lorem ipsum");
```

::: details 🤖 Prompt för AI Agenter

Sök efter `ICalendarNavbarPageObject.text()` i Cypress-testerna och ersätt varje anrop med `title()`. Ändra inget annat.

Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::
