---
title: "Version 7 migreringsguide: FConfirmModal"
short-title: "FConfirmModal"
name: migrating-to-v7-FConfirmModal
layout: article
---

## Bekräftelsemodaler öppnas programmatiskt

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
