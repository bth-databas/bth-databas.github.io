---
title: "Uppgift: ER-modellering, fysisk"
description: "Uppgift att göra en fysisk modellering av en databas."
revision:
    "2026-12-23": "(D) Ett krav på att välja ON DELETE för varje främmande nyckel. (C) ER-dokumentet är er/README.md, DDL:en skrivs i sql/eshop/ddl.sql och API:et är eshopens kommandon."
    "2026-02-27": "(B) Lägg till krav om att visa schema.pdf, förtydliga några krav."
    "2026-02-20": "(A) Första utgåvan."
sidebar:
    order: 0065
---

Denna uppgift görs som en del av kmom06. Du jobbar vidare på uppgiften som du jobbat med i kmom04 och kmom05.

Du skall jobba med databasmodellering och skapa en ER-modell av databasen till en eshop. Detta är sista delen av uppgiften och du utför den fysiska modelleringsfasen.



## Förutsättning

Du har gjort den logiska modellen i [andra delen av uppgiften](/kmom05/uppgift-er-logisk/) och dokumenterat den i `er/README.md`.

Du har gjort övningen [Triggers i databas](/kmom06/ovning-triggers/), med avsnittet om `ON DELETE`.



## Introduktion

Du avslutar med kokbokens två sista steg: du skriver SQL-koden som skapar databasens tabeller och listar vad databasen skall kunna göra. Tabellerna skriver du i `sql/eshop/ddl.sql`, och dokumentationen i `er/README.md`.

Databasen fyller du med innehåll i kmom07, när du börjar använda den på riktigt.



## Krav

1. Skriv SQL-koden som skapar tabellerna (och eventuella vyer) i `sql/eshop/ddl.sql` (steg 9). Använd primärnycklar och främmande nycklar, och välj datatyper och `NOT NULL` med omsorg.

1. Välj för varje främmande nyckel vad som händer när raden den pekar på tas bort: `RESTRICT`, `CASCADE` eller `SET NULL`. Skriv valet i `ddl.sql` när det inte är standardvalet `RESTRICT`, och skriv kort varför i `er/README.md`. Tänk på att en produkt som finns i en order inte kan tas bort med `RESTRICT`, i kmom10 tas produkter därför bort genom att markeras som borttagna.

1. Behöver du ändra något när du skriver SQL-koden så ändrar du i `ddl.sql`, du behöver inte gå tillbaka och ändra de tidigare diagrammen.

1. Kontrollera att `db reset eshop` i programmet skapar databasen, två gånger efter varandra, och att `db check` inte visar några fel.

1. Skriv i avsnittet "Fysisk modell" i `er/README.md` vilka datatyper, index och andra val du gjorde, och rita det slutliga diagrammet i Mermaid så att det stämmer med `ddl.sql`. Ersätt texten som står där från början.

1. Lista databasens API (steg 10) i samma avsnitt. API:et är eshopens kommandon som du gör i kmom07, kmom08 och kmom10, de visas med `help` när du valt databasen med `use eshop`. Skriv kort vilka tabeller varje kommando använder.



## Avslutningsvis

Försäkra dig om att `er/README.md` innehåller dokumentation av varje steg i kokboken och att `db reset eshop` fungerar.
