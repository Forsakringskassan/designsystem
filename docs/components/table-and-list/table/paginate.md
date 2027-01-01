---
title: Paginera i tabell
short-title: Paginera
name: table-paginate
layout: article
search:
    terms:
        - tabell
---

```import
FTableBasicPagination.vue
```

Paginering kan användas för att dela upp innehållet i en tabell i flera delvyer/sidor.
Tänk på att paginering tillsammans med andra funktioner som bulkoperation, sortering och filtrering gör det svårare för användaren att förstå resultatet.

{@link pagination Läs mer om pagineringskomponenten.}

§§§ Användning

## Paginering och bulkoperation

När tabellen är paginerad och har bulkoperation ska användaren alltid få en bekräftelse innan åtgärd utförs.
Visa en bekräftelsemodal som informerar hur många rader som är valda av totalt antal rader så att användaren kan bekräfta åtgärden.

{@link select-rows#bulkoperation Läs mer om bulkoperation.}

§§§ Kod

Tabellen kan kombineras med {@link component:FPaginateDataset paginering}.

```html static
<f-paginate-dataset :items="rows">
    <template #default="{ items: currentPageItems }">
        <f-table :rows="currentPageItems" :columns></f-table>
        <f-paginator></f-paginator>
    </template>
</f-paginate-dataset>
```

## Relaterat

{@link FTable Kod för tabell}

§§§
