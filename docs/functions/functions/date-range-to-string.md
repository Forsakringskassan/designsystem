---
title: dateRangeToString() function
short-title: dateRangeToString()
name: dateRangeToString
layout: api.function
---

Formaterar ett datumintervall till en sträng enligt svenska datumregler.
Funktionen stödjer både datum av typen `string` (ISO-format) och `FDate`.

Funktionen kan returnera datumintervallet i två olika format:

- `iso`: Returnerar datum i ISO-format (`YYYY-MM-DD`).
  Detta är standardformatet.
- `human`: Returnerar datumintervallet i ett mer lättläst svenskt format.

Om startdatum och slutdatum är identiska returneras ett enskilt datum istället för ett datumintervall.

## Syntax

```ts nocompile
function dateRangeToString(range: DateRange): string;
```

## Parametrar

`range: DateRange` : Objekt som innehåller startdatum (`from`), slutdatum (`to`) och ett valfritt format (`format`).

`from: string | FDate` : Datumintervallets startdatum.
Strängar anges i ISO-format (`YYYY-MM-DD`).

`to: string | FDate` : Datumintervallets slutdatum.
Strängar anges i ISO-format (`YYYY-MM-DD`).

`format: "iso" | "human"` {@optional} : Anger hur det returnerade datumintervallet ska formateras.
Standardvärdet är `"iso"`.

## Användning

```ts nocompile
import { type DateRange, dateRangeToString } from "@fkui/vue";

const range: DateRange = {
    from: "2026-10-02",
    to: "2026-10-05",
    format: "human",
};

const result = dateRangeToString(range);

// Resultat: "2 – 5 oktober 2026"
```

### Exempel på olika datumintervall

Med formatet `human` anpassas resultatet efter datumintervallet:

```ts nocompile
// Samma datum
// "2 oktober 2026"
dateRangeToString({
    from: "2026-10-02",
    to: "2026-10-02",
    format: "human",
});

// Samma månad
// "3 – 5 maj 2000"
dateRangeToString({
    from: "2000-05-03",
    to: "2000-05-05",
    format: "human",
});

// Samma år
// "5 juni – 5 juli 2000"
dateRangeToString({
    from: "2000-06-05",
    to: "2000-07-05",
    format: "human",
});

// Olika år
// "4 juni 2000 – 16 februari 2001"
dateRangeToString({
    from: "2000-06-04",
    to: "2001-02-16",
    format: "human",
});
```

### Användning med FDate

Funktionen kan även användas med datum av typen `FDate`.

```ts nocompile
import { FDate } from "@fkui/date";

const range: DateRange = {
    from: FDate.fromIso("2026-10-02"),
    to: FDate.fromIso("2026-10-05"),
    format: "human",
};

const result = dateRangeToString(range);

// Resultat: "2 – 5 oktober 2026"
```
