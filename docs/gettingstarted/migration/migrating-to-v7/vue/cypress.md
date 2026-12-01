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

For each usage of the Cypress pageobject `FCalenderDayPageobject`, replace with `FCalendarDayPageObject`.

Verify the result by running each affected Cypress test.

:::

## `FFileItemPageObject`

Metoden `typeOfFileIcon()` är borttagen och ersatt med `typeOfFile()`.
`typeOfFileIcon()` var ett deprekerat alias.
Båda är funktionellt ekvivalenta och inga övriga åtgärder behöver göras.

::: details 🤖 Prompt för AI Agenter

For each usage of the Cypress pageobject `FFileItemPageObject`, replace each usage of `typeOfFileIcon()` with `typeOfFile()`.
The former was a deprecated alias and was functionally equivalent.

Verify the result by running each affected Cypress test.

:::

## `FTableColumnPageObject`

Pageobjektet `FTableColumnPageObject` var redan deprekerat och är nu borttaget.
Trots namnet representerade det en rad i tabellen, vilket var missvisande.
Du anropar i stället {@link FInteractiveTablePageObject.cell `cell()`} (och i vissa fall {@link FInteractiveTablePageObject.header `header()`}) på `FInteractiveTablePageObject()`.
Då pekar du ut en specifik cell i stället för en hel rad.

::: details 🤖 Prompt för AI Agenter

For each usage of the Cypress pageobject `FTableColumnPageObject`, determine which table row it references and replace with using `cell()` on the `FInteractiveTablePageObject` pageobject.
Despite the class name it references a `<tr>` row.
`cell()` needs both row and column to be 1-indexed.

If the referenced row is the header row, it should be replaced with `header()` instead of `cell()`.

Verify the result by running each affected Cypress test.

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

For each usage of the Cypress pageobject `FInteractiveTablePageObject`, replace each usage of `columnItem()` with `cell()`.
The former returns a wrapper around the `<tr>` row and the latter returns a specific `<td>` or `<th>` cell.
`cell()` needs both row and column to be 1-indexed.

If `columnItem()` is called with index 0 it referenced the row in `<thead>` and should be replaced with `header()` instead of `cell()`.

Flag other usages for manual review by the user.

Verify the result by running each affected Cypress test.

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

For each usage of the Cypress pageobject `FInteractiveTablePageObject`, replace each usage of `headerRowItem()` with `header()`.
The former returns a wrapper around the `<tr>` row and the latter returns a specific `<th>` cell.
`cell()` needs both row and column to be 1-indexed.

Flag other usages for manual review by the user.

Verify the result by running each affected Cypress test.

:::

### `checkbox()`

Metoden `checkbox()` är borttagen och ersatt med `FInteractiveTablePageObject.selectable()`.

::: details 🤖 Prompt för AI Agenter

For each usage of the Cypress pageobject `FInteractiveTablePageObject`, replace each usage of `checkbox()` with `selectable()`.
The former returns a wrapper around the `input type="checkbox">` element and the latter returns the `<input>` element directly.

Verify the result by running each affected Cypress test.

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

Ersätt alla anrop till `text()` på Cypress-pageobjeket `ICalendarNavbarPageObject` med `title()`.

Metoden `text()` tas bort i FKUI 7.
Den är ett deprekerat alias för `title()`, som redan finns.
Metoderna är funktionellt likvärdiga, så endast metodnamnet behöver ändras.
Behåll övrig kod och testernas förväntade resultat.

Verifera ändringen genom att köra samtliga berörda Cypress-tester med projektets befintliga testkommandon.
Redovisa resultatet och ange om några tester inte kunde köras.

:::
