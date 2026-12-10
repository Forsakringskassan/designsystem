---
title: "Version 7 migreringsguide: FConfirmModal"
short-title: "FConfirmModal"
name: migrating-to-v7-FConfirmModal
layout: article
---

## Bekräftelsemodaler öppnas programmatiskt

Bekräftelsemodaler kan inte längre ligga inbäddade i en template och styras med `is-open`.
Du öppnar dem i stället programmatiskt med `confirmModal()` eller `openModal()`.
Det är samma ändring som för {@link migrating-to-v7-FModal#modaler_oppnas_programmatiskt alla andra modaler} och ger ett enklare och stabilare API.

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

## Migrera steg för steg

Följ stegen för varje användning av `FConfirmModal`.

### Steg 1: Ta bort modalen från templaten

Ta bort `<f-confirm-modal>` från templaten.
Ta också bort state som styr `is-open`.

### Steg 2: Öppna modalen med `confirmModal()`

Använd `confirmModal()` från {@link useModal `useModal()`} där du tidigare satte `is-open` till `true`.
Du behöver ingen egen komponent.
`confirmModal()` returnerar ett promise som löses ut med `true` om användaren bekräftar och `false` annars.

- Använd `heading` och `content` som rubrik och brödtext.
- Använd knapptexterna som `confirm` och `dismiss`.
- Flytta logik från `@confirm` till grenen där resultatet är `true`.
- Flytta logik från `@dismiss` till grenen där resultatet är `false`.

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

### Steg 3: Egna knappar eller andra props

Gör det här steget bara om du använder egna knappar (propen `buttons`) eller andra props än rubrik och brödtext.

Öppna då `FConfirmModal` med `openModal()` i stället för `confirmModal()`.
Promiset löses ut med ett objekt där `reason` är eventet för knappen som användaren klickade på.
Grena på `reason` i stället för på `true` och `false`.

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
Kontrollera att inga användningar har kvar propen.

::: details 🤖 Prompt för AI Agenter

Sök efter `FConfirmModal` och `<f-confirm-modal>` i applikationen.
Migrera användningarna som styrs med `is-open`:

- Ta bort modalen ur templaten och ta bort state som styr `is-open`.
- Använd `confirmModal()` från `useModal()` för två standardknappar.
  Skicka `heading`, `content`, `confirm` och `dismiss`; flytta bekräftelse- och avbrytningslogik till grenarna för `true` respektive `false`.
- Om modalen har egna knappar, egna knappevent eller andra props, använd `openModal(FConfirmModal, { props })` och hantera resultatets `reason`.

Be användaren granska modalens innehåll och knappar visuellt.
Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::
