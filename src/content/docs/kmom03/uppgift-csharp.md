---
title: "Uppgift: CSharp mot Classic Models"
description: "Uppgift att skriva kommandon i kursens terminalprogram som visar rapporter från databasen classicmodels."
revision:
    "2026-12-22": "(B) Kraven per kommando med exempel. Omskriven för kursens terminalprogram i app/ med tester, kunder utan säljare ska med, ER-diagrammet som PNG."
    "2026-01-30": "(A) Första utgåvan."
sidebar:
    order: 0030
---

I uppgiften skriver du två kommandon i kursens terminalprogram, `product list` och `customer list`, mot databasen classicmodels. Du lämnar också in ER-diagrammet över databasen.



## Förutsättning

Du har gjort övningarna [Databasen Classic Models](/kmom03/ovning-classicmodels/) och [CSharp med databasen Classic Models](/kmom03/ovning-csharp/).



## Krav: product list

Kommandot `product list [search]` finns i `app/Commands/Classic/ProductCommands.cs`. Du började på det i övningen.

1. Utan sökord visas alla 110 produkter, sorterade på `productCode`.
1. Kolumnerna är `productCode`, `productName`, `productLine` och `productVendor`.
1. Med ett sökord visas de produkter där sökordet finns i någon av de fyra kolumnerna. I övningen sökte du bara i `productName`, nu ska `product list Motorcycles` ge de 13 motorcyklarna och `product list S10_1678` en produkt.

```text
classicmodels> product list S10_1678
╭─────────────┬────────────────────────────────┬─────────────┬─────────────────╮
│ productCode │ productName                    │ productLine │ productVendor   │
├─────────────┼────────────────────────────────┼─────────────┼─────────────────┤
│ S10_1678    │ 1969 Harley Davidson Ultimate  │ Motorcycles │ Min Lin Diecast │
│             │ Chopper                        │             │                 │
╰─────────────┴────────────────────────────────┴─────────────┴─────────────────╯
                                    1 rader
```



## Krav: customer list

Kommandot `customer list [search]` finns i `app/Commands/Classic/CustomerCommands.cs`.

1. Utan sökord visas alla 122 kunder, sorterade på `customerNumber`. Även kunderna som inte har någon säljare ska med.
1. Kolumnerna är `customerNumber`, `customerName`, `city`, `country` och `salesRep`.
1. `salesRep` är säljarens för- och efternamn, till exempel `Gerard Hernandez`. En kund utan säljare har NULL i `salesRep`.
1. Med ett sökord visas de kunder där sökordet finns i kundnumret, namnet, staden, landet eller säljarens namn (förnamn och efternamn).

En kund utan säljare:

```text
classicmodels> customer list Havel
╭────────────────┬────────────────────┬──────────┬─────────┬──────────╮
│ customerNumber │ customerName       │ city     │ country │ salesRep │
├────────────────┼────────────────────┼──────────┼─────────┼──────────┤
│ 125            │ Havel & Zbyszek Co │ Warszawa │ Poland  │ NULL     │
╰────────────────┴────────────────────┴──────────┴─────────┴──────────╯
                                1 rader
```

En sökning på säljarens namn ger de kunder som säljaren har:

```text
classicmodels> customer list "Leslie Jennings"
╭────────────────┬─────────────────┬───────────────┬─────────┬─────────────────╮
│ customerNumber │ customerName    │ city          │ country │ salesRep        │
├────────────────┼─────────────────┼───────────────┼─────────┼─────────────────┤
│ 124            │ Mini Gifts      │ San Rafael    │ USA     │ Leslie Jennings │
│                │ Distributors    │               │         │                 │
│                │ Ltd.            │               │         │                 │
│ 129            │ Mini Wheels Co. │ San Francisco │ USA     │ Leslie Jennings │
│ 161            │ Technics Stores │ Burlingame    │ USA     │ Leslie Jennings │
│                │ Inc.            │               │         │                 │
│ 321            │ Corporate Gift  │ San Francisco │ USA     │ Leslie Jennings │
│                │ Ideas Co.       │               │         │                 │
│ 450            │ The Sharp Gifts │ San Jose      │ USA     │ Leslie Jennings │
│                │ Warehouse       │               │         │                 │
│ 487            │ Signal          │ Brisbane      │ USA     │ Leslie Jennings │
│                │ Collectibles    │               │         │                 │
│                │ Ltd.            │               │         │                 │
╰────────────────┴─────────────────┴───────────────┴─────────┴─────────────────╯
                                    6 rader
```



## Krav: allmänt

1. Sökordet skickas till databasen med `?`, inte som en del av SQL-satsen.
1. ER-diagrammet över classicmodels finns som `er/classicmodels.png`, se övningen.



## Testerna

Testerna för kmom03 går igenom när kommandona fungerar som kraven säger. När ett test misslyckas säger meddelandet vilket krav som inte är uppfyllt. Kör testerna från repots rot, inte från `app/`.

```bash
dotnet test tests --filter Kmom=03
```



## Avslutningsvis

Prova kommandona i terminalprogrammet en sista gång, till exempel `customer list Sweden` och `customer list Havel`. Kör sedan testerna och kontrollen av inlämningen, committa och pusha.

```bash
dotnet test tests --filter Kmom=03
bash scripts/check-submission.sh kmom03
git add app/Commands/Classic er/classicmodels.png
git commit -m "Uppgiften CSharp mot Classic Models"
git push
```

Kontrollen påminner om redovisningstexten och taggen tills de är klara. Taggen och pull requesten gör du först när hela kursmomentet är klart, med redovisningstexten, se [Inlämning på kmom03-sidan](/kmom03/#inlämning).
