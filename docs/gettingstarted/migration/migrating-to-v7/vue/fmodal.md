---
title: "Version 7 migreringsguide: FModal"
short-title: "FModal"
name: migrating-to-v7-FModal
layout: article
---

## Modaler öppnas programmatiskt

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

## `is-open` har tagits bort

Propen `is-open` har tagits bort från `FModal` (se även {@link migrating-to-v7-FConfirmModal#bekraftelsemodaler_oppnas_programmatiskt `FConfirmModal`} och {@link migrating-to-v7-FFormModal#formularsmodaler_oppnas_programmatiskt `FFormModal`}).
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
