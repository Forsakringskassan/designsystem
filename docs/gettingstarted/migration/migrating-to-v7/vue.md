---
title: "Version 7 migreringsguide: @fkui/vue"
short-title: "@fkui/vue"
name: migrating-to-v7-vue
layout: article
redirect_from:
    - gettingstarted/migration/migrating-crud-button.html
---

| Ändring i                                                                         | Beskrivning                                                                                                                   |
| :-------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------- |
| {@link migrating-to-v7-vue#fcrudbutton FCrudButton}                               | Komponenten är borttagen, använd `FButton` eller menyåtgärder.                                                                |
| {@link migrating-to-v7-vue#ftable Tabell (FTable)}                                | Egenskapen `text` har bytt namn till `screenreaderText` och datamängds-API:et `useDatasetRef()` är borttaget.                 |
| {@link migrating-to-v7-vue#fvalidationform Valideringsformulär (FValidationForm)} | Propen `useErrorList` är inte längre aktiv som standard.                                                                      |
| {@link migrating-to-v7-vue#fmodal Modal (FModal)}                                 | Modaler kan endast öppnas programmatiskt, `is-open` och `size="fullscreen"` är borttagna.                                     |
| {@link migrating-to-v7-vue#fconfirmmodal Bekräftelsemodal (FConfirmModal)}        | Öppnas programmatiskt med `confirmModal()`, `is-open` är borttagen.                                                           |
| {@link migrating-to-v7-vue#fformmodal Formulärsmodal (FFormModal)}                | Öppnas programmatiskt med `formModal()`, `is-open` är borttagen, och propen `useErrorList` är inte längre aktiv som standard. |
| {@link migrating-to-v7-vue#fcruddataset FCrudDataset}                             | Öppnar inte längre några modaler själv, applikationen öppnar dem via `onCreate`, `onUpdate` och `onDelete`.                   |
| {@link migrating-to-v7-vue#fsortfilterdataset FSortFilterDataset}                 | `placeholderFilter` ersätts med `filterLabel` och sortering och sökfält är dolda som standard.                                |
| {@link migrating-to-v7-vue#getlegacyinternalkey getLegacyInternalKey()}           | Ersätts med `findItemIdentifier()` eller `getItemIdentifier()`.                                                               |
| {@link migrating-to-v7-vue#tablescroll TableScroll}                               | `TableScroll.VERTICAL` och `TableScroll.BOTH` stöds inte längre.                                                              |
| {@link migrating-to-v7-vue#ipopup IPopup}                                         | Fokushantering är inte längre aktiv som standard.                                                                             |
| {@link migrating-to-v7-vue#fwizard Guide (FWizard)}                               | Fokus på första steget är opt-in istället för opt-out.                                                                        |
| {@link migrating-to-v7-vue#fwizardstep Guidesteg (FWizardStep)}                   | Propen `useErrorList` är inte längre aktiv som standard.                                                                      |

## FCrudButton

Komponenten `FCrudButton` är borttagen.

För enskilda knappar använder du {@link component:FButton FButton}.
När du placerar tabellen i `FCrudDataset` kopplar du menyåtgärdernas `onClick` till `updateItem(item)` och `deleteItem(item)`, som du når via en template ref på `FCrudDataset`.
Utanför tabeller får du samma funktioner som slot-props i defaultslotten.

Så ersätter du propsen:

- `action` ersätts med `updateItem(item)` eller `deleteItem(item)` i menyåtgärdens `onClick` eller knappens `@click`.
- `icon` anges på en action i `menu`-kolumnen eller med `icon-left` på `FButton`.
- `label` anges med actionens `label` eller som knappens text i `FButton`.

### Tabell

Se {@link FCrudDataset#tabell_med_lagg_till_knapp Tabell med redigering} för ett exempel med `menu`-kolumn.

### Lista och övrigt

```html name=list-button-original hidden
<!-- [html-validate-disable-block deprecated -- migration guide] -->
<f-crud-dataset>
    <template #default>
        <f-list :items>
            <template #default="{ item }">
                <f-crud-button action="modify" :item icon>
                    Ändra {{ item.name }}
                </f-crud-button>
                <f-crud-button action="delete" :item icon>
                    Ta bort {{ item.name }}
                </f-crud-button>
            </template>
        </f-list>
    </template>
</f-crud-dataset>
```

```html compare=list-button-original
<f-crud-dataset>
    <template #default="{ updateItem, deleteItem }">
        <f-list :items>
            <template #default="{ item }">
                <f-button
                    icon-left="pen"
                    size="small"
                    variant="tertiary"
                    @click="updateItem(item)"
                >
                    Ändra {{ item.name }}
                </f-button>
                <f-button
                    icon-left="trashcan"
                    size="small"
                    variant="tertiary"
                    @click="deleteItem(item)"
                >
                    Ta bort {{ item.name }}
                </f-button>
            </template>
        </f-list>
    </template>
</f-crud-dataset>
```

## FTable

I **FKUI v7** har egenskapen `text` bytt namn till `screenreaderText` för tabellkolumner av typen `"button"` och `"menu"` i `FTable`.
Ändringen förtydligar att strängen som returneras endast används som tillgänglighetstext för skärmläsare och inte visas visuellt i cellen.

### Migrering av kolumndefinitioner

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
     },
     {
         type: "menu",
         header: "Actions",
-        text() {
+        screenreaderText() {
             return "Actions";
         },
         actions: [{ label: "foo" }, { label: "bar" }],
     },
 ]);
```

::: details 🤖 Prompt för AI Agenter

Search the codebase for `defineTableColumns` and column objects containing `type: "button"` or `type: "menu"`.
Rename `text` to `screenreaderText` on matching column objects.
Run TypeScript type-checking (`tsc`) to verify no remaining type errors exist.

Verifiera resultatet genom att bygga projektet och köra relevanta tester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.
:::

### Datamängder `useDatasetRef`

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

## `FValidationForm`

Propen `useErrorList` är inte längre aktiv som standard.

Om du vill behålla fellistan, lägg till propen explicit:

```diff
-<f-validation-form>
+<f-validation-form use-error-list>
```

Om du redan använder `:use-error-list="false"` kan du ta bort det:

```diff
-<f-validation-form :use-error-list="false">
+<f-validation-form>
```

Om du sätter värdet dynamiskt behöver du inte ändra något.

::: details 🤖 Prompt för AI Agenter

Sök igenom applikationens användningar av `FValidationForm` och `<f-validation-form>`, inklusive renderfunktioner och JSX.
För varje användning där `useErrorList`/`use-error-list` saknas, lägg till `use-error-list` för att behålla det tidigare standardbeteendet där fellistan visas.
Ta bort statiska `:use-error-list="false"` eftersom det nu är standardbeteendet.
Behåll dynamiska värden och ändra inte komponentimplementationen.

Verifiera resultatet genom att bygga projektet och köra relevanta tester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::

## `FModal`

### Modaler öppnas programmatiskt

Nu finns enbart stöd för att öppna modaler programmatiskt.

Tidigare kunde en applikation ha en modal inbäddad i sin template och styra den med `is-open`:

```vue static
<script setup lang="ts">
import { ref } from "vue";
import { FButton, FModal } from "@fkui/vue";

const isOpen = ref(false);

function onClick(): void {
    isOpen.value = true;
}

function onClose(): void {
    isOpen.value = false;
}
</script>

<template>
    <f-button size="medium" variant="secondary" @click="onClick">
        Öppna modal
    </f-button>

    <f-modal :is-open @close="onClose">
        <template #header> My awesome modal </template>
        <template #content> My awesome content </template>
        <template #footer>
            <div class="button-group">
                <f-button
                    class="button-group__item"
                    size="large"
                    variant="primary"
                    @click="onClose"
                >
                    Close
                </f-button>
            </div>
        </template>
    </f-modal>
</template>
```

För att öppna modalen programmatiskt istället:

1. Flytta modalen till en egen komponent, till exempel `MyAwesomeModal.vue`.
   Vid stängning ska modalen skicka ett `close`-event:

```import static
MyAwesomeModal.vue
```

2. Öppna sedan modalen med `openModal()` från {@link useModal `useModal()`}:

```import static
FModalUsage.vue
```

### `is-open` har tagits bort

Propen `is-open` har tagits bort från `FModal` (se även {@link migrating-to-v7-vue#bekraftelsemodaler_oppnas_programmatiskt `FConfirmModal`} och {@link migrating-to-v7-vue#formularsmodaler_oppnas_programmatiskt `FFormModal`}).
En modal är alltid öppen när den renderas och stängs genom att den tas bort (vilket `openModal()` gör när `close`-eventet skickas).

```diff
-<f-modal :is-open></f-modal>
+<f-modal></f-modal>
```

::: details 🤖 Prompt för AI Agenter

Leta efter `FModal` som har propen `is-open` och ta bort den.

Verifiera resultatet genom att bygga projektet och köra relevanta tester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::

### `size="fullscreen"` har tagits bort

Propen `size` stödjer inte längre aliaset `fullscreen` och är ersatt med `fullwidth`.

```diff
 const { openModal } = useModal();
 const modal = openModal(FModal, {
-    size: "fullscreen",
+    size: "fullwidth",
 });
```

::: details 🤖 Prompt för AI Agenter

För varje användning av egenskapen `size` till `openModal()`, `confirmModal()` eller `formModal()`, ersätt värdet `fullscreen` med `fullwidth`.
Värdet är identisk i funktion.

För varje användning av propen `size` av `FModal`, `FConfirmModal` och `FFormModal`, ersätt värdet `fullscreen` med `fullwidth`.
Värdet är identisk i funktion.

Verifiera resultatet genom att bygga projektet och köra enhetstester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

Be användaren göra en okulär granskning av de modaler som påverkats för att säkerställa att rätt storlek används.

:::

## `FConfirmModal`

### Bekräftelsemodaler öppnas programmatiskt

Tidigare kunde en bekräftelsemodal ligga inbäddad i applikationens template och styras med `is-open`:

```vue static
<script setup lang="ts">
import { ref } from "vue";
import { FButton, FConfirmModal } from "@fkui/vue";

const isOpen = ref(false);

const buttons = [
    { label: "Ja, ta bort", event: "confirm", type: "primary" },
    { label: "Nej, behåll", event: "dismiss", type: "secondary" },
];

function onConfirm(): void {
    /* ta bort frukten */
}
</script>

<template>
    <f-button variant="secondary" @click="isOpen = true"> Ta bort </f-button>

    <f-confirm-modal
        :is-open
        heading="Ta bort frukt"
        content="Är du säker att du vill ta bort frukten?"
        :buttons
        @confirm="onConfirm"
        @close="isOpen = false"
    ></f-confirm-modal>
</template>
```

Ta bort `FConfirmModal` från templaten och öppna istället modalen med `confirmModal()` från {@link useModal `useModal()`}.
Du behöver ingen egen komponent, `confirmModal()` returnerar ett promise som löses ut med `true` om användaren bekräftar och `false` annars:

```vue static
<script setup lang="ts">
import { FButton, useModal } from "@fkui/vue";

const { confirmModal } = useModal();

async function onClick(): Promise<void> {
    const confirmed = await confirmModal({
        heading: "Ta bort frukt",
        content: "Är du säker att du vill ta bort frukten?",
        confirm: "Ja, ta bort",
        dismiss: "Nej, behåll",
    });
    if (confirmed) {
        /* ta bort frukten */
    }
}
</script>

<template>
    <f-button variant="secondary" @click="onClick"> Ta bort </f-button>
</template>
```

Om du använder egna knappar (propen `buttons`) eller andra props än rubrik och brödtext, öppna `FConfirmModal` med `openModal()` istället.
Promiset löses då ut med ett objekt där `reason` är eventet för knappen som användaren klickade på:

```ts static
import { FConfirmModal, useModal } from "@fkui/vue";

const { openModal } = useModal();

/* --- cut above --- */
const { reason } = await openModal(FConfirmModal, {
    props: {
        heading: "Ta bort telefonnummer",
        content: "Vill du ta bort ditt telefonnummer?",
        buttons: [
            { label: "Ja, ta bort", type: "primary", event: "confirm" },
            { label: "Nej, uppdatera telefonnumret", event: "update" },
            { label: "Nej, ta inte bort", event: "dismiss" },
        ],
    },
});
```

Propen `is-open` har tagits bort från `FConfirmModal`.

::: details 🤖 Prompt för AI Agenter

Sök igenom applikationen efter användningar av `FConfirmModal` och `<f-confirm-modal>` i templates, renderfunktioner och JSX.
För varje användning:

1. Ta bort `<f-confirm-modal>` från templaten tillsammans med state som styr `is-open`.
2. Öppna istället modalen med `confirmModal()` från `useModal()` där `is-open` tidigare sattes till `true`.
   Använd `heading` och `content` som rubrik och brödtext och knapptexterna som `confirm` och `dismiss`.
3. Flytta logik från `@confirm` till grenen där `confirmModal()` returnerar `true` och logik från `@dismiss` till grenen där den returnerar `false`.
4. Om modalen har fler än två knappar, egna knappevent eller andra props, använd istället `openModal(FConfirmModal, { props })` och grena på `reason` i resultatet.

Verifiera resultatet genom att bygga projektet och köra relevanta tester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::

## `FFormModal`

### Fellistan visas inte som standard

Propen `useErrorList` är inte längre aktiv som standard.

Om du vill behålla fellistan, lägg till propen explicit:

```diff
-<f-form-modal>
+<f-form-modal use-error-list>
```

Om du redan använder `:use-error-list="false"` kan du ta bort det:

```diff
-<f-form-modal :use-error-list="false">
+<f-form-modal>
```

Om du sätter värdet dynamiskt behöver du inte ändra något.

::: details 🤖 Prompt för AI Agenter

Sök igenom applikationen efter användningar av `FFormModal` och `<f-form-modal>`.
För varje användning där `useErrorList`/`use-error-list` saknas, lägg till `use-error-list` för att behålla det tidigare standardbeteendet där fellistan visas.
Ta bort statiska `:use-error-list="false"` eftersom det nu är standardbeteendet.
Behåll dynamiska värden.

Verifiera resultatet genom att bygga projektet och köra relevanta tester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::

### Formulärsmodaler öppnas programmatiskt

Tidigare kunde en formulärsmodal ligga inbäddad i applikationens template och styras med `is-open`:

```vue static
<script setup lang="ts">
import { ref } from "vue";
import { FButton, FFormModal, FTextField } from "@fkui/vue";

interface Person {
    name: string;
}

const isOpen = ref(false);
const person = ref<Person>({ name: "" });

function onSubmit({ data }: { data: Person }): void {
    /* spara data */
}
</script>

<template>
    <f-button variant="secondary" @click="isOpen = true"> Lägg till </f-button>

    <f-form-modal
        :is-open
        :value="person"
        @submit="onSubmit"
        @close="isOpen = false"
    >
        <template #header> Lägg till person </template>
        <template #input-text-fields>
            <f-text-field v-model="person.name"> Namn </f-text-field>
        </template>
    </f-form-modal>
</template>
```

För att öppna modalen programmatiskt istället:

1. Flytta modalen till en egen komponent, till exempel `PersonFormModal.vue`.
   Komponenten tar emot objektet som propen `value` och skickar `close`-eventet vidare:

    ```vue static
    <script setup lang="ts">
    import { FFormModal, FTextField } from "@fkui/vue";

    interface Person {
        name: string;
    }

    const { value } = defineProps<{ value: Person }>();
    const emit = defineEmits<{
        close: [payload: { reason: string; data?: Person }];
    }>();
    </script>

    <template>
        <f-form-modal :value @close="(event) => emit('close', event)">
            <template #header> Lägg till person </template>
            <template #input-text-fields>
                <f-text-field v-model="value.name"> Namn </f-text-field>
            </template>
        </f-form-modal>
    </template>
    ```

2. Öppna sedan modalen med `formModal()` från {@link useModal `useModal()`}.
   Promiset löses ut med objektet när användaren skickar formuläret och avvisas om användaren avbryter:

    ```ts static
    import { type Component } from "vue";
    import { useModal } from "@fkui/vue";

    interface Person {
        name: string;
    }

    const PersonFormModal = {} as Component;

    /* --- cut above --- */
    const { formModal } = useModal();

    async function onClick(): Promise<void> {
        try {
            const person = await formModal<Person>(PersonFormModal, {
                props: { value: { name: "" } },
            });
            /* spara person */
        } catch {
            /* användaren avbröt */
        }
    }
    ```

Propen `is-open` har tagits bort från `FFormModal`.
Logik från eventen `submit` och `cancel` flyttas till platsen där `formModal()` anropas.

::: details 🤖 Prompt för AI Agenter

Sök igenom applikationen efter användningar av `FFormModal` och `<f-form-modal>` i templates, renderfunktioner och JSX där modalen styrs med `is-open`.
För varje användning:

1. Flytta `<f-form-modal>` med slottar till en ny komponent som tar emot propen `value` och vidarebefordrar `close`-eventet.
   Ta bort `is-open`.
   Flytta övriga props (till exempel `buttons`, `size`, `before-submit` och `before-validation`) till den nya komponenten eller skicka dem som props.
2. Ta bort state som styr `is-open` och öppna istället den nya komponenten med `formModal()` från `useModal()` där `is-open` tidigare sattes till `true`.
   Skicka objektet som tidigare bands till `value` som `props.value`.
3. Flytta logik från `@submit` till efter `await formModal()` och logik från `@cancel` till ett `catch`-block.

Om komponenten redan öppnas med `formModal()` eller `openModal()`, ta endast bort `is-open`.

Verifiera resultatet genom att bygga projektet och köra relevanta tester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::

## `FCrudDataset`

{@link FCrudDataset `FCrudDataset`} öppnar inte längre några modaler själv.
Istället anropas `onCreate`, `onUpdate` och `onDelete` med en callback `commit` som applikationen anropar när åtgärden ska genomföras.
Applikationen ansvarar för att öppna modaler, till exempel med {@link useModal `formModal()` och `confirmModal()`}.

Följande har tagits bort:

- Slottarna `#add`, `#modify` och `#delete`.
- Propparna `beforeCreate`, `beforeSubmit`, `beforeValidation`, `onCancel`, `addNewModalHeader`, `modifyModalHeader`, `deleteModalHeader` och `formModalSize`.
  Motsvarande värden skickas istället direkt till modalerna.
- Eventen `created`, `updated` och `deleted`.
  Applikationen vet själv när den anropar `commit`.
- Enumen `Operation` (`ADD`, `DELETE`, `MODIFY`, `NONE`).
  Använd istället de åtgärdsspecifika callbackarna `onCreate`, `onUpdate` och `onDelete`, eftersom varje callback redan motsvarar en åtgärd.
- Textnycklarna för modalernas rubriker och knappar (`fkui.crud-dataset.modal.*`).
  Det finns inga standardtexter längre, så applikationen behöver själv ange knapptexterna.
  För samma beteende som tidigare: "Lägg till" och "Avbryt" när en rad läggs till, "Spara" och "Avbryt" när en rad ändras samt "Ja, ta bort" och "Nej, avbryt" när en rad tas bort.
- Metoderna `cancelButton()`, `confirmButton()` och egenskapen `form` från `FCrudDatasetPageObject` samt `cancelButton()` och `confirmButton()` från `FCrudDatasetSelectors`.
  Använd `FModalPageObject` eller `FModalSelectors` istället.
- `ActivateItemInjected()` och typerna `ActivateItemInterface` och `ActivateItemCallback`.
  En egen komponent som presenterar raderna använder istället `useCrudDatasetPresenter()` med `afterCreate`, `handleDelete` och `nestedKey`.
  `handleDelete(item, commit)` ersätter `registerCallbackBeforeItemDelete` och måste anropa `commit()` synkront.

Knappen "Lägg till ny" visas när `onCreate` är satt (tidigare när slotten `#add` fanns).

Innehållet kan läggas direkt i `FCrudDataset`, `<template #default>` behövs inte längre.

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
+<f-crud-dataset v-model="rows" :on-create :on-delete>
+    ...
+</f-crud-dataset>
```

```ts static
import { useModal } from "@fkui/vue";
import {
    type FCrudDatasetCommitCreate,
    type FCrudDatasetCommitDelete,
} from "@fkui/vue";

interface Row {
    name: string;
}

const MyRowModal = { template: "<div></div>" };

const { formModal, confirmModal } = useModal();

/* --- cut above --- */
function save(row: Row): void {
    // save implementation
}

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

Innehållet från slottarna `#add` och `#modify` flyttas till en egen modalkomponent baserad på `FFormModal` (se {@link migrating-to-v7-vue#formularsmodaler_oppnas_programmatiskt Formulärsmodaler öppnas programmatiskt}).
`onUpdate` får en kopia av objektet, så originalet lämnas orört om användaren avbryter.
Skicka det ändrade objektet till `commit()`.

Modalkomponenten renderas i en separat Vue-applikation (som alla modaler som öppnas med `openModal()`, `formModal()` och `confirmModal()`).
Komponenter som tidigare låg i slottarna och använder `inject()` för att hämta värden som tillhandahålls (`provide()`) av en komponent ovanför `FCrudDataset` behöver istället få värdena som props.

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

## `FSortFilterDataset`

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

### Ny lista med befintliga rader räknas som redigering

Tidigare sorterades och filtrerades listan om varje gång `data` sattes till en ny lista.
Nu räknas en ny lista som innehåller någon av de tidigare raderna som en redigering, på samma sätt som när raderna ändras direkt i listan:

- Nya rader läggs till sist i stället för att sorteras in.
- Raderna filtreras inte om.
- Sökningen och markerade rader i tabellen behålls, tidigare tömdes de.
- Sorteringslistan återställs till "Välj" eftersom listan inte längre är sorterad.

Det gäller till exempel uppdateringar från {@link FCrudDataset datamängdredigeraren}.

Om den nya listan inte innehåller någon av de tidigare raderna, till exempel när data hämtas på nytt från servern, sorteras och filtreras listan om som tidigare.

I de flesta fall behöver du inte ändra något.
Användaren sorterar om genom att välja sortering igen och filtrerar om genom att ändra sökningen.
Om applikationen ändå måste sortera om direkt kan du ersätta listan med nya objekt, till exempel `items.value = items.value.map((it) => ({ ...it }))`.
Då töms även sökningen och de markerade raderna.

Läs mer om {@link FSortFilterDataset#redigering_av_innehall redigering av innehåll}.

::: details 🤖 Prompt för AI Agenter

Leta upp användningar av `FSortFilterDataset` där `data` sätts till en ny lista som innehåller befintliga rader, till exempel med spread, `filter()`, `map()` som returnerar samma objekt eller via `FCrudDataset`.
Ändra ingenting om koden inte förutsätter att listan sorteras eller filtreras om, eller att sökningen töms, efter ändringen.
Om koden förutsätter det, rapportera platsen till utvecklaren i stället för att ändra beteendet.

Verifiera resultatet genom att bygga projektet och köra enhetstester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::

## `getLegacyInternalKey()`

Använd `findItemIdentifier()` om objektet kan sakna en identifierare, eller `getItemIdentifier()` om identifieraren är garanterad att finnas, istället för att hämta ut nyckeln.

```diff
-const key = getLegacyInternalKey();
-const id = myObj[key];
+const id = getItemIdentifier(myObj);
```

::: details 🤖 Prompt för AI Agenter

För varje användning av funktionen `getLegacyInternalKey()`, ersätt med `findItemIdentifier()` om objektet kan sakna en identifierare, annars `getItemIdentifier()`.
Funktionen `getLegacyInternalKey()` är borttagen och returnerade en unik nyckel för att slå upp en identifierare i ett objekt medans `findItemIdentifier()`/`getItemIdentifier()` returnerar identifieraren direkt.

Verifiera resultatet genom att bygga projektet och köra enhetstester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::

## `TableScroll`

`FDataTable` och `FInteractiveTable` stödjer inte längre `TableScroll.VERTICAL` och `TableScroll.BOTH`.

```diff
 <f-interactive-table
   :rows
-  :scroll="TableScroll.VERTICAL"
 ></f-interactive-table>
```

Vi rekommenderar att undvika vertikal scroll, behöver du trots allt det så behöver det implementeras i applikationen.

::: warning

Tänk på att scrollbara ytor måste gå att tangentbordsnavigera för att vara tillgängliga.

:::

::: details 🤖 Prompt för AI Agenter

Summera för användaren vilka förekomster av `TableScroll.VERTICAL` och `TableScroll.BOTH` som förekommer i applikationen.
Per rekommendation från designsystemet föreslå att för `TableScroll.VERTICAL` ta bort användning och för `TableScroll.BOTH` ersätta med `TableScroll.HORIZONTAL`.
Gör inga ändringar förrän användaren bekräftat vilka åtgärder som ska göras.

Verifiera resultatet genom att bygga projektet och köra enhetstester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::

## `IPopup`

Fokushantering är inte längre aktiv som standard i `IPopup`.
Om popup tidigare använde standardbeteendet, lägg till `focus` för att fortsätta flytta fokus till det första tabbningsbara elementet när popup öppnas och återställa fokus när den stängs:

```diff
-<i-popup :is-open :anchor>
+<i-popup :is-open :anchor focus>
```

`set-focus`- och `focus-element`-proparna är borttagna och ersätts av en gemensam `focus`-prop.
Ta bort `:set-focus="false"` eftersom avstängd fokushantering nu är standard, och ersätt `:set-focus="true"` med `focus`.
Ett dynamiskt värde för `set-focus` kan istället skickas till `focus`:

```diff
-<i-popup :is-open :anchor :set-focus="shouldSetFocus">
+<i-popup :is-open :anchor :focus="shouldSetFocus">
```

Om du använder `focus-element`, skicka funktionen till `focus` istället:

```diff
-<i-popup :is-open :anchor :focus-element="getFocusElement">
+<i-popup :is-open :anchor :focus="getFocusElement">
```

Om båda propar används kan du flytta villkoret till en funktion som returnerar `null` när fokus inte ska flyttas.
Exemplet utgår från att `shouldSetFocus` är en Vue-ref:

```ts
import { ref } from "vue";

declare function getFocusElement(): HTMLElement;

const shouldSetFocus = ref(false);

/* --- cut above --- */

function getPopupFocusElement(): HTMLElement | null {
    return shouldSetFocus.value ? getFocusElement() : null;
}
```

```diff
-<i-popup :is-open :anchor :set-focus="shouldSetFocus" :focus-element="getFocusElement">
+<i-popup :is-open :anchor :focus="getPopupFocusElement">
```

Du kan också använda ett beräknat värde som returnerar elementet eller `null` och skicka en funktion som returnerar det värdet till `focus`.
Se då till att det beräknade värdets beroenden är reaktiva.

Om funktionen returnerar `null` flyttas inte fokus och det återställs inte heller när popup stängs.
Om funktionen returnerar ett element flyttas fokus dit och återställs när popup stängs.

`keyboard-trap`-propen är inte aktiv som standard längre.
Om du tidigare använde standardvärdet, lägg till `keyboard-trap` för att fortsätta hålla tabbfokus inom popupen.
Detta gäller även om du hade stängt av fokushanteringen med `:set-focus="false"`.
Behåll dynamiska värden för `keyboard-trap` och låt den vara avstängd där den tidigare var `false`.

```diff
-<i-popup :is-open :anchor>
+<i-popup :is-open :anchor keyboard-trap>
```

```diff
-<i-popup :is-open :anchor :keyboard-trap="false">
+<i-popup :is-open :anchor>
```

::: details 🤖 Prompt för AI Agenter

Sök igenom applikationens användningar av `IPopup` och `<i-popup>`, inklusive renderfunktioner och JSX.
Migrera `setFocus`/`set-focus` och `focusElement`/`focus-element` till den nya propen `focus` utan att ändra komponentimplementationen.

För användningar utan någon av de gamla fokuspropsen, lägg till `focus` för att behålla det tidigare standardbeteendet.
Ta bort statiska `:set-focus="false"`-bindningar och eventuell `focus-element` på samma användning eftersom fokus då inte ska hanteras.
Ersätt ett aktivt `set-focus` utan `focus-element` med `focus` och överför dynamiska booleska värden till `focus`.
Ersätt `focus-element` med `focus` när fokushantering är aktiv.
Om `set-focus` är dynamisk och `focus-element` används, använd en funktion som returnerar fokusmålet när fokus ska hanteras och annars `null`, eller ett reaktivt beräknat värde som funktionen returnerar.
Kontrollera även om en dynamisk `focus-element` kan saknas och bevara i så fall tidigare fallback till det första tabbningsbara elementet när fokushantering är aktiv.
Lägg till `keyboard-trap` där den tidigare var utelämnad, även när `set-focus` var `false`.
Behåll dynamiska värden och låt `keyboard-trap` vara avstängd där den tidigare var `false`.

Kontrollera särskilt funktioner som kan returnera `null` eller popup-fönster utan tabbningsbara element.
I version 7 återställs inte fokus i dessa fall; uppmärksamma användaren på beteendeförändringen och undersök om applikationen behöver egen fokushantering.

Verifiera resultatet genom att bygga projektet och köra relevanta tester, inklusive tester för fokus när popup öppnas och stängs.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::

## FWizard

I version 7 är initialt fokus på det första steget avstängt som standard.

Om du vill att det första steget ska få fokus när guiden öppnas, lägg till `focus-initial-step`:

```diff
-<f-wizard header-tag="h2">
+<f-wizard header-tag="h2" focus-initial-step>
    <!-- guidesteg -->
</f-wizard>
```

Om du inte vill att det första steget ska få fokus när guiden öppnas behöver du inte längre lägga till någon fokusprop.
Ta bort `disable-initial-focus` från befintlig kod om den används, den finns inte längre i version 7.

## `FWizardStep`

Propen `useErrorList` är inte längre aktiv som standard.

Om du vill behålla fellistan, lägg till propen explicit:

```diff
-<f-wizard-step key="step1" title="Steg 1">
+<f-wizard-step key="step1" title="Steg 1" use-error-list>
    <!-- innehåll -->
</f-wizard-step>
```

Om du redan använder `:use-error-list="false"` kan du ta bort det:

```diff
-<f-wizard-step key="step1" title="Steg 1" :use-error-list="false">
+<f-wizard-step key="step1" title="Steg 1">
    <!-- innehåll -->
</f-wizard-step>
```

Om du sätter värdet dynamiskt behöver du inte ändra något.

::: details 🤖 Prompt för AI Agenter

Sök igenom applikationen efter användningar av `FWizardStep` och `<f-wizard-step>`.
För varje användning där `useErrorList`/`use-error-list` saknas, lägg till `use-error-list` för att behålla det tidigare standardbeteendet där fellistan visas.
Ta bort statiska `:use-error-list="false"` eftersom det nu är standardbeteendet.
Behåll dynamiska värden.

Verifiera resultatet genom att bygga projektet och köra relevanta tester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::
