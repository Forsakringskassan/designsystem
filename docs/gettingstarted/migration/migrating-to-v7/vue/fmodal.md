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

::: details 🤖 Prompt för AI Agenter

Sök igenom applikationen efter `FModal` och `<f-modal>` i templates, renderfunktioner och JSX där modalen ligger direkt i en template.

För varje användning:

1. Skapa en ny komponent, till exempel `MyModal.vue`, och flytta hela `<f-modal>` med dess slottar dit.
2. I den nya komponenten:
    - Ta bort propen `is-open`.
    - Deklarera eventet `close` med `defineEmits` och skicka vidare `@close` från `FModal`.
    - Om modalen behöver data, ta emot den som props.
3. Ta bort `<f-modal>` och state som styr `is-open` från den ursprungliga komponenten.
4. Där `is-open` tidigare sattes till `true`, öppna modalen med `openModal(MyModal, { props })` från `useModal()`.
5. Där `is-open` tidigare sattes till `false`, behövs inget längre.
   Modalen stängs när komponenten skickar `close`.
6. Använder modalen `inject()` för värden från en komponent ovanför, skicka värdena som props i stället.
   Modalen renderas i en separat Vue-applikation.
7. Om komponenten redan öppnas med `openModal()`, ändra ingenting.

Verifiera resultatet genom att bygga projektet och köra relevanta tester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::

## `is-open` har tagits bort

Propen `is-open` är borttagen från `FModal`, eftersom modaler nu öppnas programmatiskt (se även {@link migrating-to-v7-FConfirmModal#bekraftelsemodaler_oppnas_programmatiskt `FConfirmModal`} och {@link migrating-to-v7-FFormModal#formularsmodaler_oppnas_programmatiskt `FFormModal`}).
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

Värdet `fullscreen` för propen `size` är borttaget.
Det var ett deprekerat alias för `fullwidth`, som gör samma sak.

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
