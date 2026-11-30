---
title: "Version 7 migreringsguide"
short-title: "Sammanfattning"
name: migrating-to-v7
sortorder: 1
layout: article
---

Den här guiden hjälper dig att migrera din applikation från v6 till v7.

På den här sidan finns en sammanställning och över de brytande ändringar som du behöver hantera för din applikation.
Här finns även en översikt över andra ändringar i releasen som inte är brytande.

::: info Tänk på att

Den här migreringsguiden är för dig som redan kör v6.
Kör du en äldre version måste du migrera till v6 först.

:::

## Brytande ändringar

### Generellt

| Ändring i                                         | Beskrivning                                             |
| :------------------------------------------------ | :------------------------------------------------------ |
| {@link migrating-to-v7-general JavaScript-ingång} | FKUI-paketen stöder nu bara ESM, inte CommonJS (CJS).   |
| {@link migrating-to-v7-general Cypress}           | Namnändringar och borttagna metoder i våra Pageobjects. |

### @fkui/design

| Ändring i                                                                                  | Beskrivning                        |
| :----------------------------------------------------------------------------------------- | :--------------------------------- |
| {@link migrating-to-v7-@fkui/design#ersattning_av_klasser_pa_knappar Knapp (@fkui/design)} | Vissa klasser på `button` ersätts. |

### @fkui/vue

| Ändring i                                                                         | Beskrivning                                                                                                                   |
| :-------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------- |
| {@link migrating-to-v7-vue#fcrudbutton FCrudButton}                               | Komponenten är borttagen, använd `FButton` eller menyåtgärder.                                                                |
| {@link migrating-to-v7-vue#ftable Tabell (FTable)}                                | Egenskapen `text` har bytt namn till `screenreaderText` och datamängds-API:et `useDatasetRef()` är borttaget.                 |
| {@link migrating-to-v7-vue#fvalidationform Valideringsformulär (FValidationForm)} | Propen `useErrorList` är inte längre aktiv som standard.                                                                      |
| {@link migrating-to-v7-vue#fmodal Modal (FModal)}                                 | Modaler kan endast öppnas programmatiskt, `is-open` och `size="fullscreen"` är borttagna.                                     |
| {@link migrating-to-v7-vue#fconfirmmodal Bekräftelsemodal (FConfirmModal)}        | Öppnas programmatiskt med `confirmModal()`, `is-open` är borttagen.                                                           |
| {@link migrating-to-v7-vue#fformmodal Formulärsmodal (FFormModal)}                | Öppnas programmatiskt med `formModal()`, `is-open` är borttagen, och propen `useErrorList` är inte längre aktiv som standard. |
| {@link migrating-to-v7-vue#fcruddataset FCrudDataset}                             | Öppnar inte längre några modaler själv, applikationen öppnar dem via `onCreate`, `onUpdate` och `onDelete`.                   |
| {@link migrating-to-v7-vue#fsortfilterdataset FSortFilterDataset}                 | `placeholderFilter` ersätts med `filterLabel` och sortering och sökfält är dolda som standard.                                |
| {@link migrating-to-v7-vue#getlegacyinternalkey getLegacyInternalKey()}           | Ersätts med `findItemIdentifier()` eller `getItemIdentifier()`.                                                               |
| {@link migrating-to-v7-vue#tablescroll TableScroll}                               | `TableScroll.VERTICAL` och `TableScroll.BOTH` stöds inte längre.                                                              |
| {@link migrating-to-v7-vue#ipopup IPopup}                                         | Fokushantering är inte längre aktiv som standard.                                                                             |
| {@link migrating-to-v7-vue#fwizard Guide (FWizard)}                               | Fokus på första steget är opt-in istället för opt-out.                                                                        |
| {@link migrating-to-v7-vue#fwizardstep Guidesteg (FWizardStep)}                   | Propen `useErrorList` är inte längre aktiv som standard.                                                                      |

### Övriga ändringar

| Ändring i                                   | Beskrivning                                             |
| :------------------------------------------ | :------------------------------------------------------ |
| {@link migrating-to-v7-theme-builder Teman} | Flera uppdateringar för dig som bygger dina egna teman. |

## Övriga ändringar

Sammanfattning av övriga ändringar som inte är brytande.

| Ändring i                    | Beskrivning                                      |
| :--------------------------- | :----------------------------------------------- |
| Länk till info om färgpalett | Ny färgpalett i fkui.                            |
| Länk till info om stängknapp | Ny stängknapp i datumväljare, modal och tooltip. |

## Prompt för AI agenter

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

Har du frågor om migreringen till v7?

Gå till {@link help-and-support Hjälp och support} för kontaktinformation.
