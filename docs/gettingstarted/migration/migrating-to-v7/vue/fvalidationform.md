---
title: "Version 7 migreringsguide: FValidationForm"
short-title: "FValidationForm"
name: migrating-to-v7-FValidationForm
layout: article
---

## Fellistan visas inte som standard

Propen `useErrorList` är inte längre aktiv som standard.
Du väljer själv om fellistan ska visas.
Samma ändring gäller för {@link migrating-to-v7-FFormModal#fellistan_visas_inte_som_standard FFormModal} och {@link migrating-to-v7-FWizard#fwizardstep FWizardStep}.

Om du vill behålla fellistan, lägg till propen explicit:

```diff
-<f-validation-form>
+<f-validation-form use-error-list>
```

Om du redan använder `:use-error-list="false"` kan du ta bort det:

```diff
-<f-validation-form :use-error-list="false">
+<f-validation-form>
```

Om du sätter värdet dynamiskt behöver du inte ändra något.

::: details 🤖 Prompt för AI Agenter

Sök efter `FValidationForm` och `<f-validation-form>` i applikationen.
Lägg till `use-error-list` där propen saknas.
Ta bort statisk `:use-error-list="false"`, behåll dynamiska värden och ändra inte komponentimplementationen.

Be användaren kontrollera fellistans utseende i formulären.
Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::
