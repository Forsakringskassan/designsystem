---
title: "Version 7 migreringsguide: getLegacyInternalKey()"
short-title: "getLegacyInternalKey()"
name: migrating-to-v7-getlegacyinternalkey
layout: article
---

Funktionen `getLegacyInternalKey()` var redan deprekerad och är nu borttagen.
Den returnerade en nyckel som du använde för att slå upp ett objekts identifierare.
Med `findItemIdentifier()` och `getItemIdentifier()` hämtar du identifieraren direkt.

Använd `findItemIdentifier()` om objektet kan sakna en identifierare, eller `getItemIdentifier()` om identifieraren är garanterad att finnas, istället för att hämta ut nyckeln.

```diff
-const key = getLegacyInternalKey();
-const id = myObj[key];
+const id = getItemIdentifier(myObj);
```

::: details 🤖 Prompt för AI Agenter

Sök efter `getLegacyInternalKey()` i applikationen.
Ersätt varje användning med direkt uppslagning: använd `findItemIdentifier()` om identifieraren kan saknas och `getItemIdentifier()` om den alltid finns.
Ta bort den gamla nyckeluppslagningen och uppdatera importer.

Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::
