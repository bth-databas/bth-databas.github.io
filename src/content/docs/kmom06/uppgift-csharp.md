---
title: "Uppgift: CSharp bank med triggers"
description: "Uppgift att låta kunderna sälja och köpa saker i banken, logga händelserna med triggers och ta en backup av databasen."
revision:
    "2026-12-26": "(D) item list visar created och updated."
    "2026-12-23": "(C) Tabellen log och triggern account_update finns redan från övningen. (B) Omskriven för kursens terminalprogram i app/ med tester. Kunderna säljer och köper saker med item sell och item buy, triggrarna loggar i tabellen log och databasen sparas med db backup. Borttaget: egen meny, kommandot items med UNION (marketplace finns inte längre), bank.puml och roslynator."
    "2026-02-20": "(A) Första utgåvan."
sidebar:
    order: 0060
---

I uppgiften kan kunderna sälja och köpa saker av varandra, och varje händelse i banken loggas av triggrar. Till sist tar du en backup av hela databasen, med tabeller, innehåll, procedurer och triggrar.

Uppgiften bygger vidare på banken från kmom04 och kmom05.



## Förutsättning

Du har gjort övningen [Triggers i databas](/kmom06/ovning-triggers/) och uppgifterna i kmom04 och kmom05.



## Krav: sälja och köpa saker

1. En sak kan vara till salu. Tabellen `item` får kolumnen `price`, som är NULL när saken inte är till salu.
1. Några av sakerna i `insert.sql` är till salu och några är det inte.
1. `item list` visar också kolumnen `price`, efter `product`.
1. `item sell <item_id> <price>` lägger ut saken till försäljning för priset. Kunden äger fortfarande saken och inga pengar flyttas. Finns inte saken, eller är priset inte större än avgiften 0.01, blir det ett fel.
1. `item buy <customer_id> <item_id>` låter kunden köpa saken. Köparen betalar priset från sitt första konto, det med lägst kontonummer, till säljarens första konto. Som vid en flytt går 0.01 till det hemliga kontot. Köparen äger sedan saken och den är inte längre till salu.
1. Köpet görs i en transaktion. Det blir ett fel, och ingenting ändras, om saken inte finns eller inte är till salu, om kunden redan äger saken eller om kunden inte har tillräckligt med pengar på kontot.
1. Kommandona anropar lagrade procedurer, som tidigare.

```text
bank> item sell 1 3.5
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

╭────────────┬─────────────┬─────────────────────────────────────╮
```

`updated` har fått en ny tid vid båda ändringarna. Eva har betalat 3.50 från kontot 2222, Adam har fått 3.49 på kontot 1111 och det hemliga kontot har fått 0.01.



## Krav: logga med triggrar

Tabellen `log` och triggern som loggar saldona gjorde du redan i övningen. Här loggar du också sakerna.

1. Tabellen `log` sparar händelserna, med (minst) kolumnerna `log_id`, `created`, `what`, `account_id`, `balance` och `amount`. `created` får sitt värde automatiskt.
1. En trigger loggar varje ändring av ett saldo i `account`, med kontot, det nya saldot och hur mycket det ändrades.
1. Triggrar loggar när en sak läggs till eller tas bort i `item`, när den läggs ut till försäljning och när den byter ägare. Texten i `what` ska beskriva händelsen tydligt, till exempel "Sak 1 såldes av kund 1 till kund 2".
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



## Krav: backup

1. `db backup` sparar en backup av databasen i `sql/bank/backup.sql`, med tabeller, innehåll, procedurer och triggrar. Ta backupen när allt annat är klart och committa filen.
1. Backupen kan läsas in i en annan databas med `db restore`, och den databasen fungerar som `bank`, med samma triggrar.
1. `db check` visar att alla tabeller och kolumner har databasens collation, `utf8mb4_unicode_ci`.

```text
bank> db backup
Backup av bank sparad i sql/bank/backup.sql.
bank> db restore bank_copy
sql/bank/backup.sql är inläst i databasen bank_copy.
```

Ta bort `bank_copy` när du har provat den.



## Testerna

Testerna för kmom06 skapar databasen `bank_test` från dina filer i `sql/bank/` och kör kommandona mot den. Ett av testerna läser in din `backup.sql` i `bank_test_restore`. Testerna för kmom04 och kmom05 ska fortfarande gå igenom. Kör testerna från repots rot.

```bash
dotnet test tests --filter "Kmom=04|Kmom=05|Kmom=06"
```



## Avslutningsvis

Prova kommandona i terminalprogrammet och titta i loggen efter varje köp och försäljning. Kör `db reset` när du vill börja om, och `db backup` till sist. Kör sedan testerna och kontrollen av inlämningen, committa och pusha.

```bash
dotnet test tests --filter "Kmom=04|Kmom=05|Kmom=06"
bash scripts/check-submission.sh kmom06
git add app/Commands/Bank sql/bank
git commit -m "Uppgiften CSharp bank med triggers"
git push
```

Taggen och pull requesten gör du när hela kursmomentet är klart, med redovisningstexten, se [Inlämning på kmom06-sidan](/kmom06/#inlämning).
