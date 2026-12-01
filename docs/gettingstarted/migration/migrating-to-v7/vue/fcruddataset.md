---
title: "Version 7 migreringsguide: FCrudDataset"
short-title: "FCrudDataset"
name: migrating-to-v7-FCrudDataset
layout: article
---

{@link FCrudDataset `FCrudDataset`} öppnar inte längre några modaler själv.
Applikationen ansvarar i stället för att öppna modaler, till exempel med {@link useModal `formModal()` och `confirmModal()`}.
Ändringen följer att modaler nu {@link migrating-to-v7-FModal#modaler_oppnas_programmatiskt öppnas programmatiskt}.
Applikationen styr då själv hur modalerna ser ut och beter sig.

Komponenten anropar i stället `onCreate`, `onUpdate` och `onDelete` med en callback `commit`.
Applikationen anropar `commit` när åtgärden ska genomföras.

## Migrera steg för steg

Följ stegen i ordning för varje användning av `FCrudDataset`.

### Steg 1: Flytta modalens innehåll till en egen komponent

Skapa en ny komponent baserad på `FFormModal` och flytta innehållet från slottarna `#add` och `#modify` dit.
Se {@link migrating-to-v7-FFormModal#formularsmodaler_oppnas_programmatiskt Formulärsmodaler öppnas programmatiskt} för hur komponenten ska se ut.

Flytta även dessa props från `FCrudDataset` till den nya komponenten:

- `beforeSubmit`
- `beforeValidation`
- `formModalSize`
- `addNewModalHeader` och `modifyModalHeader` (används som rubrik i modalen).

Modalkomponenten renderas i en separat Vue-applikation, precis som alla modaler som öppnas med `openModal()`, `formModal()` och `confirmModal()`.
Om komponenten använder `inject()` för värden som en komponent ovanför `FCrudDataset` tillhandahåller med `provide()` måste du skicka värdena som props i stället.

### Steg 2: Lägg till `onCreate`

Öppna modalen med `formModal()` och anropa `commit` med resultatet.
Om användaren avbryter avvisas promiset, så fånga det.

Objektet som du tidigare returnerade från `beforeCreate` skickar du som props till modalen.
Logik från eventet `created` flyttar du till `onCreate`, före `commit`.

Du kan skicka med ett meddelande för skärmläsare som andra argument till `commit`, till exempel ``commit(row, `${row.name} har lagts till`)``.
Använd ett namn eller en annan egenskap som identifierar raden för användaren.

Knappen "Lägg till ny" visas när `onCreate` är satt (tidigare när slotten `#add` fanns).

```ts static
import { useModal } from "@fkui/vue";
import { type FCrudDatasetCommitCreate } from "@fkui/vue";

interface Row {
    name: string;
}

const MyRowModal = { template: "<div></div>" };

const { formModal } = useModal();

function save(row: Row): void {
    // save implementation
}

/* --- cut above --- */
async function onCreate(commit: FCrudDatasetCommitCreate<Row>): Promise<void> {
    try {
        const row = await formModal<Row>(MyRowModal, {
            props: { row: { name: "" } },
        });
        save(row);
        commit(row);
    } catch {
        /* användaren avbröt */
    }
}
```

### Steg 3: Lägg till `onUpdate`

Gör på samma sätt som för `onCreate`.
`onUpdate` får en kopia av raden, så originalet lämnas orört om användaren avbryter.
Du behöver därför inte klona objektet.
Skicka det ändrade objektet till `commit`.
Logik från eventet `updated` flyttar du hit, före `commit`.

```ts static
import { useModal } from "@fkui/vue";
import { type FCrudDatasetCommitUpdate } from "@fkui/vue";

interface Row {
    name: string;
}

const MyRowModal = { template: "<div></div>" };

const { formModal } = useModal();

function save(row: Row): void {
    // save implementation
}

/* --- cut above --- */
async function onUpdate(
    row: Row,
    commit: FCrudDatasetCommitUpdate<Row>,
): Promise<void> {
    try {
        const modified = await formModal<Row>(MyRowModal, {
            props: { row },
        });
        save(modified);
        commit(modified);
    } catch {
        /* användaren avbröt */
    }
}
```

### Steg 4: Ersätt slotten `#delete` med `onDelete`

Öppna en bekräftelsemodal med `confirmModal()` och anropa `commit()` om användaren bekräftar.
Använd tidigare `deleteModalHeader` som rubrik.
Logik från eventet `deleted` flyttar du hit, före `commit`.

```ts static
import { useModal } from "@fkui/vue";
import { type FCrudDatasetCommitDelete } from "@fkui/vue";

interface Row {
    name: string;
}

const { confirmModal } = useModal();

/* --- cut above --- */
async function onDelete(
    row: Row,
    commit: FCrudDatasetCommitDelete,
): Promise<void> {
    const confirmed = await confirmModal({
        heading: "Är du säker på att du vill ta bort raden?",
        content: `Vill du ta bort ${row.name}?`,
        confirm: "Ja, ta bort",
        dismiss: "Nej, avbryt",
    });
    if (confirmed) {
        commit();
    }
}
```

### Steg 5: Ange knapptexter

Det finns inga standardtexter längre, så du måste själv ange knapptexterna i modalerna.
För samma beteende som tidigare använder du dessa texter:

- Lägg till: "Lägg till" och "Avbryt".
- Ändra: "Spara" och "Avbryt".
- Ta bort: "Ja, ta bort" och "Nej, avbryt".

Om du har egna översättningar av textnycklarna `fkui.crud-dataset.modal.*` använder du dem i stället.
Du kan sedan ta bort nycklarna.

### Steg 6: Uppdatera `FCrudDataset` i templaten

Skicka callbackarna som `on-create`, `on-update` och `on-delete`.
Ta bort slottarna `#add`, `#modify` och `#delete`, de props och event som tagits bort (se Borttaget nedan) samt `<template #default>`.
Innehållet kan läggas direkt i `FCrudDataset`.

`onCreate`, `onUpdate` och `onDelete` kan vara asynkrona.
Om en callback returnerar ett promise som avvisas rapporteras felet till `app.config.errorHandler`.

```diff
-<f-crud-dataset v-model="rows" :before-create @created="save">
-    <template #default> ... </template>
-    <template #add="{ item }">
-        <f-text-field v-model="item.name"> Namn </f-text-field>
-    </template>
-    <template #delete="{ item }"> Vill du ta bort {{ item.name }}? </template>
-</f-crud-dataset>
+<f-crud-dataset v-model="rows" :on-create :on-update :on-delete>
+    ...
+</f-crud-dataset>
```

### Steg 7: Uppdatera tester

Ersätt `confirmButton()` och `cancelButton()` på `FCrudDatasetPageObject` med `FModalPageObject`.
För `FCrudDatasetSelectors` använder du `FModalSelectors` i stället.

```diff
-new FCrudDatasetPageObject(".crud").confirmButton();
+new FModalPageObject(".modal").primaryButton();
```

### Steg 8: Ersätt `Operation` och `ActivateItemInjected()`

Gör bara det här steget om applikationen använder dem.

Enumen `Operation` (`ADD`, `DELETE`, `MODIFY`, `NONE`) är borttagen.
Flytta kod som grenar på värdena till `onCreate`, `onUpdate` respektive `onDelete`, eftersom varje callback redan motsvarar en åtgärd.
Ta bort kod som använder `Operation.NONE`.

Om du har en egen komponent som presenterar raderna använder du `useCrudDatasetPresenter()` med `afterCreate`, `handleDelete` och `nestedKey` i stället för `ActivateItemInjected()`.
`handleDelete(item, commit)` ersätter `registerCallbackBeforeItemDelete` och måste anropa `commit()` synkront.

## Borttaget

Följande har tagits bort:

- Slottarna `#add`, `#modify` och `#delete`.
- Propparna `beforeCreate`, `beforeSubmit`, `beforeValidation`, `onCancel`, `addNewModalHeader`, `modifyModalHeader`, `deleteModalHeader` och `formModalSize`.
  Motsvarande värden skickas i stället direkt till modalerna.
- Eventen `created`, `updated` och `deleted`.
  Applikationen vet själv när den anropar `commit`.
- Enumen `Operation`.
- Textnycklarna `fkui.crud-dataset.modal.*`.
- Metoderna `cancelButton()`, `confirmButton()` och egenskapen `form` från `FCrudDatasetPageObject` samt `cancelButton()` och `confirmButton()` från `FCrudDatasetSelectors`.
- `ActivateItemInjected()` och typerna `ActivateItemInterface` och `ActivateItemCallback`.

::: details 🤖 Prompt för AI Agenter

För varje användning av `FCrudDataset`:

1. Flytta innehållet i slottarna `#add` och `#modify` till en ny komponent som använder `FFormModal` med propen `value` och vidarebefordrar `close`-eventet.
2. Lägg till `onCreate(commit)` som öppnar modalen med `formModal()` från `useModal()`, med objektet som tidigare returnerades av `beforeCreate`, och anropar `commit(item)` med resultatet.
   Fånga avbrott (`formModal()` avvisar promise när användaren avbryter).
3. Lägg till `onUpdate(item, commit)` på motsvarande sätt och anropa `commit(modified)`.
   `item` är redan en kopia, så den behöver inte klonas.
4. Ersätt slotten `#delete` med `onDelete(item, commit)` som öppnar `confirmModal()` och anropar `commit()` om användaren bekräftar.
   Använd tidigare `deleteModalHeader` som rubrik.
5. Flytta logik från eventen `created`, `updated` och `deleted` till respektive callback innan `commit` anropas.
6. Flytta `beforeSubmit`, `beforeValidation`, `formModalSize` och modalrubriker till modalkomponenten.
7. Ange knapptexter explicit i modalerna, de har inga standardtexter längre.
   Använd tidigare standardtexter: "Lägg till"/"Avbryt" för lägg till, "Spara"/"Avbryt" för ändra och "Ja, ta bort"/"Nej, avbryt" (`confirm`/`dismiss` i `confirmModal()`) för ta bort.
   Sök efter översättningar av textnycklarna `fkui.crud-dataset.modal.*` i projektet, använd de värdena istället och ta bort nycklarna.
8. Skicka med ett meddelande för skärmläsare som är specifikt för raden som argumentet `alert` till `commit`, till exempel ``commit(item, `${item.name} har lagts till`)``, ``commit(modified, `${modified.name} har ändrats`)`` och ``commit(`${item.name} har tagits bort`)``.
   Använd ett namn eller annan egenskap som identifierar raden för användaren.
9. Ersätt `FCrudDatasetPageObject.confirmButton()`/`cancelButton()` i tester med `new FModalPageObject(".modal").primaryButton()`/`secondaryButton()`.
10. Ta bort importer av `Operation` från `@fkui/vue`.
    Flytta kod som grenar på `Operation.ADD`, `Operation.MODIFY` eller `Operation.DELETE` till `onCreate`, `onUpdate` respektive `onDelete`.
    Ta bort kod som använder `Operation.NONE`.

Verifiera resultatet genom att bygga projektet och köra relevanta tester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::
