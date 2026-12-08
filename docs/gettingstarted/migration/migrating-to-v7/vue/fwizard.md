---
title: "Version 7 migreringsguide: FWizard"
short-title: "FWizard"
name: migrating-to-v7-FWizard
layout: article
---

## Initialt fokus är avstängt som standard

Det första steget får inte längre fokus när guiden öppnas.
Du väljer själv om fokus ska flyttas dit.
Propen `disable-initial-focus` är borttagen och ersatt av `focus-initial-step`.

Om du vill att det första steget ska få fokus när guiden öppnas, lägg till `focus-initial-step`:

```diff
-<f-wizard header-tag="h2">
+<f-wizard header-tag="h2" focus-initial-step>
    <!-- guidesteg -->
</f-wizard>
```

Om du inte vill att det första steget ska få fokus när guiden öppnas behöver du inte längre lägga till någon fokusprop.
Ta bort `disable-initial-focus` från befintlig kod om den används, den finns inte längre i version 7.

::: details 🤖 Prompt för AI Agenter

Sök efter `FWizard` och `<f-wizard>` i applikationen.
Uppdatera användningarna enligt följande:

- Om `disable-initial-focus` är dynamisk, ersätt den med `focus-initial-step` och invertera villkoret.
- Annars tar du bort statisk `disable-initial-focus`.
- Om ingen av propparna fanns från början, lägg till `focus-initial-step` för att bevara tidigare standardbeteende.

Redovisa ändringen och be användaren kontrollera fokusförflyttningen med tangentbordet.
Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::

## `FWizardStep`

Fellistan i `FWizardStep` visas inte längre som standard.
Propen `useErrorList` är inte längre aktiv och du väljer själv om fellistan ska visas.
Samma ändring gäller för {@link migrating-to-v7-FValidationForm FValidationForm} och {@link migrating-to-v7-FFormModal#fellistan_visas_inte_som_standard FFormModal}.

Om du vill behålla fellistan, lägg till propen explicit:

```diff
-<f-wizard-step key="step1" title="Steg 1">
+<f-wizard-step key="step1" title="Steg 1" use-error-list>
    <!-- innehåll -->
</f-wizard-step>
```

Om du redan använder `:use-error-list="false"` kan du ta bort det:

```diff
-<f-wizard-step key="step1" title="Steg 1" :use-error-list="false">
+<f-wizard-step key="step1" title="Steg 1">
    <!-- innehåll -->
</f-wizard-step>
```

Om du sätter värdet dynamiskt behöver du inte ändra något.

::: details 🤖 Prompt för AI Agenter

Sök efter `FWizardStep` och `<f-wizard-step>` i applikationen.
Lägg till `use-error-list` där propen saknas.
Ta bort statisk `:use-error-list="false"` och behåll dynamiska värden.

Be användaren kontrollera fellistans utseende visuellt.
Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::
