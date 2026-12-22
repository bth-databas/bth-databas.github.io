---
title: "Uppgift: Databasen World"
description: "Uppgift att använda en databas och ställa frågor mot den."
revision:
    "2026-12-22": "(C) Sorteringen i rapporten utskriven, filen i sql/world/, tester."
    "2026-12-13": "(B) Översyn inför VT27."
    "2026-01-09": "(A) Första versionen."
sidebar:
    order: 0010
---

Denna uppgift görs som en del av kmom01.

## Förutsättning

Du har tillgång till ditt kursrepo.

Du har jobbat igenom "[Övning: Databasen World med SELECT och rapporter](/kmom01/ovning-world-database-with-select/)".



## Krav - Allmänt

Utför följande krav.

1. Spara all din kod i filen `sql/world/kmom01.sql`, tillsammans med kommentarer ovanför varje uppgift så att det blir enkelt att se vilken uppgift som är löst.

1. Filen skall gå att köra i sin helhet mot databasen world, utan fel. Kontrollera det från roten av ditt kursrepo.

    ```bash
    mariadb --table world < sql/world/kmom01.sql
    ```



## Krav - Besvara frågor

Skapa SQL-kod för att besvara följande frågor. När man kör din SQL-kod skall man se svaret på respektive fråga. Försök själv först, och jämför sedan med det rätta svaret under frågan.

1. Visa alla länder som ligger i Norden (Region) och sortera dem i stigande ordning efter befolkning. Visa ländernas namn, region och befolkning.

    <details>
    <summary>Rätt svar</summary>

    ```text
    +------------------------+------------------+------------+
    | Name                   | Region           | Population |
    +------------------------+------------------+------------+
    | Svalbard and Jan Mayen | Nordic Countries |       3200 |
    | Faroe Islands          | Nordic Countries |      43000 |
    | Iceland                | Nordic Countries |     279000 |
    | Norway                 | Nordic Countries |    4478500 |
    | Finland                | Nordic Countries |    5171300 |
    | Denmark                | Nordic Countries |    5330000 |
    | Sweden                 | Nordic Countries |    8861400 |
    +------------------------+------------------+------------+
    ```

    </details>

1. Hitta alla länder som ligger i Europa och har en befolkning större än 10 miljoner. Visa ländernas namn, kontinent och befolkning. Sortera tabellen i sjunkande ordning efter befolkning.

    <details>
    <summary>Rätt svar</summary>

    ```text
    +--------------------+-----------+------------+
    | Name               | Continent | Population |
    +--------------------+-----------+------------+
    | Russian Federation | Europe    |  146934000 |
    | Germany            | Europe    |   82164700 |
    | United Kingdom     | Europe    |   59623400 |
    | France             | Europe    |   59225700 |
    | Italy              | Europe    |   57680000 |
    | Ukraine            | Europe    |   50456000 |
    | Spain              | Europe    |   39441700 |
    | Poland             | Europe    |   38653600 |
    | Romania            | Europe    |   22455500 |
    | Netherlands        | Europe    |   15864000 |
    | Yugoslavia         | Europe    |   10640000 |
    | Greece             | Europe    |   10545700 |
    | Czech Republic     | Europe    |   10278100 |
    | Belgium            | Europe    |   10239000 |
    | Belarus            | Europe    |   10236000 |
    | Hungary            | Europe    |   10043200 |
    +--------------------+-----------+------------+
    ```

    </details>

1. Hitta alla länder som har "United" i sitt namn. Visa ländernas namn och region. Sortera tabellen i stigande ordning efter namn. Ledtråd är att använda operatorn LIKE.

    <details>
    <summary>Rätt svar</summary>

    ```text
    +--------------------------------------+----------------------+
    | Name                                 | Region               |
    +--------------------------------------+----------------------+
    | United Arab Emirates                 | Middle East          |
    | United Kingdom                       | British Islands      |
    | United States                        | North America        |
    | United States Minor Outlying Islands | Micronesia/Caribbean |
    +--------------------------------------+----------------------+
    ```

    </details>

1. Visa de 5 länder som har den minsta landytan (SurfaceArea). Visa ländernas namn och landyta. Sortera tabellen i stigande ordning efter landyta.

    <details>
    <summary>Rätt svar</summary>

    ```text
    +-------------------------------+-------------+
    | Name                          | SurfaceArea |
    +-------------------------------+-------------+
    | Holy See (Vatican City State) |        0.40 |
    | Monaco                        |        1.50 |
    | Gibraltar                     |        6.00 |
    | Tokelau                       |       12.00 |
    | Cocos (Keeling) Islands       |       14.00 |
    +-------------------------------+-------------+
    ```

    </details>

1. Lista alla länder som blev självständiga (IndepYear) åren 1980 till 1990, båda åren inräknade. Visa ländernas namn och år för självständighet. Sortera tabellen i stigande ordning efter år för självständighet och därefter efter namn.

    <details>
    <summary>Rätt svar</summary>

    ```text
    +---------------------------------+-----------+
    | Name                            | IndepYear |
    +---------------------------------+-----------+
    | Vanuatu                         |      1980 |
    | Zimbabwe                        |      1980 |
    | Antigua and Barbuda             |      1981 |
    | Belize                          |      1981 |
    | Saint Kitts and Nevis           |      1983 |
    | Brunei                          |      1984 |
    | Marshall Islands                |      1990 |
    | Micronesia, Federated States of |      1990 |
    | Namibia                         |      1990 |
    +---------------------------------+-----------+
    ```

    </details>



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



## Testerna

Kursrepot har tester för uppgiften. De läser in en kopia av databasen world, kör din fil och letar efter varje svar bland resultaten. En fråga ska visa rätt rader i rätt ordning, en rapport ska vara exakt likadan med samma rubriker. Överkursen testas inte. När ett test misslyckas säger meddelandet vilken fråga eller rapport det gäller. Kör testerna från repots rot.

```bash
dotnet test tests --filter Kmom=01
```

Testerna körs också i GitHub Actions när du pushar taggen.



## Avslutningsvis

Kör filen en sista gång och se att alla svar och rapporter skrivs ut utan fel. Kör sedan testerna och kontrollen av inlämningen, committa och pusha.

```bash
mariadb --table world < sql/world/kmom01.sql
dotnet test tests --filter Kmom=01
bash scripts/check-submission.sh kmom01
git add sql/world/kmom01.sql
git commit -m "Uppgiften Databasen World"
git push
```

Kontrollen påminner om redovisningstexten och taggen tills de är klara. Taggen sätter du först när hela kursmomentet är klart, med redovisningstexten, se [Inlämning på kmom01-sidan](/kmom01/#inlämning).
