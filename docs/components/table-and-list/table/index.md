---
title: Tabell
short-title: Om tabell
name: FTable
status: Produktionsklar
layout: component
sortorder: 1
component:
    - FTable
alias: FTable
search:
    terms:
        - navigera i tabell
        - tangentbordsnavigering
        - kolumn
        - rad
        - kolumnrubrik
        - radrubrik
        - kolumntyper
        - visa data
        - tnum
        - tabulära nummer
---

```import
FTableExample.vue
```

Använd en tabell när användaren behöver analysera och jämföra information strukturerad i rader och kolumner.
Tabeller kan antingen vara enkla tabeller för presentation eller vara mer avancerade tabeller med olika typer av interaktioner.

I en tabell har varje rad samma grupper av information som visas kolumnvis, till exempel namn, datum, belopp och diarienummer.

Här hittar du information om de gamla tabellkomponenerna {@link legacyTable#datatabell datatabell} och {@link legacyTable#interaktiv_tabell interaktiv tabell}.

§§§ Användning

## Tänk på att

När du ska utforma en tabell är det många saker du behöver tänka på.
Gör en ordentlig analys av vilken information som måste visas i tabellen.
Målet bör vara att alla kolumner får plats på skärmen.

Använd inte tabell för att

- organisera innehåll på en sida
- visa enkel information utan kolumnrubriker.

### Mobila enheter och tabell

Undvik tabeller på mobila enheter.
Utforska andra alternativ innan du bestämmer dig för att använda en tabell.

Ett alternativ är komponenten {@link FList lista.}

Om du ändå använder tabeller på mobila enheter finns det några saker att tänka på:

- Gör en innehållsanalys, går det att minska ner informationen som användaren ser?
- Anpassa tabellens bredd och antal kolumner efter enhetens skärmstorlek.
  Undvik horisontell scrollning så långt det är möjligt.
- Undvik för många rader i tabellen.
- Använd inte redigerbar tabell på mobila enheter. {@link edit Läs mer om redigerbar tabell.}

### Anpassa tabell

Anpassa bredden på tabellen till innehållet, gör den inte bredare än den behöver vara.
Samma princip gäller för kolumner.
Sätt vilka kolumner som ska ta maximal bredd och vilka som får ta minsta möjliga.

Bestäm också vilka celler som ska radbryta och vilka som inte ska göra det.

Innehåller tabellen många kolumner eller är det svårt att följa en och samma rad genom flera kolumner?
Tabellen har avskiljare mellan rader som standard.
För att ytterligare framhäva rader och göra det enklare för användaren att visuellt skanna av tabellen kan du göra tabellen zebrarandig.

Hur ska tabellen se ut när den är tom?
Bestäm vilken information användaren ska få.

Om inte användaren behöver all information direkt kan expanderbara rader vara ett sätt att visa mer information vid behov.

#### Kolumntyper

En kolumn i tabellen kan visa olika typer av innehåll.

Tabellen stödjer flera kolumntyper (exempelvis textfält, dropplista, kryssruta med flera), men kan bara visa en typ av innehåll per kolumn.

{@link column-types Läs mer om de olika kolumntyperna.}

#### Kolumnrubrik

Bestäm hur tabellens kolumnrubriker ska vara placerade och hur data i kolumnerna ska presenteras.
Kolumnrubriker är som standard vänsterjusterade, men om innehållet i kolumnen är numeriska tal ska den vara högerjusterad.
Vid kolumnrubrik kan du också lägga till

- beskrivning
- hjälpformat.

Om innehållet i kolumnens celler är text ska den vara vänsterjusterad och utan tnum.
Tnum (tabular figures) är en funktion som ersätter siffror med motsvarande tecken som tar samma utrymme i bredd.
Till exempel kommer talet 111 ta samma plats som 000.
Vid numeriska tal ska innehållet i kolumnen däremot vara högerjusterat och med tnum.

#### Radrubrik

En radrubrik underlättar för användare med skärmläsare genom att markera vilken eller vilka celler som utgör en rubrik och blir upplästa automatiskt när skärmläsaren navigerar på den raden i tabellen.

#### Interagerbara objekt

Tänk på att en cell i tabellen bara ska innehålla ett interagerbart objekt.
När användaren navigerar med piltangenter till en cell (eller tabbar in till första cellen) som innehåller ett interagerbart objekt kommer det interagerbara objektet i cellen få fokus.

### Formatera innehåll

Underlätta för användaren genom att formatera innehållet i tabellen så det blir mer lättläst.

Undvik långa texter i tabellceller.
Håll innehållet kort och koncist så att det blir lätt och överskådligt för användaren att hitta.

Om du ändå måste ha långa texter använd i stället expanderbara rader, en modal för att visa mer information eller undersök om en annan komponent, exempelvis {@link FList lista}, är mer lämplig.

### Funktioner

Tabellen stödjer ett antal funktioner och kan låta användaren

- {@link navigate navigera i tabell}
- {@link sort-filter sortera och filtrera innehåll}
- {@link expand-rows expandera rader}
- {@link select-rows välja en eller flera rader}
- {@link table-paginate bläddra mellan sidor (paginering)}
- {@link edit redigera innehåll}
- {@link create-delete-rows lägga till och ta bort rader}
- {@link action-button-link klicka på länkar}
- {@link action-button-link utföra åtgärder genom knapp/kontextmeny}.

## Bra att veta

Tabellen stödjer inte följande

- {@link edit#mobila_enheter_och_redigerbar_tabell redigerbar tabell i mobila enheter/surfplattor}
- {@link edit#mobila_enheter_och_redigerbar_tabell redigerbar tabell och skärmläsarverktyg voiceover och talkback}
- {@link expand-rows#felhantering_och_validering_av_nastlade_rader felhantering och validering av nästlade rader}.

## Återstående förbättringar

Följande förbättringar av tabell återstår:

- stöd för kolumntypen kombobox
- laddning av data (spinner).

§§§ Kod och API

Du sätter upp din tabell genom att definiera kolumner och rader som ska ingå.

```ts
import { ref } from "vue";
import { defineTableColumns } from "@fkui/vue";

// definiera data
interface Row {
    namn: string;
}

// definiera kolumner
const columns = defineTableColumns<Row>([
    {
        type: "text",
        header: "Namn",
    },
]);

// definiera rader
const rows = ref<Row[]>([
    {
        namn: "Banan",
    },
]);
```

```html static
<f-table :columns :rows></f-table>
```

## Kolumner

Du konfigurerar kolumner i tabellen med funktionen `defineTableColumns`.

I funktionen definierar du upp kolumnerna i tabellen genom att bland annat bestämma/sätta kolumnrubrik, vänster-/högerjustering av innehåll, formatering, kolumntyp med mera.

```ts
import { defineTableColumns } from "@fkui/vue";

interface Row {
    namn: string;
    land: string;
}

/* --- cut above --- */
const columns = defineTableColumns<Row>([
    {
        type: "text",
        header: "Namn",
        key: "namn",
    },
    {
        type: "text",
        header: "Land",
        key: "land",
    },
]);
```

`type` anger typen av kolumn.
Det finns flera olika typer av kolumner.
{@link column-types Läs mer om olika kolumntyper}.

`header` anger kolumnens rubrik och kan antingen sättas till en statisk text eller en `ref`.
[Läs mer om kolumnrubriker](#kolumnrubrik).

`key` anger vilken egenskap i radobjektet som tabellcellen visar.
[Läs mer om att mappa data till kolumner](#mappa-data-till-kolumner).

Utöver ovan har olika kolumntyper ofta egna konfigurationsmöjligheter.

## Mappa data till kolumner

```ts
interface Row {
    namn: string;
    land: string;
}
```

När du definierar kolumnen kan du ange `key`, där `key` måste vara en av de kända egenskaperna i radobjektet.

```ts
import { defineTableColumns } from "@fkui/vue";

interface Row {
    namn: string;
}

const columns = defineTableColumns<Row>([
    {
        type: "text",
        header: "Namn",
        key: "namn",
    },
]);
```

I det här fallet kommer tabellen att presentera värdet från namn-fältet i ditt radobjekt.

Är du i behov av att ha mer kontroll över värde som presenteras eller skrivs kan du använda dig av funktionerna `value` och `update`.

```ts
import { defineTableColumns } from "@fkui/vue";

interface Row {
    namn: string;
    land: string;
}

/* --- cut above --- */

const columns = defineTableColumns<Row>([
    {
        type: "text",
        header: "Namn",
        value(row) {
            return row.namn;
        },
        update(row, value: string) {
            row.namn = value;
        },
    },
]);
```

<!-- TODO: Formatering (vad är skillnaden mellan `format` och `value` - när använder jag vilken? Vem vinner om man specar både formatter och har egen `update`-metod?) -->

## Kolumnrubrik

För att sätta kolumnrubrik använder du `header`.

```ts
import { defineTableColumns } from "@fkui/vue";

interface Row {
    namn: string;
    land: string;
}

/* --- cut above --- */
const columns = defineTableColumns<Row>([
    {
        header: "Namn",
    },
]);
```

I det här fallet kommer kolumnens rubrik att sättas till "Namn".

```ts
import { computed, ref } from "vue";
import { defineTableColumns } from "@fkui/vue";

interface Row {
    namn: string;
    land: string;
}

const index = ref(1);

/* --- cut above --- */
const columns = defineTableColumns<Row>([
    {
        header: computed(() => `Namn ${index.value}`),
    },
]);
```

Om du behöver ha dynamiskt namn på din kolumn kan du använda `ref` (`computed`).

Utöver `header` kan du också använda `description` för att sätta hjälptext.

```ts
import { defineTableColumns } from "@fkui/vue";

interface Row {
    namn: string;
    land: string;
}

/* --- cut above --- */
const columns = defineTableColumns<Row>([
    {
        header: "Namn",
        description: "Hjälptext",
    },
]);
```

```vue nomarkup
<script setup lang="ts">
import { ref } from "vue";
import { FTable, defineTableColumns } from "@fkui/vue";

interface Row {
    namn: string;
    land: string;
}

const columns = defineTableColumns<Row>([
    {
        header: "Namn",
        description: "Hjälptext",
        key: "namn",
    },
]);

const rows = ref<Row[]>([
    {
        namn: "Apelsin",
        land: "Spanien",
    },
    {
        namn: "Banan",
        land: "Colombia",
    },
    {
        namn: "Äpple",
        land: "Sverige",
    },
]);
</script>

<template>
    <f-table :columns :rows></f-table>
</template>
```

## Kolumnbredder

Kolumnens storlek sätts med egenskapen `size`.

- `shrink` - kolumnen ta så lite plats den kan
- `grow` - kolumnen tar så mycket plats den kan.

```ts
import { defineTableColumns } from "@fkui/vue";

interface Row {
    namn: string;
    land: string;
}

/* --- cut above --- */
const columns = defineTableColumns<Row>([
    {
        header: "Namn",
        size: "shrink",
    },
    {
        header: "Land",
        size: "grow",
    },
]);
```

```vue nomarkup
<script setup lang="ts">
import { ref } from "vue";
import { FTable, defineTableColumns } from "@fkui/vue";

interface Row {
    namn: string;
    land: string;
}

const columns = defineTableColumns<Row>([
    {
        header: "Namn",
        key: "namn",
        size: "shrink",
    },
    {
        header: "Land",
        key: "land",
        size: "grow",
    },
]);

const rows = ref<Row[]>([
    {
        namn: "Apelsin",
        land: "Spanien",
    },
    {
        namn: "Banan",
        land: "Colombia",
    },
    {
        namn: "Äpple",
        land: "Sverige",
    },
]);
</script>

<template>
    <f-table :columns :rows></f-table>
</template>
```

## Vänster- och högerjustering

Kolumnen kan höger- eller vänsterjusteras med egenskapen `align`.

- `left` - kolumnens innehåll vänsterjusteras (standard)
- `right` - kolumnens innehåll högerjusteras.

```ts
import { defineTableColumns } from "@fkui/vue";

interface Row {
    namn: string;
    land: string;
}

/* --- cut above --- */
const columns = defineTableColumns<Row>([
    {
        type: "text",
        header: "Namn",
        align: "left",
    },
    {
        type: "text",
        header: "Land",
        align: "right",
    },
]);
```

```vue nomarkup
<script setup lang="ts">
import { ref } from "vue";
import { FTable, defineTableColumns } from "@fkui/vue";

interface Row {
    namn: string;
    land: string;
}

const columns = defineTableColumns<Row>([
    {
        type: "text",
        header: "Namn",
        key: "namn",
        align: "left",
    },
    {
        type: "text",
        header: "Land",
        key: "land",
        align: "right",
    },
]);

const rows = ref<Row[]>([
    {
        namn: "Apelsin",
        land: "Spanien",
    },
    {
        namn: "Banan",
        land: "Colombia",
    },
    {
        namn: "Äpple",
        land: "Sverige",
    },
]);
</script>

<template>
    <f-table :columns :rows></f-table>
</template>
```

## Tabulära nummer

Om kolumnen presenterar numerisk data, bör egenskapen `tnum` sättas till `true` för att aktivera tabulära nummer.

Med `tnum` blir det lättare att jämföra siffervärden i en kolumn.
Som standard används `tnum` för texttyperna:

- `text:bankAccountNumber`
- `text:bankgiro`
- `text:clearingNumber`
- `text:currency`
- `text:date`
- `text:number`
- `text:organisationsnummer`
- `text:percent`
- `text:personnummer`
- `text:phoneNumber`
- `text:plusgiro`
- `text:postalCode`

```ts
import { defineTableColumns } from "@fkui/vue";

interface Row {
    value: number;
}

/* --- cut above --- */
const columns = defineTableColumns<Row>([
    {
        header: "Värde",
        tnum: true,
    },
]);
```

```vue nomarkup
<script setup lang="ts">
import { ref } from "vue";
import { FTable, defineTableColumns } from "@fkui/vue";

interface Row {
    value: number;
}

const columns = defineTableColumns<Row>([
    {
        type: "text",
        header: "Med tnum",
        tnum: true,
        key: "value",
    },
    {
        type: "text",
        header: "Utan tnum",
        tnum: false,
        key: "value",
    },
]);

const rows = ref<Row[]>([
    {
        value: 111,
    },
    {
        value: 888,
    },
    {
        value: 181,
    },
]);
</script>

<template>
    <f-table :columns :rows></f-table>
</template>
```

## Radrubrik

Det finns en egen kolumntyp för radrubrik.

{@link column-type-rowheader Läs mer om kolumntyp radrubrik och hur den används.}

## Framhäva rader

För att få zebrarandig tabell använd propen `striped`.

```html static
<f-table :columns :rows striped></f-table>
```

```vue nomarkup
<script setup lang="ts">
import { ref } from "vue";
import { FTable, defineTableColumns } from "@fkui/vue";

interface Row {
    namn: string;
    land: string;
}

const columns = defineTableColumns<Row>([
    {
        header: "Namn",
        key: "namn",
        align: "left",
    },
    {
        header: "Land",
        key: "land",
        align: "right",
    },
]);

const rows = ref<Row[]>([
    {
        namn: "Apelsin",
        land: "Spanien",
    },
    {
        namn: "Banan",
        land: "Colombia",
    },
    {
        namn: "Äpple",
        land: "Sverige",
    },
]);
</script>

<template>
    <f-table :columns :rows striped></f-table>
</template>
```

Det går även att sätta egna css-klasser på rader med propen `rowClass`.
Funktionen tar emot raden och kan returnera `string`, `string[]` eller ett objekt med klassnamn.

```ts
import { defineTableColumns } from "@fkui/vue";

interface Row {
    id: string;
    namn: string;
}

/* --- cut above --- */

function bananaRowClass(row: Row): string | undefined {
    return row.namn === "Banan" ? "banana" : undefined;
}
```

```html static
<f-table :columns :rows :rowClass="bananaRowClass" key-attribute="id"></f-table>
```

<!-- TODO: Radid stycke som förklarar när det behövs. Prestanda, behålla valideringsstate. -->

## Tom tabell

Använd sloten `#empty` för att styra vad som visas när tabellen är tom.
Som standard visas textnyckeln `fkui.ftable.empty.text`, se [Textnycklar](#textnycklar).

```html static
<f-table :columns :rows>
    <template #empty> Eget innehåll </template>
</f-table>
```

```vue nomarkup
<script setup lang="ts">
import { ref } from "vue";
import { FTable, defineTableColumns } from "@fkui/vue";

interface Row {
    namn: string;
    land: string;
}

const columns = defineTableColumns<Row>([
    {
        header: "Namn",
        key: "namn",
    },
    {
        header: "Land",
        key: "land",
    },
]);

const rows = ref<Row[]>([]);
</script>

<template>
    <f-table :columns :rows>
        <template #empty> Eget innehåll </template>
    </f-table>
</template>
```

## Tabellrubrik

En tabell ska alltid ha en rubrik, antingen med `caption`-elementet eller en associerad rubrik (heading).
Tabellrubriken ska hjälpa användaren att hitta till, navigera i och förstå tabellen.

Om tabellen har en rubrik (heading) i nära anslutning som också förklarar tabellens innebörd assoccierar du den med `aria-labelledby`.

```html static
<h2 id="rubrik">Rubrik</h2>
<f-table :columns :rows aria-labelledby="rubrik"></f-table>
```

Använd caption om tabellen inte har en naturlig rubrik.

```html static
<f-table :columns :rows>
    <template #caption> Rubrik </template>
</f-table>
```

I undantagsfall kan du också använda en dold skärmläsartext i caption, men tänk på att tabellens innehåll måste vara begripligt för alla.

```html static
<f-table :columns :rows>
    <template #caption
        ><span class="sr-only">Dold skärmläsartext</span>
    </template>
</f-table>
```

## Felhantering

Om ett fel uppstår vid hämtning av tabellens data kan du se till att ett felmeddelande visas med hjälp av `#empty`-sloten.

```html static
<f-table :columns :rows>
    <template #empty> Felmeddelande </template>
</f-table>
```

## Textnycklar

Det finns en slot `empty` för att ange eget innehåll när tabell är tom.
Anges inte denna så används istället en textnyckel.

:::api
translation:FTable
:::

Det är möjligt att anpassa skärmläsartexter vid flerval (bulkkryssruta, kryssruta) och enkelval (radioknapp).

:::api
translation:ITableHeaderSelectable
:::

:::api
translation:ITableSelectable
:::

{@link translate-text Läs mer om textnycklar.}

## Programmatiskt fokus

Du kan programmässigt fokusera och aktivera en specifik cell i tabellen med hjälp av `focusCell`.

Funktionen kan till exempel användas för att flytta fokus till en cell med ett valideringsfel efter att en tabell har validerats.
Rad- och cellindex kan då hämtas från den cell som har valideringsfelet.

```ts nocompile
import { useTemplateRef } from "vue";

const table = useTemplateRef("table");

function focusInvalidCell(): void {
    const invalidCell = document.querySelector<HTMLTableCellElement>(
        'table td[aria-invalid="true"]',
    );

    if (!invalidCell) {
        return;
    }

    table.value?.focusCell(invalidCell);
}
```

När `focusCell` anropas fokuseras och aktiveras den angivna cellen.
Det kan användas när en applikation behöver styra fokus till en specifik cell, exempelvis efter validering eller annan programmatisk åtgärd.

## API

:::api
vue:FTable
:::

§§§
