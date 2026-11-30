---
title: "Version 7 migreringsguide"
short-title: "Sammanfattning"
name: migrating-to-v7
sortorder: 1
layout: article
---

Den här guiden hjälper dig att migrera din applikation från v6 till v7.

På den här sidan finns en sammanställning över de brytande ändringar som du behöver hantera för din applikation.
Här finns även en översikt över andra ändringar i releasen som inte är brytande.

Observera att vi förutsätter att du redan har version 6 i din applikation innan du migrerar upp till version 7.

Rekommenderad toolchain är:

- Vite
- Vitest
- Cypress
- Cloneman för livscykelhantering

## Modal

Modaler har ändrats från ett template-baserat till ett programmatiskt API.
Varje modal måste numera ligga i en egen Vue-komponent.

Ändringen görs för att ge ett stabilare och enklare API.

Se hur du {@link migrating-to-v7-FModal#modaler_oppnas_programmatiskt öppnar modaler programmatiskt}.

## Valbar funktionalitet

Tidigare har vissa funktioner som {@link migrating-to-v7-FValidationForm automatiska felmeddelandelistor i formulär}, {@link migrating-to-v7-FSortFilterDataset sorteringslistor} och {@link migrating-to-v7-IPopup fokusstyrning i popup-rutor} varit påslagna som standard.

Till skillnad från tidigare, då vissa funktioner ingick som standard oavsett behov, måste utvecklare nu aktivt välja att slå på dem när det behövs.

## Ny färgpalett

Vi inför en ny färgpalett med fler nyanser i färgskalorna.
Paletten är anpassad för både ljust och mörkt tema och består av CSS-variabler i stället för Sass-variabler.

Om du använder Sass-variabler från den tidigare paletten behöver du {@link migrating-to-v7-theme-default#ny_fargpalett byta till CSS-variabler}.
På sidan {@link migrating-to-v7-color-palette Mappning av palettfärger} finns förslag på ersättare.

## ESM Only

ESM (ECMAScript Modules) är JavaScripts standardformat för moduler och använder `import` och `export`.
I version 7 exponerar FKUI-paketen sina JavaScript-ingångar som ESM.
CommonJS-ingångar via `require()` stöds inte längre som ett publikt sätt att ladda paketen.
Det gör att paketen följer det standardformat som verktyg som Vite och Vitest utgår från.

Om applikationen använder Vite behöver du normalt inte ändra någon Vite-konfiguration.
Importera FKUI-paketen med `import` i applikationskoden, precis som tidigare.
Vite hanterar ESM-importerna när applikationen körs och byggs.

## Övriga ändringar

För att se alla de ändringar som är gjorda i denna versionen, se undersidorna i menyn.

Nytt för denna release är att vi har även tagit fram AI-promptar som förhoppningsvis gör migreringen enklare.
Vi tar gärna emot feedback på hur det går och vad som kan förbättras.

Prompten nedan undersöker din applikation och sammanfattar vilka ändringar du behöver göra.
Det finns fler proptar under respektive avsnitt i migreringsguiden.

::: details 🤖 Prompt för AI Agenter

Sök efter användning som behöver uppdateras för FKUI 7 i applikationen. Ändra inga filer; sammanfatta fynden med berörda filer och föreslagen åtgärd.

Förutsättningar:

- Applikationen använder FKUI 6; uppdatering från äldre versioner stöds inte.
- Börja från Git-standardgrenen.
  Avbryt om någon förutsättning inte är uppfylld.

Kontrollera verktygskedjan.
FKUI 7 rekommenderar Vite, Vitest och Cloneman med tillhörande applikationsmall.
Rapportera om något saknas.

Granska följande områden:

- ESM: `import` stöds, `require()` gör det inte.
- Teman och färger: `@fkui/theme-desktop`, import av `@fkui/theme-default`, Sass-variabler `$palette-color-<namn>` och hårdkodade hex-färger.
- `@fkui/design`: klasserna `button--discrete`, `button--discrete--black`, `button--text`, `button--text--black` samt importer av `fkui.css` och `fkui.min.css`.
- `@fkui/theme-builder`: användning som behöver uppdateras.
- `@fkui/vue`: `FConfirmModal`, `FCrudButton`, `FCrudDataset`, `FFormModal`, `FModal`, `FSortFilterDataset`, `FTable`, `FValidationForm`, `FWizard`, `FWizardStep`, `getLegacyInternalKey()`, `IPopup`, `TableScroll` och `useDatasetRef()`.
- Cypress: `FCalenderDayPageobject`, `FFileItemPageObject.typeOfFileIcon()`, `FInteractiveTablePageObject.columnItem()` och `headerRowItem()`, `FTableColumnPageObject`, `FTextareaFieldPageObject.errorIcon()` samt `ICalendarNavbarPageObject.text()`.

Redovisa träffarna per område.
Skilj på bekräftade fynd och sådant som kräver manuell bedömning. Ändra inga filer.

:::

## Kontakta oss

Har du frågor om migreringen?

Gå till {@link help-and-support Hjälp och support} för kontaktinformation.
