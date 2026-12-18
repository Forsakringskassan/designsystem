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

Paketet har inte längre någon standardexport som läser in temat automatiskt.

### Sass

Tidigare lade `@use "@fkui/theme-default"` automatiskt till det ljusa temats CSS-variabler globalt.
Nu måste du själv aktivera temat med specifika Sass mixins:

```scss
@use "@fkui/theme-default" as theme;

:root {
    @include theme.light;
}
```

Om du tidigare angav `$global: false` för att förhindra att temat lades till globalt behöver du bara ta bort parametern, eftersom det nu är standardbeteendet:

```diff
-@use "@fkui/theme-default" as theme with (
-    $global: false
-);
+@use "@fkui/theme-default" as theme;
```

### CSS

Tidigare läste `import "@fkui/theme-default"` in det ljusa temat som standard.
Nu måste du ange vilket tema du vill använda:

- `@fkui/theme-default/theme-light`: ljust tema.
- `@fkui/theme-default/theme-dark`: mörkt tema.
- `@fkui/theme-default/theme-auto`: ljust eller mörkt tema utifrån användarens systeminställning.

```diff
-import "@fkui/theme-default";
+import "@fkui/theme-default/theme-light";
```

Läs mer i {@link getting-started-application#satt_valt_tema_for_applikation Sätt valt tema för applikation}.
