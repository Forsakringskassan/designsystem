---
title: debounce() function
short-title: debounce()
name: debounce
layout: api.function
---

Skapar en funktion som fördröjer anrop till `func` tills den inte har anropats på `delay` millisekunder.
Används vanligtvis tillsammans med exempelvis `resize`, `scroll`, `input` eller `ResizeObserver` för att undvika att tunga beräkningar körs för ofta.

## Syntax

```ts nocompile nolint
function debounce(func, delay, options);
```

### Parametrar

`func: (...args: TArgs) => TReturn`
: Funktion som ska anropas.
Anropas med `this` och argument från det senaste anropet.

`delay: number`
: Fördröjning i millisekunder.

`options: DebounceOptions` {@optional}
: Inställningar.

    `immediate: boolean` {@optional}
    : Om aktiv anropas `func` direkt vid första anropet istället för efter fördröjningen.
    Efterföljande anrop ignoreras tills fördröjningen har passerat utan nya anrop.
    Default: `false`.

    `signal: AbortSignal` {@optional}
    : Signal för att avbryta funktionen.
    När signalen avbryts rensas eventuellt väntande anrop och alla efterföljande anrop ignoreras.

::: warning Deprekerad syntax

Tidigare togs `immediate` som tredje parameter direkt, `debounce(func, delay, true)`.
Den syntaxen fungerar fortfarande men är markerad som föråldrad, använd `debounce(func, delay, { immediate: true })` istället.

:::

### Returvärde

En ny funktion som tar samma argument som `func`.

## Exempel

Anropa `onResize` först när fönstret inte har ändrat storlek på 100 ms:

```ts
import { debounce } from "@fkui/logic";

function onResize(): void {
    /* tung beräkning */
}

window.addEventListener("resize", debounce(onResize, 100));
```

Anropa `onResize` direkt och sedan inte igen förrän fönstret inte har ändrat storlek på 100 ms:

```ts
import { debounce } from "@fkui/logic";

function onResize(): void {
    /* tung beräkning */
}

window.addEventListener("resize", debounce(onResize, 100, { immediate: true }));
```

### Avbryta

Använd en [`AbortController`][mdn-abortcontroller] för att avbryta väntande anrop, exempelvis när en komponent avmonteras.
Utan detta kan `func` anropas efter att komponenten har avmonterats.

```ts
import { debounce } from "@fkui/logic";

function onResize(): void {
    /* tung beräkning */
}

const controller = new AbortController();
const onResizeDebounced = debounce(onResize, 100, {
    signal: controller.signal,
});

onResizeDebounced();

/* avbryter väntande anrop, efterföljande anrop ignoreras */
controller.abort();
```

Samma signal kan även användas för att ta bort händelselyssnare:

```vue static
<script setup lang="ts">
import { onUnmounted } from "vue";
import { debounce } from "@fkui/logic";

const controller = new AbortController();
const { signal } = controller;

function onResize(): void {
    /* tung beräkning */
}

window.addEventListener("resize", debounce(onResize, 100, { signal }), {
    signal,
});

onUnmounted(() => {
    controller.abort();
});
</script>
```

[mdn-abortcontroller]: https://developer.mozilla.org/en-US/docs/Web/API/AbortController
