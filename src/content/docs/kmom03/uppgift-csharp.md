---
title: "Uppgift: CSharp mot Classic Models"
description: "Uppgift att skriva kommandon i kursens terminalprogram som visar rapporter från databasen classicmodels."
revision:
    "2026-12-22": "(B) Omskriven för kursens terminalprogram i app/ med tester, kunder utan säljare ska med, ER-diagrammet som PNG."
    "2026-01-30": "(A) Första utgåvan."
sidebar:
    order: 0030
---

I uppgiften skriver du två kommandon i kursens terminalprogram, `product list` och `customer list`, mot databasen classicmodels. Du lämnar också in ER-diagrammet över databasen.



## Förutsättning

Du har gjort övningarna [Databasen Classic Models](/kmom03/ovning-classicmodels/) och [CSharp med databasen Classic Models](/kmom03/ovning-csharp/).



## Krav

1. Kommandot `product list [search]` i `app/Commands/Classic/ProductCommands.cs` visar alla produkter, sorterade på produktkoden, med kolumnerna `productCode`, `productName`, `productLine` och `productVendor`. Med ett sökord visas bara de produkter där sökordet finns i någon av de fyra kolumnerna. I övningen sökte du bara i `productName`, nu ska `product list Motorcycles` också hitta motorcyklarna.

1. Kommandot `customer list [search]` i `app/Commands/Classic/CustomerCommands.cs` visar alla kunder, sorterade på kundnumret, med kolumnerna `customerNumber`, `customerName`, `city`, `country` och `salesRep`. Kolumnen `salesRep` är säljarens för- och efternamn, till exempel `Gerard Hernandez`.

1. Alla 122 kunder ska komma med i `customer list`, även de som inte har någon säljare. För dem är `salesRep` NULL.

1. Med ett sökord visar `customer list` bara de kunder där sökordet finns i kundnumret, namnet, staden, landet eller säljarens namn. `customer list "Leslie Jennings"` visar alltså de kunder som Leslie Jennings är säljare för.

1. Sökordet skickas till databasen med `?`, inte som en del av SQL-satsen.

1. ER-diagrammet över classicmodels finns som `er/classicmodels.png`, se övningen.

Testerna för kmom03 går igenom när kommandona fungerar som kraven säger.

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
