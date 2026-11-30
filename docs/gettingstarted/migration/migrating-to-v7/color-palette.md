---
title: "Mappning av palettfärger"
short-title: "Mappning av palettfärger"
name: migrating-to-v7-color-palette
layout: article
---

Tabellerna visar vilka CSS-variabler i version 7 som kan ersätta Sass-variablerna från den tidigare färgpaletten.
Nyanserna kan skilja sig åt, så kontrollera kontrasten där du använder färgen.

I version 7 utgår färgskalorna Orange, Hav, Plommon, Tegel och Senap ur standardpaletten.

## FK-Black och White till Neutral

| Sass-variabel i v6            | Hex i v6  | CSS-variabel i v7                       | Hex i v7  |
| ----------------------------- | --------- | --------------------------------------- | --------- |
| `$palette-color-fk-black-100` | `#1b1e23` | `var(--fkds-palette-color-neutral-900)` | `#1b1e23` |
| `$palette-color-fk-black-70`  | `#5f6165` | `var(--fkds-palette-color-neutral-600)` | `#606876` |
| `$palette-color-fk-black-50`  | `#8d8e91` | `var(--fkds-palette-color-neutral-400)` | `#8e949f` |
| `$palette-color-fk-black-30`  | `#bbbbbd` | `var(--fkds-palette-color-neutral-300)` | `#afb3bb` |
| `$palette-color-fk-black-15`  | `#ddddde` | `var(--fkds-palette-color-neutral-200)` | `#d6d8dc` |
| `$palette-color-fk-black-5`   | `#f4f4f4` | `var(--fkds-palette-color-neutral-50)`  | `#f9f9fa` |
| `$palette-color-white-100`    | `#ffffff` | `var(--fkds-palette-color-neutral-0)`   | `#ffffff` |

## Bluebell till Blue

| Sass-variabel i v6            | Hex i v6  | CSS-variabel i v7                    | Hex i v7  |
| ----------------------------- | --------- | ------------------------------------ | --------- |
| `$palette-color-bluebell-120` | `#3b4292` | `var(--fkds-palette-color-blue-700)` | `#1b478d` |
| `$palette-color-bluebell-100` | `#4a52b6` | `var(--fkds-palette-color-blue-600)` | `#2358af` |
| `$palette-color-bluebell-85`  | `#656cc1` | `var(--fkds-palette-color-blue-500)` | `#3472d5` |
| `$palette-color-bluebell-50`  | `#a4a8db` | `var(--fkds-palette-color-blue-300)` | `#76a6e0` |
| `$palette-color-bluebell-15`  | `#e5e5f5` | `var(--fkds-palette-color-blue-100)` | `#dee9f7` |
| `$palette-color-bluebell-5`   | `#f5f6fa` | `var(--fkds-palette-color-blue-50)`  | `#f3f7fc` |

## Green A till Green

| Sass-variabel i v6           | Hex i v6  | CSS-variabel i v7                     | Hex i v7  |
| ---------------------------- | --------- | ------------------------------------- | --------- |
| `$palette-color-green-a-120` | `#0e5532` | `var(--fkds-palette-color-green-800)` | `#14432a` |
| `$palette-color-green-a-100` | `#116a3e` | `var(--fkds-palette-color-green-700)` | `#116a3e` |
| `$palette-color-green-a-85`  | `#35805b` | `var(--fkds-palette-color-green-600)` | `#1b7e4d` |
| `$palette-color-green-a-50`  | `#88b49f` | `var(--fkds-palette-color-green-300)` | `#77bb98` |
| `$palette-color-green-a-15`  | `#dbe9e2` | `var(--fkds-palette-color-green-100)` | `#d9ede3` |
| `$palette-color-green-a-5`   | `#f3f8f5` | `var(--fkds-palette-color-green-50)`  | `#f5faf7` |

## Green B till Green

| Sass-variabel i v6           | Hex i v6  | CSS-variabel i v7                     | Hex i v7  |
| ---------------------------- | --------- | ------------------------------------- | --------- |
| `$palette-color-green-b-120` | `#4c7e56` | `var(--fkds-palette-color-green-600)` | `#1b7e4d` |
| `$palette-color-green-b-100` | `#5f9e6c` | `var(--fkds-palette-color-green-400)` | `#41aa75` |
| `$palette-color-green-b-85`  | `#77ad82` | `var(--fkds-palette-color-green-300)` | `#77bb98` |
| `$palette-color-green-b-50`  | `#afcfb5` | `var(--fkds-palette-color-green-200)` | `#aad8c0` |
| `$palette-color-green-b-15`  | `#e7f0e9` | `var(--fkds-palette-color-green-100)` | `#d9ede3` |
| `$palette-color-green-b-5`   | `#f7faf8` | `var(--fkds-palette-color-green-50)`  | `#f5faf7` |

## Yellow

| Sass-variabel i v6          | Hex i v6  | CSS-variabel i v7                      | Hex i v7  |
| --------------------------- | --------- | -------------------------------------- | --------- |
| `$palette-color-yellow-120` | `#cc980d` | `var(--fkds-palette-color-yellow-600)` | `#d6a103` |
| `$palette-color-yellow-100` | `#ffbe10` | `var(--fkds-palette-color-yellow-500)` | `#f1b604` |
| `$palette-color-yellow-85`  | `#ffc834` | `var(--fkds-palette-color-yellow-400)` | `#f2cc4d` |
| `$palette-color-yellow-50`  | `#ffdf87` | `var(--fkds-palette-color-yellow-300)` | `#f6db80` |
| `$palette-color-yellow-15`  | `#fff5db` | `var(--fkds-palette-color-yellow-100)` | `#fef4cd` |
| `$palette-color-yellow-5`   | `#fffcf3` | `var(--fkds-palette-color-yellow-50)`  | `#fffbf0` |

## Red

| Sass-variabel i v6       | Hex i v6  | CSS-variabel i v7                   | Hex i v7  |
| ------------------------ | --------- | ----------------------------------- | --------- |
| `$palette-color-red-120` | `#a21111` | `var(--fkds-palette-color-red-700)` | `#9f2024` |
| `$palette-color-red-100` | `#ca1515` | `var(--fkds-palette-color-red-600)` | `#bf272b` |
| `$palette-color-red-85`  | `#d23838` | `var(--fkds-palette-color-red-500)` | `#df3035` |
| `$palette-color-red-50`  | `#e48a8a` | `var(--fkds-palette-color-red-300)` | `#ef8a8e` |
| `$palette-color-red-15`  | `#f7dcdc` | `var(--fkds-palette-color-red-100)` | `#f9dcdc` |
| `$palette-color-red-5`   | `#fcf3f3` | `var(--fkds-palette-color-red-50)`  | `#fdf3f3` |
