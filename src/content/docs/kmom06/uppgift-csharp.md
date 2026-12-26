---
title: "Uppgift: CSharp bank med triggers"
description: "Uppgift att låta kunderna sälja och köpa saker i banken och logga händelserna med triggers."
revision:
    "2026-12-26": "(E) Ett självtest före testerna. item sell heter item price och kan ta bort en sak från försäljning. Kravet på backup är borttaget, backupen görs i övningen. Förklaring av kravet på collation. (D) item list visar created och updated."
    "2026-12-23": "(C) Tabellen log och triggern account_update finns redan från övningen. (B) Omskriven för kursens terminalprogram i app/ med tester. Kunderna säljer och köper saker med item sell och item buy, triggrarna loggar i tabellen log och databasen sparas med db backup. Borttaget: egen meny, kommandot items med UNION (marketplace finns inte längre), bank.puml och roslynator."
    "2026-02-20": "(A) Första utgåvan."
sidebar:
    order: 0060
---

I uppgiften kan kunderna sälja och köpa saker av varandra, och varje händelse i banken loggas av triggrar.

Uppgiften bygger vidare på banken från kmom04 och kmom05.



## Förutsättning

Du har gjort övningen [Triggers i databas](/kmom06/ovning-triggers/) och uppgifterna i kmom04 och kmom05.



## Krav: sälja och köpa saker

1. En sak kan vara till salu. Tabellen `item` får kolumnen `price`, som är NULL när saken inte är till salu.
1. Några av sakerna i `insert.sql` är till salu och några är det inte.
1. `item list` visar också kolumnen `price`, efter `product`.
1. `item price <item_id> [price]` lägger ut saken till försäljning för priset. Kunden äger fortfarande saken och inga pengar flyttas. Utan pris, eller med priset 0, är saken inte längre till salu. Finns inte saken, eller är ett pris inte större än avgiften 0.01, blir det ett fel.
1. `item buy <customer_id> <item_id>` låter kunden köpa saken. Köparen betalar priset från sitt första konto, det med lägst kontonummer, till säljarens första konto. Som vid en flytt går 0.01 till det hemliga kontot. Köparen äger sedan saken och den är inte längre till salu.
1. Köpet görs i en transaktion. Det blir ett fel, och ingenting ändras, om saken inte finns eller inte är till salu, om kunden redan äger saken eller om kunden inte har tillräckligt med pengar på kontot.
1. Kommandona anropar lagrade procedurer, som tidigare.

```text
bank> item price 1 3.5
╭─────────┬─────────────┬──────────┬────────────┬─────────┬───────┬─────────────────────┬─────────────────────╮
│ item_id │ customer_id │ customer │ product_id │ product │ price │ created             │ updated             │
├─────────┼─────────────┼──────────┼────────────┼─────────┼───────┼─────────────────────┼─────────────────────┤
│ 1       │ 1           │ Adam     │ 1          │ Svärd   │ 3.50  │ 2026-12-26 10:07:36 │ 2026-12-26 10:12:05 │
╰─────────┴─────────────┴──────────┴────────────┴─────────┴───────┴─────────────────────┴─────────────────────╯
                                                    1 rader
bank> item buy 2 1
╭─────────┬─────────────┬──────────┬────────────┬─────────┬───────┬─────────────────────┬─────────────────────╮
│ item_id │ customer_id │ customer │ product_id │ product │ price │ created             │ updated             │
├─────────┼─────────────┼──────────┼────────────┼─────────┼───────┼─────────────────────┼─────────────────────┤
│ 1       │ 2           │ Eva      │ 1          │ Svärd   │ NULL  │ 2026-12-26 10:07:36 │ 2026-12-26 10:13:40 │
╰─────────┴─────────────┴──────────┴────────────┴─────────┴───────┴─────────────────────┴─────────────────────╯
                                                    1 rader
```

`updated` har fått en ny tid vid båda ändringarna. Eva har betalat 3.50 från kontot 2222, Adam har fått 3.49 på kontot 1111 och det hemliga kontot har fått 0.01.



## Krav: logga med triggrar

Tabellen `log` och triggern som loggar saldona gjorde du redan i övningen. Här loggar du också sakerna.

1. Tabellen `log` sparar händelserna, med (minst) kolumnerna `log_id`, `created`, `what`, `account_id`, `balance` och `amount`. `created` får sitt värde automatiskt.
1. En trigger loggar varje ändring av ett saldo i `account`, med kontot, det nya saldot och hur mycket det ändrades.
1. Triggrar loggar när en sak läggs till eller tas bort i `item`, när den läggs ut till eller tas bort från försäljning och när den byter ägare. Texten i `what` ska beskriva händelsen tydligt, till exempel "Sak 1 såldes av kund 1 till kund 2".
1. `log list [limit] [search]` visar de senaste händelserna först, högst `limit` stycken (20 om inget anges), med kolumnerna `log_id`, `created`, `what`, `account_id`, `balance` och `amount`. Med ett sökord visas de händelser där sökordet finns i tiden, texten eller kontot.

```text
bank> log list 4
╭────────┬─────────────────────┬────────────────────────────────────┬────────────┬─────────┬────────╮
│ log_id │ created             │ what                               │ account_id │ balance │ amount │
├────────┼─────────────────────┼────────────────────────────────────┼────────────┼─────────┼────────┤
│ 11     │ 2026-12-23 10:07:36 │ Sak 1 såldes av kund 1 till kund 2 │ NULL       │ NULL    │ 3.50   │
│ 10     │ 2026-12-23 10:07:36 │ Saldot ändrades                    │ 0000       │ 0.01    │ 0.01   │
│ 9      │ 2026-12-23 10:07:36 │ Saldot ändrades                    │ 1111       │ 13.49   │ 3.49   │
│ 8      │ 2026-12-23 10:07:36 │ Saldot ändrades                    │ 2222       │ 3.50    │ -3.50  │
╰────────┴─────────────────────┴────────────────────────────────────┴────────────┴─────────┴────────╯
                                               4 rader
```

Dina `log_id` blir troligen andra, triggern från övningen loggar också.



## Krav: collation

1. `db check` visar att alla tabeller och kolumner har databasens collation, `utf8mb4_unicode_ci`.

`db reset` skapar databasen med collation `utf8mb4_unicode_ci`, reglerna för hur tecken jämförs och sorteras (se [kmom01](/kmom01/ovning-world-database-with-select/)). Tabellerna och kolumnerna ärver den, så kravet är uppfyllt så länge du inte skriver `CHARSET` eller `COLLATE` i `CREATE TABLE`. Det händer lättast när du kopierar SQL från en backup eller låter ett verktyg som DBeaver skriva den. Har en tabell eller kolumn en annan collation visar `db check` vilken.



## Självtest

Testa banken själv innan du kör testerna. Börja med `db reset bank` och ha både terminalprogrammet och `mariadb bank` öppna.

1. Kör `SHOW TRIGGERS;` i `mariadb`. Vilka triggrar finns, och på vilken tabell och händelse sitter de?
1. Lägg ut sak 1 till försäljning med `item price 1 3`, ta bort den igen med `item price 1` och låt Eva försöka köpa den med `item buy 2 1`. Vad står i `log list 3`?
1. Lägg ut sak 1 igen och låt Doe, som inte har några pengar, försöka köpa den med `item buy 3 1`. Jämför saldona och loggen före och efter.
1. Gå förbi programmet: ändra ett saldo med `UPDATE account SET balance = balance + 5 WHERE account_id = '3333';` och ta bort en sak med `DELETE FROM item WHERE item_id = 1;` i `mariadb`. Kommer det med i loggen?
1. Gör samma `UPDATE` i en transaktion som du rullar tillbaka: `START TRANSACTION;`, `UPDATE ...`, `SELECT COUNT(*) FROM log;`, `ROLLBACK;` och `SELECT COUNT(*) FROM log;` igen. Vad hände med loggraden?

<details>
<summary>Vad du borde se</summary>

1. Triggern för saldot från övningen, på `UPDATE` av `account`, och dina triggrar på `item` för `INSERT`, `UPDATE` och `DELETE`.
1. Köpet stoppas, saken är inte till salu. Loggen visar att saken lades ut och att den inte längre är till salu, men inget köp.
1. Köpet stoppas med ditt felmeddelande, och varken saldona eller loggen har ändrats.
1. Ja, båda loggas. Triggrarna sitter i databasen och körs vem som än ändrar i tabellen, programmet, `mariadb` eller någon annan.
1. Loggraden fanns inne i transaktionen men försvann med `ROLLBACK`. Triggern körs i samma transaktion som ändringen, så loggen visar bara det som verkligen sparades.

</details>



## Testerna

Testerna för kmom06 skapar databasen `bank_test` från dina filer i `sql/bank/` och kör kommandona mot den. Testerna för kmom04 och kmom05 ska fortfarande gå igenom. Kör testerna från repots rot.

```bash
bash scripts/test.sh kmom06
```



## Avslutningsvis

Gör självtestet och kör `db reset` när du vill börja om. Kör sedan testerna och kontrollen av inlämningen, committa och pusha.

```bash
bash scripts/test.sh kmom06
bash scripts/check-submission.sh kmom06
git add app/Commands/Bank sql/bank
git commit -m "Uppgiften CSharp bank med triggers"
git push
```

Taggen och pull requesten gör du när hela kursmomentet är klart, med redovisningstexten, se [Inlämning på kmom06-sidan](/kmom06/#inlämning).
