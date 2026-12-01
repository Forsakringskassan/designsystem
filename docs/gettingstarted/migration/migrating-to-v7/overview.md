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

Nytt för denna release är att vi har även tagit fram AI-promptar som förhoppningsvis gör migreringen enklare. Vi tar gärna emot feedback på hur det går och vad som kan förbättras.

Prompten nedan undersöker din applikation och sammanfattar vilka ändringar du behöver göra.
Det finns fler proptar under respektive avsnitt i migreringsguiden.

::: details 🤖 Prompt för AI Agenter

I den här sessionen ska vi förbereda för uppdatering av Försäkringskassans designsystem (FKDS) från version 6 till 7 (brytande ändringar).
Berörda NPM paket är `@fkui/*`, samtliga uppdateras tillsammans.

Gör inga ändringar, undersök bara användning av FKDS och skapa en sammanfattning vilka åtgärder vi behöver göra.
Det finns detaljerade instruktioner för varje steg i FKDS dokumentation (för både människa och för AI agenter).

### Förkrav

Innan vi börjar kontrollera att:

- Vi kör version 6 på default-branchen i Git (det är inte möjligt att gå direkt från äldre versioner till version 7).
- Vi utgår från default-branchen i Git (under pågående migrering kan vi ha en feature-branch).

Avbryt om inte dessa krav är uppfyllda.

### Toolchain

Rekommenderad toolchain för version 7 är:

- Vite
- Vitest
- (Cloneman med tillhörande applikationsmall)

Om repository inte använder den rekommenderade toolchain föreslå att användaren genomför migrering med Cloneman först, innan vi går vidare.

### Allmänna ändringar

- Kontrollera att vi är i en miljö som där vi kan använda `import` istället för `require()`.
  FKDS 7 stödjer bara ESM med `import`.
- Om `@fkui/theme-desktop` används måste det ersättas med `@fkui-community/theme-int`.
- Om `@fkui/theme-default` används måste vi uppdatera hur paketet importeras.
- Om vi använder Sass-variabler `$palette-color-<namn>` måste de migreras till palette CSS-variabler.
- Om vi använder färger med hex-koder i styling måste de migreras till semantiska CSS-variabler, annas kommer applikationen inte fungera med darkmode eller forced colors.

### För användning av `@fkui/design`

Använder man någon av följande klasser måste de ändras:

- `button--discrete`
- `button--discrete--black`
- `button--text`
- `button--text--black`

Refererar man till någon av följande filerna måste användning uppdateras:

- `fkui.css`
- `fkui.min.css`

### För användning av `@fkui/theme-builder`

Använder applikationen verktyget måste användning uppdateras.

### För användning av `@fkui/vue`

Använder applikationen någon av följande måste användning uppdateras:

- `FConfirmModal`
- `FCrudButton`
- `FCrudDataset`
- `FFormModal`
- `FModal`
- `FSortFilterDataset`
- `FTable`
- `FValidationForm`
- `FWizard`
- `FWizardStep`
- `getLegacyInternalKey()`
- `IPopup`
- `TableScroll`
- `useDatasetRef()`

### För Cypress testfall

Använder man något av följande Pageobjekt eller metoder måste testfallen uppdateras:

- `FCalenderDayPageobject`
- `FFileItemPageObject.typeOfFileIcon()`
- `FInteractiveTablePageObject.columnItem()`
- `FInteractiveTablePageObject.headerRowItem()`
- `FTableColumnPageObject`
- `FTextareaFieldPageObject.errorIcon()`
- `ICalendarNavbarPageObject.text()`

:::

## Kontakta oss

Har du frågor om migreringen?

Gå till {@link help-and-support Hjälp och support} för kontaktinformation.
