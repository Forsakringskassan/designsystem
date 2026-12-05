---
title: "Version 7 migreringsguide: @fkui/theme-default"
short-title: "@fkui/theme-default"
name: migrating-to-v7-theme-default
layout: article
---

## Ny färgpalett

Vi har ersatt den tidigare färgpaletten med en ny palett som har andra nyanser i färgskalorna.
Paletten är anpassad för både ljust och mörkt tema och består av CSS-variabler i stället för Sass-variabler.

Om du använder Sass-variabler från den tidigare färgpaletten i `@fkui/theme-default` behöver du byta till CSS-variabler.

De tidigare Sass-variablerna hade prefixet `$palette-color-`.
Palettens CSS-variabler har prefixet `--fkds-palette-color-`.

Om du använder en palettfärg direkt i en CSS-egenskap kan du byta ut Sass-variabeln mot en referens till den nya paletten.
Här ersätts FK-Black 100 med Neutral 900.

```diff
-@use "@fkui/theme-default/src/palette-variables" as *;
-
 .my-component {
-    color: $palette-color-fk-black-100;
+    color: var(--fkds-palette-color-neutral-900);
 }
```

Se fler förslag i {@link migrating-to-v7-color-palette Mappning av palettfärger}.

### Byt till semantiska färgvariabler när det är möjligt

Välj en variabel som beskriver hur färgen används i din applikation.
Använd till exempel en textvariabel för `color` och en bakgrundsvariabel för `background-color`.

Om du använder FK-Black 100 för vanlig text kan du byta till `--fkds-color-text-primary`.

```css
.my-component {
    color: var(--fkds-color-text-primary);
}
```

I det ljusa temat blir texten mörk och i det mörka temat blir den ljus.
Om temat senare byter nyans för vanlig text kan du fortsätta använda samma variabel.

I {@link colors#semantiska_farger Semantiska färger} kan du söka efter en färgvariabel och se vilken färg den har i ljust och mörkt tema.

## Användning utav temat

Det här påverkar dig som använder `@fkui/theme-default` i din applikation.

Temat läses inte längre in automatiskt när du importerar paketet.
Du väljer själv var och hur det ska användas med specifika mixiner.

Om du tidigare använde `@use "@fkui/theme-default"` i Sass lades det ljusa temats CSS-variabler automatiskt till globalt i applikationen.
Det fanns även möjlighet att förhindra att det lades in globalt genom att passa in `$global: false`.
I version 7 är `$global`-parametern borttagen så den ska inte längre användas:

```diff
-@use "@fkui/theme-default" as theme with (
-    $global: false
-);
+@use "@fkui/theme-default" as theme;
```

### Aktivera temat med mixiner

För att aktivera det ljusa temat på hela sidan med Sass, använd mixinen `theme.light`:

```scss
@use "@fkui/theme-default" as theme;

:root {
    @include theme.light;
}

/* Begränsa temats CSS-variabler till en specifik del av sidan */
.my-scope {
    @include theme.light;
}
```

Du kan också importera CSS-filen från applikationens JavaScript:

```js
import "@fkui/theme-default/theme-light";
```

Läs mer om hur du använder standardtemat i [dokumentationen för `@fkui/theme-default`](https://github.com/Forsakringskassan/designsystem/tree/main/packages/theme-default).
