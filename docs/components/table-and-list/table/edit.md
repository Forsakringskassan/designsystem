---
title: Redigera innehåll i tabell
short-title: Redigera innehåll
layout: article
search:
    terms:
        - tabell
---

```import
FTableInlineEdit.vue
```

För tabell finns det två typer av redigering: inline-redigering och via modal.

§§§ Användning

## Redigera inline

Användaren redigerar direkt innehållet på en rad genom att stå i aktuell cell.

Kolumntyperna {@link column-type-text Text} och {@link column-type-select Dropplista} har stöd för inline-redigering.

### Text

Användaren kan redigera innehåll i cell genom att:

- trycka på `Enter` i fokuserad cell (redigera innehåll)
- börja skriva i fokuserad cell (ersätter innehåll)
- klicka på cell.

Redigering avslutas när användaren:

- trycker på `Enter` (fokus hamnar på underliggande cell)
- trycker på `Tab` (fokus hamnar på nästa cell)
- trycker på `Shift + Tab` (fokus hamnar på föregående cell)
- klickar utanför cellen.

Användaren kan avbryta redigeringen genom att:

- klicka på `Escape` (fokus kvarstår på cell).

### Dropplista

Användaren kan redigera innehåll genom att:

- trycka på `Enter` i fokuserad cell
- klicka på cell.

Användaren avslutar redigeringen genom att på valt alternativ:

- trycka på `Enter` (fokus hamnar på underliggande cell)
- klicka på ett alternativ (fokus hamnar på underliggande cell).

Användaren kan avbryta redigeringen genom att:

- klicka på `Escape` (fokus kvarstår på cell)
- trycka på `Tab` (fokus hamnar på nästa cell)
- trycka på `Shift + Tab` (fokus hamnar på föregående cell)
- klicka utanför cellen.

## Redigera via modaler

Användaren öppnar separat formulär eller modal för att redigera innehåll på en rad.

```import
FTableCrudEdit.vue
```

Med {@link FCrudDataset Datamängdredigeraren} kan du lägga till funktionalitet för att skapa, ändra och ta bort rader i tabellen via modaler.

## Mobila enheter och redigerbar tabell

En redigerbar tabell ska inte användas i de fall användaren har mobila enheter/surfplattor.
Den redigerbara tabellen har begränsningar som gör det omöjligt för en användare att kunna redigera och få översikt.
Samma sak gäller även för redigerbar tabell och användare med skärmläsarverktyg som voiceover och talkback.

{@link index Läs mer om mobila enheter och tabell.}

§§§ Kod

## Inline-redigering

För kolumntypen {@link column-type-text Text} sätt `editable: true`.

```ts
import { defineTableColumns } from "@fkui/vue";

interface Row {
    pris: number;
}

/* --- cut above --- */

const columns = defineTableColumns<Row>([
    {
        type: "text:currency",
        header: "Pris per kilo",
        editable: true,
        key: "pris",
    },
]);
```

För kolumntypen {@link column-type-select Dropplista} är redigering påslaget by default.

```ts
import { defineTableColumns } from "@fkui/vue";

interface Row {
    land: string;
}

const lander = [
    "",
    "Colombia",
    "Costa Rica",
    "Dominikanska republiken",
    "Ecuador",
    "Frankrike",
    "Italien",
    "Spanien",
    "Sverige",
    "Sydafrika",
];

/* --- cut above --- */

const columns = defineTableColumns<Row>([
    {
        type: "select",
        options: lander,
        header: "Land",
        label: () => "Land",
        key: "land",
    },
]);
```

Det finns möjlighet att agera när värdet i en cell redigerats genom att specifiera `update()`-metoden.

```ts
import { defineTableColumns } from "@fkui/vue";

interface Row {
    pris: number;
}

/* --- cut above --- */

const columns = defineTableColumns<Row>([
    {
        type: "text:currency",
        header: "Pris per kilo",
        editable: true,
        value(row) {
            return row.pris;
        },
        update(row, value) {
            // möjlighet att agera på redigerat värde
        },
    },
]);
```

Läs mer om validering i respektive kolumntyp.

## Redigering via modaler

```import
FTableCrudEdit.vue
```

Med {@link FCrudDataset Datamängdredigeraren} kan du lägga till funktionalitet för att skapa, ändra och ta bort rader i tabellen via modaler.

## Relaterat

{@link FTable Kod för tabell}

§§§
