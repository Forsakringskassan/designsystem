---
title: Flikar
status: Experimentell
layout: component
component:
    - XTabs
    - XTab
---

```import
XTabsExample.vue
```

§§§ Översikt

## Design

Flikar används för att dela upp ett innehåll i delar för att få ett konsist och lättläst innehåll.

Vid användning:

- Ha minst två flikar
- Försök hålla flik-rubrikerna korta.

§§§ Kod

## För utvecklare

Flikar består av `XTabs` och `XTab`.
För att skapa en flik används `XTab` inuti en `XTabs`.
Innehållet i `XTab` blir flikens innehåll och kan vara vilken html som helst.
`title` props:en på `XTab` blir flikens namn.

```html static
<x-tabs>
    <x-tab title="Tab 1 titel"> Tab 1 innehåll </x-tab>
    <x-tab title="Tab 2 titel"> Tab 2 innehåll </x-tab>
</x-tabs>
```

§§§ API

## Props, Events & Slots

### XTabs

:::api
vue:XTabs
:::

### XTab

:::api
vue:XTab
:::

§§§
