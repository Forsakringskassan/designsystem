---
title: Färger
layout: article
search:
    terms:
        - semantiska
        - färgpalett
---

Färgpaletten innehåller nyanserna som används i ljust och mörkt tema.
En semantisk färgvariabel beskriver vad färgen används till, och temat bestämmer vilken nyans som visas.

## Semantiska färger

När du använder FKUI:s komponenter följer färgerna automatiskt temat.

När du utformar en egen komponent eller skriver egen CSS kan du i första hand använda en semantisk färgvariabel.
För vanlig text kan du till exempel använda `color: var(--fkds-color-text-primary)`.

Om FKUI saknar en färgvariabel för ditt användningsområde kan du definiera en egen semantisk färgvariabel i applikationen.
Välj nyanser ur paletten och kontrollera kontrasten där färgen används, både i ljust och i mörkt tema.

I tabellen kan du söka efter en semantisk färgvariabel och jämföra dess färg i de båda temana.

```import nomarkup borderless
SemanticVariables.vue
```

## Färgpaletten

Standardpaletten består av färgskalorna Neutral, Blue, Green, Yellow och Red.
Blue och Green bygger på färger från Försäkringskassans grafiska profil.
De övriga färgskalorna är anpassade till Blue och Green så att palettens färger fungerar väl tillsammans.

I tabellerna hittar du CSS-variabeln och hexvärdet för varje nyans.

```import nomarkup borderless
PaletteList.vue
```
