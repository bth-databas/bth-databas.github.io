---
title: "Uppgift: Eshop med lager"
description: "Uppgift att bygga ett lager med hyllor i databasen eshop, lägga till index och ta en backup."
revision:
    "2026-12-26": "(D) Förklaring av kravet på collation."
    "2026-12-23": "(C) Omskriven för kursens terminalprogram i app/ med tester. Kommandona shelf list och inv list/add/del, minst tre egna index och en backup med db backup i sql/eshop/backup.sql. Borttaget: eget C#-projekt i kmom/08/Eshop, egen meny, setup.sql, eshop.puml, roslynator och mariadb-dump för hand."
    "2026-03-09": "(B) Förtydliga hur backupen tas och att det är den som används vid rättning."
    "2026-03-08": "(A) Första utgåvan."
sidebar:
    order: 0080
---

Du bygger ett lager till eshopen. Lagret består av hyllor och på varje hylla ligger produkter. Du lägger till index för de frågor som eshopen ställer och tar en backup av databasen.

Eshopen blir klar i projektet i kmom10, så koden du skriver nu är en del av din slutliga inlämning.



## Förutsättning

Du har gjort övningen [Index och prestanda i databas](/kmom08/ovning-index-och-prestanda/) och uppgiften [Eshop med order och orderrader](/kmom07/uppgift-eshop/) i kmom07.



## Krav: lagret

1. Lagret är uppdelat i hyllor. Varje hylla har ett unikt id som är en bokstav följd av tre siffror, till exempel `A100`, `A101` eller `Z999`.
1. `insert.sql` skapar minst 5 hyllor, varav minst två är tomma.
1. En hylla kan ha flera olika produkter, och en produkt kan ligga på flera hyllor. Databasen sätter ingen gräns för hur produkterna placeras.
1. Uppdatera den fysiska modellen i `er/README.md` när du ändrar i `ddl.sql`.



## Krav: kommandon

1. `shelf list [search]` visar hyllorna med (minst) kolumnen `shelf_id`.
1. `inv list [search]` visar alla hyllor och produkterna på dem med (minst) kolumnerna `shelf_id`, `product_id`, `name` och `qty`. En tom hylla visas också, utan produkt.
1. `inv list` söker (minst) i hyllans id, produktens id och produktens namn.
1. `inv add <shelf_id> <product_id> <qty>` lägger produkten på hyllan. Ligger produkten redan där räknas antalet upp.
1. `inv del <shelf_id> <product_id> <qty>` tar bort antalet av produkten från hyllan. Antalet kan bli negativt, då har någon räknat fel i lagret. Har du en `CHECK` på antalet i `ddl.sql` behöver den tas bort.
1. `inv add` och `inv del` visar hyllan och produkten efteråt.
1. Det blir ett fel om hyllan eller produkten inte finns.

```text
eshop> inv list A10
╭──────────┬────────────┬───────────────┬──────╮
│ shelf_id │ product_id │ name          │ qty  │
├──────────┼────────────┼───────────────┼──────┤
│ A100     │ 1          │ Kaffekopp     │ 50   │
│ A100     │ 2          │ Tekanna       │ 10   │
│ A101     │ 3          │ Kaffebryggare │ 5    │
│ A101     │ 4          │ Mjölkskummare │ 8    │
│ A101     │ 7          │ Termos        │ 12   │
│ A102     │ NULL       │ NULL          │ NULL │
╰──────────┴────────────┴───────────────┴──────╯
                    6 rader
eshop> inv add A102 3 5
╭──────────┬────────────┬───────────────┬─────╮
│ shelf_id │ product_id │ name          │ qty │
├──────────┼────────────┼───────────────┼─────┤
│ A102     │ 3          │ Kaffebryggare │ 5   │
╰──────────┴────────────┴───────────────┴─────╯
                    1 rader
```

<details>
<summary>Tips: räkna upp antalet</summary>

`INSERT ... ON DUPLICATE KEY UPDATE` lägger till raden om den inte finns och uppdaterar den annars. Det kräver en primärnyckel eller ett unikt index som säger att en produkt bara finns en gång per hylla.

</details>



## Krav: index och collation

1. Databasen har minst tre egna index, utöver primärnycklarna och de index som skapas för de främmande nycklarna. Ett unikt index räknas. Välj dem utifrån de frågor som kommandona ställer, i lagret eller i kmom07. Lägg dem i `ddl.sql` och skriv i den fysiska modellen i `er/README.md` varför du valde dem.
1. Alla tabeller och kolumner har databasens collation. `db check` visar det.

`db reset` skapar databasen med collation `utf8mb4_unicode_ci`, reglerna för hur tecken jämförs och sorteras (se [kmom01](/kmom01/ovning-world-database-with-select/)). Tabellerna och kolumnerna ärver den, så kravet är uppfyllt så länge du inte skriver `CHARSET` eller `COLLATE` i `CREATE TABLE`. Det händer lättast när du kopierar SQL från en backup eller låter ett verktyg som DBeaver skriva den. Har en tabell eller kolumn en annan collation visar `db check` vilken.



## Krav: backup

1. När du är klar tar du en backup med `db backup` i terminalprogrammet. Den sparas i `sql/eshop/backup.sql` och committas.
1. Backupen kan läsas in i en annan databas med `db restore` och har med tabellerna, innehållet, procedurerna, funktionerna och triggrarna.

```text
eshop> db backup
Backup av eshop sparad i sql/eshop/backup.sql.
eshop> db restore eshop_copy
sql/eshop/backup.sql är inläst i databasen eshop_copy.
```

Det är backupen som visar hur din databas såg ut när du lämnade in. Ta en ny backup när du har ändrat i databasen.



## Testerna

Testerna för kmom08 skapar databasen `eshop_test` från dina filer i `sql/eshop/` och kör kommandona mot den. De läser också in din backup. Testerna för tidigare kursmoment ska fortfarande gå igenom.

```bash
bash scripts/test.sh kmom08
```



## Avslutningsvis

Prova kommandona: lägg en produkt på en tom hylla, lägg till fler av samma produkt och ta bort några. Kontrollera att antalet blir rätt och att de tomma hyllorna syns. Ta sedan backupen, kör testerna och kontrollen av inlämningen, committa och pusha.

```bash
bash scripts/test.sh kmom08
bash scripts/check-submission.sh kmom08
git add app/Commands/Eshop sql/eshop er
git commit -m "Uppgiften eshop med lager"
git push
```

Taggen gör du när hela kursmomentet är klart, med redovisningstexten, se [Inlämning på kmom08-sidan](/kmom08/#inlämning).
