---
title: "Uppgift: ER-modellering, konceptuell"
description: "Uppgift att göra en konceptuell modellering av en databas."
revision:
    "2026-12-23": "(C) ER-dokumentet är er/README.md med diagram i Mermaid, kraven på databasen följer eshopens kommandon i kmom07-10."
    "2026-02-13": "(B) Förtydliga att man kan välja vad databasen skall innehålla."
    "2026-02-08": "(A) Första utgåvan."
sidebar:
    order: 0045
---

Denna uppgift görs som en del av kmom04.

Du skall jobba med databasmodellering och skapa en ER-modell av databasen till en eshop. Detta är första delen av uppgiften och du utför den konceptuella modelleringsfasen. I kmom05 gör du den logiska och i kmom06 den fysiska.



## Förutsättning

Du kan grunderna i ER-modellering och har läst [Kokbok för databasmodellering](/kmom03/kokbok-databasmodellering/).



## Introduktion

Du jobbar igenom kokbokens steg och dokumenterar varje steg i ER-dokumentet `er/README.md` i ditt kursrepo. Diagrammen skriver du i Mermaid (`erDiagram`), som GitHub ritar direkt när du tittar på filen. När du är klar med alla tre delarna finns hela modelleringen i dokumentet.

Den databas du modellerar är den eshop som du bygger i kmom07, kmom08 och kmom10, med kommandon i ditt program. Kommandona ser du med `help` i terminalprogrammet efter `use eshop`. Det är väntat att modellen ändras när du väl bygger eshopen.



## Välj bas för din modellering

Det finns generella krav på databasen som alla skall uppfylla, därefter väljer du själv. Du bestämmer till exempel vilken typ av produkter eshopen säljer och vilka egna attribut du vill ha, så länge tabellstrukturen räcker för en eshop.



## Generella krav på databasen

Databasen behöver ett kundregister, kunder med namn och kontaktuppgifter, och ett produktregister, produkter med namn, beskrivning och inköpspris. En produkt kan tillhöra flera kategorier. En produkt som tas bort ur sortimentet skall finnas kvar, så att gamla ordrar och fakturor fortfarande stämmer.

Databasen behöver ett lager som visar hur många av varje produkt som finns och på vilken hylla de ligger. Hyllorna har en kod som `A100`. En och samma produkt kan ligga utspridd på flera hyllor.

När kunden handlar skapas en order med orderrader: vilka produkter, hur många och priset de säljs för. Det skall gå att se när ordern skapades, uppdaterades, beställdes och skickades, så att man kan visa vilken status ordern har.

Utifrån ordern skapas en plocklista som visar lagerpersonalen vilken hylla varje produkt kan hämtas från.

När ordern skickas skapas en faktura med samma rader som ordern, priset per rad och det summerade priset. Fakturan har ett förfallodatum och det syns när den betalades. Varje rad har också produktens inköpspris, så att du kan visa vinsten.



## Krav

1. Skriv kokbokens steg 1 till 6 i avsnitten "Beskrivning" och "Konceptuell modell" i `er/README.md`. Ersätt texten som står där från början.

1. Beskrivningen (steg 1) är en text med egna ord om eshopen, som täcker de generella kraven och dina egna val.

1. Entiteterna (steg 2) och relationerna (steg 3) listar du, relationerna i en matris.

1. ER-diagrammet (steg 4 till 6) skriver du i Mermaid, med kardinaliteten och därefter attributen och kandidatnycklarna. Visa diagrammet efter varje steg, eller efter steg 5 och 6 om de blir för lika.

1. Kontrollera på GitHub att diagrammen ritas.



## Avslutningsvis

Försäkra dig om att `er/README.md` innehåller dokumentation av varje steg i den konceptuella fasen.
