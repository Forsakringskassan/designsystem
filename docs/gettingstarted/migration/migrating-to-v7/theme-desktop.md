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

Sök efter `@fkui/theme-desktop` i `package.json` och Sass-filer.
Om paketet används, byt det i `package.json` till `@fkui-community/theme-int` och uppdatera importen till `@use "@fkui-community/theme-int"`. Ändra inget om paketet saknas.

Informera användaren om att temat som standard använder ljust läge.
Be användaren granska utseendet visuellt i de lägen som applikationen stöder.

Verifiera ändringen med relevanta tester och bygg projektet.
Ignorera orelaterade fel; övriga delar av migreringen hanteras separat.

:::
