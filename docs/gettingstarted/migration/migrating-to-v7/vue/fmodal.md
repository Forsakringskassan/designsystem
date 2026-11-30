---
title: "Version 7 migreringsguide: FModal"
short-title: "FModal"
name: migrating-to-v7-FModal
layout: article
---

## Modaler öppnas programmatiskt

Modaler kan inte längre ligga inbäddade i en template och styras med `is-open`.
Du öppnar dem i stället programmatiskt med `openModal()`, och varje modal är en egen Vue-komponent.
Ändringen ger ett enklare och stabilare API.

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

## `is-open` har tagits bort

Propen `is-open` är borttagen från `FModal`, eftersom modaler nu öppnas programmatiskt (se även {@link migrating-to-v7-FConfirmModal#bekraftelsemodaler_oppnas_programmatiskt `FConfirmModal`} och {@link migrating-to-v7-FFormModal#formularsmodaler_oppnas_programmatiskt `FFormModal`}).
En modal är alltid öppen när den renderas och stängs genom att den tas bort (vilket `openModal()` gör när `close`-eventet skickas).

```diff
-<f-modal :is-open></f-modal>
+<f-modal></f-modal>
```

## `size="fullscreen"` har tagits bort

Värdet `fullscreen` för propen `size` är borttaget.
Det var ett deprekerat alias för `fullwidth`, som gör samma sak.

```diff
 const { openModal } = useModal();
 const modal = openModal(FModal, {
-    size: "fullscreen",
+    size: "fullwidth",
 });
```

## Migrering

::: details 🤖 Prompt för AI Agenter

Sök efter `FModal` och `<f-modal>` i applikationen.
Migrera användningarna som ligger i en template och styrs med `is-open`:

- Flytta modalen och dess slotinnehåll till en egen komponent.
  Ta bort `is-open`, ta emot eventuell data som props och skicka vidare `close`-eventet.
- Om modalen använder `inject()`, skicka värdena som props eftersom modalen renderas i en separat Vue-applikation.
- Ta bort modal och state från den ursprungliga komponenten.
  Ersätt öppning med `true` med `await openModal(MyModal, { props })` från `useModal()`; stängning hanteras av `close`-eventet.
- Ta bort `is-open` från övriga `FModal`-användningar. Ändra inte modaler som redan öppnas med `openModal()`.
- Ersätt statiskt `size: "fullscreen"` med `size: "fullwidth"` i `openModal()`, `confirmModal()`, `formModal()` och på `FModal`, `FConfirmModal` och `FFormModal`.
  Behåll dynamiska värden och andra storlekar.

Be användaren granska de migrerade modalernas innehåll och storlek visuellt.
Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::
