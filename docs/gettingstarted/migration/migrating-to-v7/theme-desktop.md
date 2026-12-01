---
title: "Version 7 migreringsguide: @fkui/theme-desktop"
short-title: "@fkui/theme-desktop"
name: migrating-to-v7-theme-desktop
layout: article
---

`@fkui/theme-desktop` är borttaget och kommer inte längre att underhållas eller få uppdateringar.
Det ersätts av [`@fkui-community/theme-int`](https://www.npmjs.com/package/@fkui-community/theme-int).

Avinstallera `@fkui/theme-desktop` och installera sedan ersättaren:

```bash
npm uninstall @fkui/theme-desktop
npm install @fkui-community/theme-int
```

Byt därefter ut importen av `@fkui/theme-desktop` mot importen av det nya temat.
Gör ändringen i den Sass-fil där temat importeras, till exempel `src/main.scss`:

```css
@use "@fkui-community/theme-int";
```

Importen läser in det ljusa färgschemat som standard.
Information om hur du konfigurerar ljust och mörkt läge finns i dokumentationen för [`@fkui-community/theme-int`](https://www.npmjs.com/package/@fkui-community/theme-int).

::: details 🤖 Prompt för AI Agenter

Det här gäller bara om applikationen använder `@fkui/theme-desktop`.

1. Sök efter `@fkui/theme-desktop`.
2. Om inga träffar finns, ändra ingenting.
3. Ta bort `@fkui/theme-desktop` ur `package.json` och lägg till `@fkui-community/theme-int`.
4. Ersätt varje `@use "@fkui/theme-desktop"` med `@use "@fkui-community/theme-int"`.
5. Berätta för användaren att importen läser in det ljusa färgschemat som standard och att dokumentationen för `@fkui-community/theme-int` beskriver hur ljust och mörkt läge konfigureras.

Verifiera resultatet genom att bygga projektet och köra relevanta tester.
Ignorera övriga fel, applikationen migreras till FKUI v7 och det kan finnas orelaterade kvarstående fel.

:::
