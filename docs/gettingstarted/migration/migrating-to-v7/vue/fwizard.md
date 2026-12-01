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

Sök igenom applikationen efter `FWizard` och `<f-wizard>`, inklusive renderfunktioner och JSX.

För varje användning:

1. Om `disable-initial-focus` finns, ta bort den.
   Det är nu standardbeteendet att inte flytta fokus.
2. Om varken `disable-initial-focus` eller `focus-initial-step` finns, lägg till `focus-initial-step` för att behålla det tidigare beteendet.
3. Om `:disable-initial-focus` har ett dynamiskt värde, ersätt med `:focus-initial-step` med motsatt villkor.
   Berätta för användaren vad du ändrat.

Verifiera resultatet genom att bygga projektet och köra relevanta tester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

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

Sök igenom applikationen efter användningar av `FWizardStep` och `<f-wizard-step>`.
För varje användning där `useErrorList`/`use-error-list` saknas, lägg till `use-error-list` för att behålla det tidigare standardbeteendet där fellistan visas.
Ta bort statiska `:use-error-list="false"` eftersom det nu är standardbeteendet.
Behåll dynamiska värden.

Verifiera resultatet genom att bygga projektet och köra relevanta tester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::
