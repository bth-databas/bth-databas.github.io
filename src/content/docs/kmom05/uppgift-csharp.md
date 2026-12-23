---
title: "Uppgift: CSharp bank med lagrade procedurer"
description: "Uppgift att flytta bankens SQL till lagrade procedurer och lägga till produkter och saker som kunderna äger."
revision:
    "2026-12-23": "(C) Bygger på proceduren move_money från övningen, produkterna kan lånas till eshopen. (B) Omskriven för kursens terminalprogram i app/ med tester. Procedurerna i sql/bank/proc.sql, kommandona anropar dem med Db.Call. Tabellen inventory heter item och marketplace är borttagen, köp och försäljning kommer i kmom06. Borttaget: setup.sql, egen meny, kontotyp, bank.puml och uppdateringarna från VT26."
    "2026-02-13": "(A) Första utgåvan."
sidebar:
    order: 0050
---

I uppgiften flyttar du bankens SQL från C# in i databasen, som lagrade procedurer. Kommandona i `app/` gör sedan bara ett anrop till en procedur. Du lägger också till en produktkatalog och de saker som kunderna äger.

Transaktionen som flyttar pengar skrev du i C# i kmom04. Nu skriver du den igen, som en procedur. Det är medvetet: samma transaktion, en gång i programmet och en gång i databasen, så att du kan jämföra de två sätten. I övningen skrev du redan `move_money` i `sql/bank/proc.sql`. Utgå från den när du skriver `account_move`, som också drar avgiften till det hemliga kontot. `move_money` kan ligga kvar i filen.



## Förutsättning

Du har gjort övningen [Lagrade procedurer i databas](/kmom05/ovning-lagrade-procedurer/) och uppgiften i kmom04.



## Krav: procedurer för kommandona

Procedurerna skriver du i `sql/bank/proc.sql`. `db reset bank` läser in den efter `ddl.sql`, och testerna gör samma sak i `bank_test`.

1. Varje kommando i banken anropar en lagrad procedur med `Db.Call`. Det finns ingen SQL kvar i `app/Commands/Bank/`.
1. `customer list`, `account list`, `account secret`, `account move` och `account swish` fungerar som i kmom04, med samma kolumner.
1. Procedurerna för `account move` och `account swish` gör ändringarna i en transaktion. Går något fel görs ROLLBACK och inget saldo ändras.
1. Finns inte ett konto, eller är beloppet inte större än avgiften 0.01, ger proceduren ett fel med SIGNAL och ett meddelande som säger vad som är fel.

```text
bank> account move 1 1111 9999
Databasfel 1644: Kontot finns inte.
```



## Krav: produkter

1. Tabellen `product` är en katalog över de saker som finns i bankvalvet, med kolumnerna `product_id`, `name`, `description` och `base_price`.
1. Tabellen har tidsstämplarna `created` och `updated`, som får sina värden automatiskt när en rad läggs till respektive ändras.
1. Det finns minst 5 produkter.
1. `product list [search]` visar produkterna med kolumnerna `product_id`, `name`, `description` och `base_price`. Med ett sökord visas de produkter där sökordet finns i id, namn eller beskrivning.

```text
bank> product list
╭────────────┬─────────────┬─────────────────────────────────────┬────────────╮
│ product_id │ name        │ description                         │ base_price │
├────────────┼─────────────┼─────────────────────────────────────┼────────────┤
│ 1          │ Svärdet     │ Ett svärd med rubiner i fästet      │ 5.00       │
│ 2          │ Bägaren     │ En liten guldbägare med två handtag │ 3.00       │
│ 3          │ Diademet    │ Ett diadem med en blå sten          │ 4.00       │
│ 4          │ Medaljongen │ En tung medaljong med ett S         │ 2.00       │
│ 5          │ Ringen      │ En guldring med en svart sten       │ 1.50       │
╰────────────┴─────────────┴─────────────────────────────────────┴────────────╯
                                    5 rader
```

Eshopen har också en produktkatalog. Tabellen du gör här kan du låna till eshopen i kmom07, med de ändringar din logiska modell kräver.



## Krav: saker som kunderna äger

En sak är ett exemplar av en produkt som en kund äger. Flera kunder kan äga samma produkt, och en kund kan äga flera saker, även flera av samma produkt. Tabellen `item` kopplar alltså ihop kunder och produkter, ett många-till-många-samband.

1. Tabellen `item` har kolumnerna `item_id`, `customer_id` och `product_id`, med FOREIGN KEY till `customer` och `product`.
1. Tabellen har tidsstämplarna `created` och `updated`, som i `product`.
1. Adam och Eva äger minst 2 saker var.
1. `item list [search]` visar sakerna med kolumnerna `item_id`, `customer_id`, `customer` (kundens namn), `product_id` och `product` (produktens namn). Med ett sökord visas de saker där sökordet finns i id, kundens namn eller produktens namn.

```text
bank> item list Adam
╭─────────┬─────────────┬──────────┬────────────┬─────────╮
│ item_id │ customer_id │ customer │ product_id │ product │
├─────────┼─────────────┼──────────┼────────────┼─────────┤
│ 1       │ 1           │ Adam     │ 1          │ Svärdet │
│ 2       │ 1           │ Adam     │ 2          │ Bägaren │
│ 3       │ 1           │ Adam     │ 5          │ Ringen  │
╰─────────┴─────────────┴──────────┴────────────┴─────────╯
                         3 rader
```

I kmom06 kan kunderna sälja och köpa sakerna.



## Anropa en procedur från C#

`Db.Call` anropar en lagrad procedur med argumenten i tur och ordning. Varje SELECT i proceduren blir en tabell som kommandot visar.

```csharp
[Command("Flytta <amount> från kontot <from> till <to>, 0.01 går till det hemliga kontot")]
public Result Move(decimal amount, string from, string to) => Db.Call("account_move", amount, from, to);
```

`Db.Call("account_move", amount, from, to)` blir `CALL account_move(?, ?, ?)`, med argumenten på frågetecknens plats. Ett fel från SIGNAL i proceduren blir ett undantag i C#, som terminalprogrammet visar som `Databasfel 1644` med ditt meddelande.

Jämför med din kod från kmom04. Transaktionen, kontrollerna och felen finns nu i databasen, och C#-koden är en rad per kommando.



## Testerna

Testerna för kmom05 skapar databasen `bank_test` från dina filer i `sql/bank/` och kör kommandona mot den. Testerna för kmom04 ska fortfarande gå igenom, nu med procedurerna. Kör testerna från repots rot.

```bash
dotnet test tests --filter "Kmom=04|Kmom=05"
```



## Avslutningsvis

Prova kommandona i terminalprogrammet och kör `db reset` när du vill börja om. Kör sedan testerna och kontrollen av inlämningen, committa och pusha.

```bash
dotnet test tests --filter "Kmom=04|Kmom=05"
bash scripts/check-submission.sh kmom05
git add app/Commands/Bank sql/bank
git commit -m "Uppgiften CSharp bank med lagrade procedurer"
git push
```

Taggen gör du när hela kursmomentet är klart, med redovisningstexten, se [Inlämning på kmom05-sidan](/kmom05/#inlämning).
