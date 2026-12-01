---
title: "Version 7 migreringsguide: FFormModal"
short-title: "FFormModal"
name: migrating-to-v7-FFormModal
layout: article
---

## Fellistan visas inte som standard

Propen `useErrorList` är inte längre aktiv som standard.
Du väljer själv om fellistan ska visas.
Samma ändring gäller för {@link migrating-to-v7-FValidationForm FValidationForm} och {@link migrating-to-v7-FWizard#fwizardstep FWizardStep}.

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

## Formulärsmodaler öppnas programmatiskt

Formulärsmodaler kan inte längre ligga inbäddade i en template och styras med `is-open`.
Du öppnar dem i stället programmatiskt med `formModal()`.
Det är samma ändring som för {@link migrating-to-v7-FModal#modaler_oppnas_programmatiskt alla andra modaler} och ger ett enklare och stabilare API.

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
