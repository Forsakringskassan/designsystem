---
title: "Version 7 migreringsguide: @fkui/design"
short-title: "@fkui/design"
name: migrating-to-v7-@fkui/design
layout: article
---

## Diskret knapp

Om du redan använder {@link component:FButton FButton} påverkas du inte av ändringen.

Klasserna `button--text`, `button--text--black`, `button--discrete` och `button--discrete--black` är borttagna.
De var redan deprekerade och har ersatts av klasserna för tertiär knapp.
Då finns det bara en variant av tertiär knapp.

Byt ut klasserna mot den ersättande klassen.
Om möjligt rekommenderar vi att du använder `FButton` istället för egna knappar med dessa klasser.

- `button--text` ersätts med `button--tertiary`
- `button--text--black` ersätts med `button--tertiary--muted`
- `button--discrete` ersätts med `button--tertiary`
- `button--discrete--black` ersätts med `button--tertiary--muted`

Efter migreringen har knapparna lite rundade kanter och en `min-width`.
Kontrollera om detta behöver överskrivas i din applikation.

::: details 🤖 Prompt för AI Agenter

Sök efter `button--discrete--black`, `button--discrete`, `button--text--black` och `button--text`.
Ersätt dem enligt följande:

- `button--discrete--black` och `button--text--black` med `button--tertiary--muted`.
- `button--discrete` och `button--text` med `button--tertiary`.

Föreslå `FButton` för egna knappar när det passar, men ändra dem inte.
Be användaren granska de ändrade knapparna visuellt.

Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::

## Förkompilerad CSS

Ändringen gäller dig som använder FKUI:s förkompilerade CSS-fil (`fkui.min.css`).
Om du däremot använder Sass och importerar temat före `@fkui/design` påverkas du inte av ändringen.

I version 7 innehåller den förkompilerade CSS-filen från `@fkui/design` inte längre något standardtema.
Tidigare räckte det att ladda in filen för att använda FKUI:s ramverk.
Nu behöver du även ladda in ett tema för att komponenterna ska få korrekt utseende.

Ändringen görs eftersom den förkompilerade CSS-filen tidigare bara utgick från det ljusa temat.

Nu används i stället det tema som applikationen explicit har laddat.

Instruktioner för hur du laddar in FKUI:s CSS och tema finns på sidan {@link getting-started-application Ta fram applikation}.
