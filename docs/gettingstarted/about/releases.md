---
title: Releaser
name: releases
layout: content-with-menu
search:
    terms:
        - deprekering
        - borttagna komponenter
---

## Releaser

<!-- markdownlint-disable no-inline-html -->
<div class="support-table">
    <table class="table" aria-labelledby="releaser">
        <thead>
            <tr class="table__row">
                <th scope="col" class="table__column table__column--text ">
                    Version
                </th>
                <th scope="col" class="table__column table__column--text ">
                    Status
                </th>
                <th scope="col" class="table__column table__column--text ">
                    Releasedatum
                </th>
                <th scope="col" class="table__column table__column--text ">
                    Slutdatum
                </th>
                <th scope="col" class="table__column table__column--text ">
                    Innehåll
                </th>
            </tr>
        </thead>
        <tbody>
        <tr class="table__row active">
                <td class="table__column table__column--text">v7</td>
                <td class="table__column table__column--text">aktiv</td>
                <td class="table__column table__column--text">2026-12</td>
                <td class="table__column table__column--text"></td>
                <td class="table__column table__column--text">
                    Ny färgpalett.
                </td>
            </tr>
            <tr class="table__row supported">
                <td class="table__column table__column--text">v6</td>
                <td class="table__column table__column--text">underhåll</td>
                <td class="table__column table__column--text">2025-02</td>
                <td class="table__column table__column--text">2027-12</td>
                <td class="table__column table__column--text">
                    Formulär (FForm) och formulärsteg (FFormStep) borttagna.
                </td>
            </tr>
           <tr class="table__row obsolete">
                <td class="table__column table__column--text ">v5</td>
                <td class="table__column table__column--text">utgått</td>
                <td class="table__column table__column--text">2023-09</td>
                <td class="table__column table__column--text">2026-02</td>
                <td class="table__column table__column--text">
                    Uppgradering till Vue 3, datumväljare (FDatepicker)
                    borttagen.
                </td>
            </tr>
            <tr class="table__row obsolete">
                <td class="table__column table__column--text">v4</td>
                <td class="table__column table__column--text">utgått</td>
                <td class="table__column table__column--text">2022-09</td>
                <td class="table__column table__column--text">2024-09</td>
                <td class="table__column table__column--text">
                    Internet Explorer 11 stöds inte längre.
                </td>
            </tr>
            <tr class="table__row obsolete">
                <td class="table__column table__column--text">v3</td>
                <td class="table__column table__column--text">utgått</td>
                <td class="table__column table__column--text">2021-10</td>
                <td class="table__column table__column--text">2023-09</td>
                <td class="table__column table__column--text"></td>
            </tr>
        </tbody>
    </table>
</div>
<!-- markdownlint-restore -->

Status  
**Aktiv**: Vi släpper ny funktionalitet och fixar buggar i releasen.  
**Underhåll**: Vi fixar endast kritiska buggar.  
Vanligtvis fixar vi kritiska buggar upp till ett år efter att ny release är släppt.  
**Utgått**: Vi stödjer inte releasen längre och inga uppdateringar sker.

Deprekering
: Förvarning om att komponent eller funktion kommer tas bort.
Det sker cirka ett år efter att en komponent eller funktion blivit deprekerad.

Borttagna komponenter
: När komponent tas bort kommer det finnas en rekommenderad ersättningskomponent tillsammans med en migreringsguide.

## Relaterat

{@link roadmap På gång}

{@link release-notes Releaseanteckningar}
