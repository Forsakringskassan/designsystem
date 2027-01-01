---
title: Sätta kolumnbredd i tabell
short-title: Sätta kolumnbredd
layout: article
search:
    terms:
        - kolumnbredd
        - tabell
---

```import
FTableWidthExample.vue
```

Det går att ställa in kolumnbredderna i tabellen på olika sätt.

I exempel ovan har kolumnerna följande inställningar:

- Frukt-kolumnen har `"grow"`.
- Land-kolumnen har `"width"` `"13rem"` satt.
- Pris per kilo-kolumnen har `"shrink"`.

§§§ Användning

En kolumn kan ta upp så mycket respektive så lite utrymme som den kan i bredd av tabellen.
Vi rekommenderar att du sätter kolumnbredder på detta sätt för att få en responsiv tabell.

En kolumn kan också ha en mer specifik bredd.
Du sätter en specifik bredd genom att ange hur stor andel (i procent) av tabellens totala bredd som kolumenen ska ta.
I det här fallet kan kolumnen både växa och krympa.

Du kan också ange en fast bredd i pixlar, rem eller ch, men använd detta med försiktighet eftersom tabellen blir mindre responsiv.

§§§ Kod

## Växlande kolumnbredd

Vi rekommenderar att du i första hand använder `size` för att sätta kolumnbredder.
Detta ger den mest repsonsiva tabellen.
Kolumnbredden kommer antingen ta upp så mycket respektive så lite utrymme som den kan i bredd.

- `"grow"`: kolumnen tar upp så mycket utrymme den kan.
- `"shrink"`: kolumnen tar upp så lite utrymme den kan utan att kapa innehållet.

## Fast kolumnbredd

Använd `width` för att sätta en mer specifik kolumnbredd.
Vi rekommenderar att du i första hand anger kolumnbredd i andelar (procent).

Kolumner med procent på `width` fungerar mest intuitivt ihop med andra kolumner med procent:

```diff
[
    {
        type: "text",
        header: "Frukt",
        key: "namn",
+       width: "30%",
    },
    {
        type: "text",
        header: "Land",
        key: "land",
+       width: "50%",
    },
    {
        type: "text:currency",
        header: "Pris per kilo",
        key: "pris",
+       width: "20%",
    },
]
```

```import
FTableWidthPercentExample.vue
```

Du kan också sätta bredd för kolumn genom att ange en storlek och enhet. Detta ger den minst responsiva tabellen så använd med försiktighet.

Använd någon av nedan enheter för att sätta en fast bredd:

- `"px"`
- `"rem"`
- `"ch"`.

```diff
{
    type: "text",
    header: "Land",
    key: "land",
+   width: "13rem",
}
```

```import
FTableWidthExample.vue
```

§§§
