---
title: "Uppgift: ER-modellering, logisk"
description: "Uppgift att göra en logisk modellering av en databas."
revision:
    "2026-12-23": "(C) Ett krav på att kontrollera modellen med normalisering, efter övningen. (B) ER-dokumentet är er/README.md med diagram i Mermaid."
    "2026-02-13": "(A) Första utgåvan."
sidebar:
    order: 0055
---

Denna uppgift görs som en del av kmom05. Du jobbar vidare på uppgiften som startade i kmom04.

Du skall jobba med databasmodellering och skapa en ER-modell av databasen till en eshop. Detta är andra delen av uppgiften och du utför den logiska modelleringsfasen.



## Förutsättning

Du har gjort den konceptuella modellen i [första delen av uppgiften](/kmom04/uppgift-er-konceptuell/) och dokumenterat den i `er/README.md`.

Du har gjort övningen [Normalisera eshopens orderlista](/kmom05/ovning-normalisering/).



## Introduktion

Du fortsätter med kokbokens steg och översätter den konceptuella modellen till tabeller i en relationsdatabas. Varje steg dokumenterar du i `er/README.md`, med diagrammen i Mermaid.

Läs de generella kraven på databasen i första delen igen. Tabellerna skall räcka till eshopens kommandon i kmom07, kmom08 och kmom10. Kommandona ser du med `help` i terminalprogrammet efter `use eshop`.



## Krav

1. Skriv kokbokens steg 7 och 8 i avsnittet "Logisk modell" i `er/README.md`. Ersätt texten som står där från början.

1. Visa hur du ändrar diagrammet så att det passar relationsmodellen (steg 7), till exempel hur många-till-många-relationer blir egna tabeller. Skriv kort varför.

1. Rita det logiska diagrammet i Mermaid med alla tabeller, attribut, primärnycklar (`PK`) och främmande nycklar (`FK`) (steg 8).

1. Kontrollera den logiska modellen med normalisering, som i övningen. Skriv kort i `er/README.md` vad du kontrollerade och vad du ändrade, eller varför modellen redan är i tredje normalformen.

1. Ändrar du något i den konceptuella modellen när du modellerar vidare, så uppdaterar du den och skriver vad du ändrade.



## Avslutningsvis

Försäkra dig om att `er/README.md` innehåller dokumentation av varje steg i den logiska fasen.
