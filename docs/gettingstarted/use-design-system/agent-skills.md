---
title: Installera agent skills
name: agent-skills
layout: pattern
sortorder: 100
search:
    terms:
        - agents
        - skills
        - fkui-install-skills
---

Du kan installera FKUI:s agent skills i ditt projekt med paketet `@fkui/skills`.

## Tillgängliga skills

| Skill                    | Beskrivning                                                                                                               |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `/fkui-component-lookup` | Hitta Vue-komponenter i Försäkringskassans Designsystem (FKDS) och FKUI genom att söka på namn, beskrivning eller taggar. |

## Installera skills

Installera paketet som ett utvecklingsberoende:

```bash
npm install --save-dev @fkui/skills
```

Lägg till installationskommandot i npm-skriptet `prepare` så att skills installeras när du installerar projektets beroenden:

```json
{
    "name": "my-app",
    "private": true,
    "scripts": {
        "prepare": "fkui-install-skills"
    },
    "devDependencies": {
        "@fkui/skills": "^7.0.0"
    }
}
```

Kommandot installerar skills i `.agents/skills`.
När du uppgraderar paketet kör du `npm run prepare` för att uppdatera dem och ta bort gamla FKUI skills.
Om projektet redan har ett `prepare`-skript lägger du till `fkui-install-skills` i det befintliga kommandot.

## Välj en annan katalog

Använd `--target` eller `-t` för att välja en annan målkatalog:

```bash
npx fkui-install-skills --target .github/skills
```

Kommandot tar bara bort skills vars namn börjar med `fkui-`.
Övriga filer och kataloger i målkatalogen lämnas kvar.
Prefixet `fkui-` är reserverat för FKUI:s skills.
