---
name: fkui-component-lookup
description: Hitta Vue-komponenter i Försäkringskassans Designsystem (FKDS) och FKUI genom att söka på namn, beskrivning eller taggar.
argument-hint: "[söktext]"
---

# FKUI Component Lookup

Läs [`./components.json`](./components.json) för att hitta Vue-komponenter i FKDS.

Om användaren anger söktext, använd den för att söka i komponenternas namn, beskrivningar och taggar.
Till exempel ska `/fkui-component-lookup button` hitta `FButton`.
Om ingen söktext anges, använd sammanhanget eller fråga användaren vad komponenten ska göra.

Visa relevanta komponenters namn och beskrivningar.
Om ingen komponent matchar, säg det utan att hitta på en komponent.
