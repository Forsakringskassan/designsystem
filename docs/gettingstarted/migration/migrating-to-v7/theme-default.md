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

## @fkui/theme-default

Det här påverkar dig som använder `@fkui/theme-default` direkt.

Temat läses inte längre in automatiskt när du importerar `@fkui/theme-default`.
Du väljer själv var och hur temat används.
Det gör att applikationen kan styra vilket tema som gäller, till exempel för både ljust och mörkt läge.

Tidigare räckte det att använda `@use "@fkui/theme-default"` i Sass för att indirekt lägga det ljusa temats CSS-variabler globalt i din applikation.
Det sker inte längre.

För att använda det ljusa temat på hela sidan med Sass, använd mixinen `theme.light`:

```scss
@use "@fkui/theme-default" as theme;

:root {
    @include theme.light;
}

/* Begränsa temats CSS-variabler till den här delen av sidan */
.my-scope {
    @include theme.light;
}
```

Du kan också importera CSS-filen från applikationens JavaScript:

```js
import "@fkui/theme-default/theme-light";
```

Läs mer om hur du använder standardtemat i [dokumentationen för `@fkui/theme-default`](https://github.com/Forsakringskassan/designsystem/tree/main/packages/theme-default).
