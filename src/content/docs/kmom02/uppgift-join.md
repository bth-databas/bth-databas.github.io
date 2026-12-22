---
title: "Uppgift: Databasen World med JOIN"
description: "Uppgift att använda en databas och ställa frågor mot den."
revision:
    "2026-12-22": "(D) Svenska kolumnnamn, krav på HAVING, medelvärdet räknas från en vy, överkurs med underfråga, avslutning som i kmom01, tester."
    "2026-12-13": "(C) Översyn inför VT27, krav på UNION och INSERT … SELECT, rättade rapporten om officiella språk."
    "2026-01-26": "(B) Uppdaterade utskrifter av förväntat resultat."
    "2026-01-25": "(A) Första versionen."
sidebar:
    order: 0020
---

Denna uppgift görs som en del av kmom02.



## Förutsättning

Du har tillgång till ditt kursrepo.

Du har jobbat igenom övningarna [Databasen World med JOIN och rapporter](/kmom02/ovning-world-database-join/), [Databasen World med aggregerande funktioner och vyer](/kmom02/ovning-world-database-aggregation/) och [Databasen World med UNION och INSERT … SELECT](/kmom02/ovning-world-database-union/).



## Krav - Allmänt

Utför följande krav.

1. Spara all din kod i filen `sql/world/kmom02.sql`, tillsammans med kommentarer ovanför varje uppgift så att det blir enkelt att se vilken uppgift som är löst.

1. Filen ska gå att köra från början till slut utan fel, och flera gånger i rad. Kontrollera med `mariadb --table world < sql/world/kmom02.sql`.

1. När flera rader har samma värde i det du sorterar på, sortera dem på namnet så att du får samma rader som i utskriften.



## Krav - Besvara frågor

Skapa SQL-kod för att besvara följande frågor. När man kör din SQL-kod skall man se svaret på respektive fråga.

1. Visa vilket styrelseskick de olika länderna i Norden har och namnet på landets ledare.

    <details><summary>Resultat</summary>

    ```text
    +------------------------+-------------------------------+--------------------------+
    | Land                   | Styrelseskick                 | Landets ledare           |
    +------------------------+-------------------------------+--------------------------+
    | Denmark                | Constitutional Monarchy       | Margrethe II             |
    | Faroe Islands          | Part of Denmark               | Margrethe II             |
    | Finland                | Republic                      | Tarja Halonen            |
    | Iceland                | Republic                      | Ólafur Ragnar Grímsson   |
    | Norway                 | Constitutional Monarchy       | Harald V                 |
    | Svalbard and Jan Mayen | Dependent Territory of Norway | Harald V                 |
    | Sweden                 | Constitutional Monarchy       | Carl XVI Gustaf          |
    +------------------------+-------------------------------+--------------------------+
    ```

    </details>

1. Gör en rapport som visar vilka styrelseskick som är de vanligaste i världen. Visa topp fem styrelseskick.

    <details><summary>Resultat</summary>

    ```text
    +-------------------------------+---------------+
    | Styrelseskick                 | Antal länder  |
    +-------------------------------+---------------+
    | Republic                      |           122 |
    | Constitutional Monarchy       |            29 |
    | Federal Republic              |            15 |
    | Dependent Territory of the UK |            12 |
    | Monarchy                      |             5 |
    +-------------------------------+---------------+
    ```

    </details>

1. Visa landets namn och hur många språk som talas i landet. Sortera tabellen och visa först de 5 länder där flest språk talas (en rapport) och därefter de 5 länder där minst språk talas (ytterligare en rapport).

    <details><summary>Resultat</summary>

    ```text
    +--------------------+--------------+
    | Land               | Antal språk  |
    +--------------------+--------------+
    | Canada             |           12 |
    | China              |           12 |
    | India              |           12 |
    | Russian Federation |           12 |
    | United States      |           12 |
    +--------------------+--------------+
    ```

    ```text
    +------------------------+--------------+
    | Land                   | Antal språk  |
    +------------------------+--------------+
    | Anguilla               |            1 |
    | Bermuda                |            1 |
    | Bosnia and Herzegovina |            1 |
    | Cayman Islands         |            1 |
    | Cuba                   |            1 |
    +------------------------+--------------+
    ```

    </details>

1. Visa en lista med de 5 länder som har flest officiella språk.

    <details><summary>Resultat</summary>

    ```text
    +--------------+--------------+
    | Land         | Antal språk  |
    +--------------+--------------+
    | South Africa |            4 |
    | Switzerland  |            4 |
    | Belgium      |            3 |
    | Bolivia      |            3 |
    | Luxembourg   |            3 |
    +--------------+--------------+
    ```

    </details>

1. Visa de språk som är officiella i minst fem länder och i hur många länder de är officiella.

    <details><summary>Resultat</summary>

    ```text
    +------------+---------------+
    | Språk      | Antal länder  |
    +------------+---------------+
    | English    |            44 |
    | Arabic     |            22 |
    | Spanish    |            20 |
    | French     |            18 |
    | German     |             6 |
    | Portuguese |             6 |
    +------------+---------------+
    ```

    </details>

    <details><summary>Ledtråd</summary>

    * HAVING

    </details>

1. Visa en lista med de städer som har störst befolkning i världen. Visa stadens namn, landets namn, och stadens befolkning. Begränsa resultatet till 10 rader. Spara frågan som en vy, med ett namn du väljer själv, den behöver du i nästa fråga. Börja med `DROP VIEW IF EXISTS` så att filen går att köra flera gånger.

    <details><summary>Resultat</summary>

    ```text
    +-------------------+--------------------+-----------+
    | Stad              | Land               | Invånare  |
    +-------------------+--------------------+-----------+
    | Mumbai (Bombay)   | India              |  10500000 |
    | Seoul             | South Korea        |   9981619 |
    | São Paulo         | Brazil             |   9968485 |
    | Shanghai          | China              |   9696300 |
    | Jakarta           | Indonesia          |   9604900 |
    | Karachi           | Pakistan           |   9269265 |
    | Istanbul          | Turkey             |   8787958 |
    | Ciudad de México  | Mexico             |   8591309 |
    | Moscow            | Russian Federation |   8389200 |
    | New York          | United States      |   8008278 |
    +-------------------+--------------------+-----------+
    ```

    </details>


1. Använd vyn från frågan ovan och visa hur många som bor i snitt i dessa städer.

    <details><summary>Resultat</summary>

    ```text
    +--------------+
    | Medelvärde   |
    +--------------+
    | 9279731.4000 |
    +--------------+
    ```

    </details>

    <details><summary>Ledtråd</summary>

    En vy kan ha `ORDER BY` och `LIMIT`. Då innehåller vyn bara de tio städerna och du kan använda `AVG()` på den som på en tabell.

    </details>

1. __ÖVERKURS__ Visa för varje region i Europa det land som har flest invånare. Lös det med en underfråga.

    <details><summary>Resultat</summary>

    ```text
    +------------------+--------------------+-----------+
    | Region           | Land               | Invånare  |
    +------------------+--------------------+-----------+
    | Eastern Europe   | Russian Federation | 146934000 |
    | Western Europe   | Germany            |  82164700 |
    | British Islands  | United Kingdom     |  59623400 |
    | Southern Europe  | Italy              |  57680000 |
    | Nordic Countries | Sweden             |   8861400 |
    | Baltic Countries | Lithuania          |   3698500 |
    +------------------+--------------------+-----------+
    ```

    </details>

    <details><summary>Ledtråd 1</summary>

    Underfrågan räknar ut det största antalet invånare i regionen med `MAX()`. Landet ska ha just så många invånare.

    </details>

    <details><summary>Ledtråd 2</summary>

    Underfrågan kan använda kolumner från den yttre frågan. Ge den yttre tabellen ett alias och jämför med det.

    ```sql
    FROM country AS co
    WHERE
        co.Population = (
            SELECT MAX(Population)
            FROM country
            WHERE Region = co.Region
        )
    ```

    </details>



## Krav - Skapa rapporter

Skapa SQL-kod för att generera följande rapporter. Din SQL-kod skall generera **exakt samma rapport** som finns i utskriften nedan.

1. Visa de fem länder som har flest officiella språk och lista vilka språk det är, separerade med kommatecken och mellanslag.

    ```txt
    +--------------+-------------------------+----------------------------------+
    | Land         | Antal officiella språk  | Språk                            |
    +--------------+-------------------------+----------------------------------+
    | South Africa |                       4 | Afrikaans, English, Xhosa, Zulu  |
    | Switzerland  |                       4 | French, German, Italian, Romansh |
    | Belgium      |                       3 | Dutch, French, German            |
    | Bolivia      |                       3 | Aimará, Ketšua, Spanish          |
    | Luxembourg   |                       3 | French, German, Luxembourgish    |
    +--------------+-------------------------+----------------------------------+
    ```

    <details><summary>Ledtråd</summary>

    * GROUP_CONCAT

    </details>

1. Visa de nordiska länderna tillsammans med deras huvudstäder och det/de officiella språk som talas i länderna.

    ```text
    +------------------------+------------------------+-------------------+
    | Land                   | Huvudstad              | Officiella språk  |
    +------------------------+------------------------+-------------------+
    | Denmark                | København              | Danish            |
    | Faroe Islands          | Tórshavn               | Danish, Faroese   |
    | Finland                | Helsinki [Helsingfors] | Finnish, Swedish  |
    | Iceland                | Reykjavík              | Icelandic         |
    | Norway                 | Oslo                   | Norwegian         |
    | Svalbard and Jan Mayen | Longyearbyen           | Norwegian         |
    | Sweden                 | Stockholm              | Swedish           |
    +------------------------+------------------------+-------------------+
    ```

    <details><summary>Ledtråd 1</summary>

    ```sql
    GROUP_CONCAT(xxx ORDER BY xxx ASC SEPARATOR xxx)
    ```

    </details>

    <details><summary>Ledtråd 2</summary>

    ```sql
    GROUP_CONCAT(cl.Language ORDER BY cl.Language SEPARATOR ', ')
    ```

    </details>

1. __ÖVERKURS UTMANING__ Klarar du av att skapa en **exakt likadan rapport** som visar vilka språk som talas mest, baserat på antalet invånare i respektive land som talar språket?

    Du får ledtrådar om du vill. Försök först med hjälp av manualen och använd AI som en sista utväg.

    <details><summary>Ledtråd 1</summary>

    ```sql
    FROM countrylanguage AS cl
        JOIN country AS co
    ```

    </details>

    <details><summary>Ledtråd 2</summary>

    * SUM()

    * cl.Percentage / 100 * co.Population

    </details>

    <details><summary>Ledtråd 3</summary>

    * GROUP BY cl.Language

    </details>

    <details><summary>Ledtråd 4</summary>

    * LPAD, FORMAT, sv_SE

    </details>

    ```txt
    +------------+-----------------+
    | Språk      | Antal           |
    +------------+-----------------+
    | Chinese    |   1 191 843 539 |
    | Hindi      |     405 633 070 |
    | Spanish    |     355 029 462 |
    | English    |     347 077 867 |
    | Arabic     |     233 839 239 |
    | Bengali    |     209 304 719 |
    | Portuguese |     177 595 269 |
    +------------+-----------------+
    ```



## Krav - UNION och INSERT … SELECT

1. Gör en gemensam namnlista med de nordiska länderna och deras huvudstäder. Använd UNION. Din SQL-kod skall generera **exakt samma rapport** som utskriften.

    ```text
    +------------------------+-----------+
    | Namn                   | Typ       |
    +------------------------+-----------+
    | Denmark                | Land      |
    | Faroe Islands          | Land      |
    | Finland                | Land      |
    | Helsinki [Helsingfors] | Huvudstad |
    | Iceland                | Land      |
    | København              | Huvudstad |
    | Longyearbyen           | Huvudstad |
    | Norway                 | Land      |
    | Oslo                   | Huvudstad |
    | Reykjavík              | Huvudstad |
    | Stockholm              | Huvudstad |
    | Svalbard and Jan Mayen | Land      |
    | Sweden                 | Land      |
    | Tórshavn               | Huvudstad |
    +------------------------+-----------+
    ```

1. Skapa tabellen `continent_summary` med kolumnerna `continent`, `countries` och `population`. Fyll den med en enda `INSERT … SELECT` som räknar antalet länder och summerar befolkningen per kontinent i tabellen `country`. Börja med `DROP TABLE IF EXISTS continent_summary` så att filen går att köra flera gånger. Kolumntyperna väljer du själv, men tänk på att befolkningen i Asien inte får plats i en `INT`.

1. Visa innehållet i `continent_summary` som en rapport, sorterad på befolkning. Din SQL-kod skall generera **exakt samma rapport** som utskriften.

    ```text
    +---------------+---------------+------------+
    | Kontinent     | Antal länder  | Befolkning |
    +---------------+---------------+------------+
    | Asia          |            51 | 3705025700 |
    | Africa        |            58 |  784475000 |
    | Europe        |            46 |  730074600 |
    | North America |            37 |  482993000 |
    | South America |            14 |  345780000 |
    | Oceania       |            28 |   30401150 |
    | Antarctica    |             5 |          0 |
    +---------------+---------------+------------+
    ```



## Testerna

Kursrepot har tester för uppgiften. De läser in en kopia av databasen world, kör din fil och letar efter varje svar bland resultaten. En fråga ska visa rätt rader i rätt ordning, en rapport ska vara exakt likadan med samma rubriker. Filen körs två gånger i rad, och testerna kontrollerar också vyn och tabellen `continent_summary`. Överkursen testas inte. När ett test misslyckas säger meddelandet vilken fråga eller rapport det gäller. Kör testerna från repots rot.

```bash
dotnet test tests --filter Kmom=02
```

Testerna körs också i GitHub Actions när du pushar taggen.



## Avslutningsvis

Kör filen en sista gång och se att alla svar och rapporter skrivs ut utan fel. Kör sedan testerna och kontrollen av inlämningen, committa och pusha.

```bash
mariadb --table world < sql/world/kmom02.sql
dotnet test tests --filter Kmom=02
bash scripts/check-submission.sh kmom02
git add sql/world/kmom02.sql
git commit -m "Uppgiften Databasen World med JOIN"
git push
```

Kontrollen påminner om redovisningstexten och taggen tills de är klara. Taggen sätter du först när hela kursmomentet är klart, med redovisningstexten, se [Inlämning på kmom02-sidan](/kmom02/#inlämning).
