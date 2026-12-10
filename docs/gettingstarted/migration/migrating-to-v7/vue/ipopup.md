---
title: "Version 7 migreringsguide: IPopup"
short-title: "IPopup"
name: migrating-to-v7-IPopup
layout: article
---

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

Sök efter `IPopup` och `<i-popup>` i applikationen.
Uppdatera användningarna utan att ändra komponentimplementationen:

- Ersätt `setFocus`/`set-focus` och `focusElement`/`focus-element` med `focus`.
  Bevara dynamiska värden.
  Om båda gamla props används, låt `focus` returnera fokusmålet när fokus ska flyttas och annars `null`.
- Om inga gamla fokusprops finns, lägg till `focus`.
  Ta bort statisk `:set-focus="false"` och tillhörande `focus-element`.
- Bevara fallbacken till första tabbfokuserbara elementet om ett dynamiskt fokusmål saknas.
- Lägg till `keyboard-trap` där den tidigare utelämnades.
  Bevara dynamiska värden och tidigare `false`-värden.
- Rapportera funktioner som kan returnera `null` och popup-fönster utan tabbfokuserbara element.
  I de fallen återställs inte fokus i version 7; föreslå egen fokushantering vid behov.

Be användaren kontrollera fokus och tangentbordsfälla visuellt och med tangentbordet.
Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::
