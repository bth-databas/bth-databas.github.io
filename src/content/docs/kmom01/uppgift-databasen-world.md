---
title: "Uppgift: Databasen World"
description: "Uppgift att använda en databas och ställa frågor mot den."
revision:
    "2026-12-22": "(C) Sorteringen i rapporten utskriven, filen i sql/world/."
    "2026-12-13": "(B) Översyn inför VT27."
    "2026-01-09": "(A) Första versionen."
sidebar:
    order: 0010
---

Denna uppgift görs som en del av kmom01.

## Förutsättning

Du har tillgång till ditt kursrepo.

Du har jobbat igenom "[Övning databasen World: SELECT och rapporter](/kmom01/ovning-world-database-with-select/)".



## Krav - Allmänt

Utför följande krav.

1. Spara all din kod i filen `sql/world/kmom01.sql`, tillsammans med kommentarer ovanför varje uppgift så att det blir enkelt att se vilken uppgift som är löst.

1. Filen skall gå att köra i sin helhet mot databasen world, utan fel. Kontrollera det från roten av ditt kursrepo.

    ```bash
    mariadb --table world < sql/world/kmom01.sql
    ```



## Krav - Besvara frågor

Skapa SQL-kod för att besvara följande frågor. När man kör din SQL-kod skall man se svaret på respektive fråga.

1. Visa alla länder som ligger i Norden (Region) och sortera dem i stigande ordning efter befolkning. Visa ländernas namn, region och befolkning.

1. Hitta alla länder som ligger i Europa och har en befolkning större än 10 miljoner. Visa ländernas namn, kontinent och befolkning. Sortera tabellen i sjunkande ordning efter befolkning.

1. Hitta alla länder som har "United" i sitt namn. Visa ländernas namn och region. Sortera tabellen i stigande ordning efter namn. Ledtråd är att använda operatorn LIKE.

1. Visa de 5 länder som har den minsta landytan (SurfaceArea). Visa ländernas namn och landyta. Sortera tabellen i stigande ordning efter landyta.

1. Lista alla länder som blev självständiga (IndepYear) någon gång mellan år 1980 och 1990. Visa ländernas namn och år för självständighet. Sortera tabellen i stigande ordning efter år för självständighet.



## Krav - Skapa rapporter

Skapa SQL-kod för att generera följande rapporter. Din SQL-kod skall generera **exakt samma rapport** som finns i utskriften nedan.

1. Slå ihop tabellerna country och city för att visa alla länder i norden och deras huvudstäder. Visa regionen, landets namn och huvudstadens namn samt hur många som bor i huvudstaden. Sortera efter huvudstadens namn och byt ut rubrikerna i resultatet för att göra dem mer beskrivande.

```txt
+------------------+------------------------+------------------------+-----------------+
| Region           | Land                   | Huvudstad              | Antal invånare  |
+------------------+------------------------+------------------------+-----------------+
| Nordic Countries | Finland                | Helsinki [Helsingfors] |          555474 |
| Nordic Countries | Denmark                | København              |          495699 |
| Nordic Countries | Svalbard and Jan Mayen | Longyearbyen           |            1438 |
| Nordic Countries | Norway                 | Oslo                   |          508726 |
| Nordic Countries | Iceland                | Reykjavík              |          109184 |
| Nordic Countries | Sweden                 | Stockholm              |          750348 |
| Nordic Countries | Faroe Islands          | Tórshavn               |           14542 |
+------------------+------------------------+------------------------+-----------------+
```

__ÖVERKURS UTMANING__ Klarar du även av att skapa följande variant på rapporten? Du ser vad som är skillnaden under "Antal invånare"? 

Du får tre ledtrådar, om du vill. Försök först med manualen och använd din AI-kompis som en sista utväg.

<details><summary>Ledtråd 1</summary>

* FORMAT

</details>

<details><summary>Ledtråd 2</summary>

* sv_SE

</details>

<details><summary>Ledtråd 3</summary>

* LPAD

</details>

```txt
+------------------+------------------------+------------------------+-----------------+
| Region           | Land                   | Huvudstad              | Antal invånare  |
+------------------+------------------------+------------------------+-----------------+
| Nordic Countries | Finland                | Helsinki [Helsingfors] |         555 474 |
| Nordic Countries | Denmark                | København              |         495 699 |
| Nordic Countries | Svalbard and Jan Mayen | Longyearbyen           |           1 438 |
| Nordic Countries | Norway                 | Oslo                   |         508 726 |
| Nordic Countries | Iceland                | Reykjavík              |         109 184 |
| Nordic Countries | Sweden                 | Stockholm              |         750 348 |
| Nordic Countries | Faroe Islands          | Tórshavn               |          14 542 |
+------------------+------------------------+------------------------+-----------------+
```



## Avslutningsvis

Kör filen en sista gång och se att alla svar och rapporter skrivs ut utan fel. Kör sedan kontrollen av inlämningen, committa och pusha.

```bash
mariadb --table world < sql/world/kmom01.sql
bash scripts/check-submission.sh kmom01
git add sql/world/kmom01.sql
git commit -m "Uppgiften Databasen World"
git push
```

Kontrollen påminner om redovisningstexten och taggen tills de är klara. Hur du lämnar in står under [Inlämning på kmom01-sidan](/kmom01/#inlämning).
