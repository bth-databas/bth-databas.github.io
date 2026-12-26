---
title: "Uppgift: CSharp bank med lagrade procedurer"
description: "Uppgift att flytta bankens SQL till lagrade procedurer och lägga till bankens valv med produkter och saker."
revision:
    "2026-12-26": "(D) Valvet: product är katalogen, item en sak i valvet, med ER-diagram och jämförelse med eshopens lager. base_price borttagen, tidsstämplarna bara på item och visas i item list. Produkterna i obestämd form med allmänna beskrivningar, jämförelse med ett spel."
    "2026-12-23": "(C) Bygger på proceduren move_money från övningen, produkterna kan lånas till eshopen. (B) Omskriven för kursens terminalprogram i app/ med tester. Procedurerna i sql/bank/proc.sql, kommandona anropar dem med Db.Call. Tabellen inventory heter item och marketplace är borttagen, köp och försäljning kommer i kmom06. Borttaget: setup.sql, egen meny, kontotyp, bank.puml och uppdateringarna från VT26."
    "2026-02-13": "(A) Första utgåvan."
sidebar:
    order: 0050
---

I uppgiften flyttar du bankens SQL från C# in i databasen, som lagrade procedurer. Kommandona i `app/` gör sedan bara ett anrop till en procedur. Du lägger också till bankens valv, med en katalog över produkter och de saker som kunderna förvarar där.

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



## Krav: valvet med produkter och saker

Banken har ett valv där kunderna förvarar värdesaker. Två tabeller beskriver valvet.

* `product` är katalogen över alla sorters saker som kan finnas i valvet, till exempel svärd och ringar. En produkt finns i katalogen även om ingen kund har en sådan.
* `item` är en enskild sak som ligger i valvet. Varje sak är en av produkterna och ägs av en kund. Två kunder kan ha var sin ring, då är det två saker av samma produkt.

Det är som i ett spel: i spelets katalog finns ett svärd, och det svärd som du hittar och bär med dig är en sak av den sorten. Flera spelare kan ha var sitt.

```mermaid
erDiagram
    customer ||--o{ item : "äger"
    product ||--o{ item : "finns som"

    customer {
        int customer_id PK
        varchar name
    }
    product {
        int product_id PK
        varchar name
        varchar description
    }
    item {
        int item_id PK
        int customer_id FK
        int product_id FK
        datetime created
        datetime updated
    }
```

Samma uppdelning finns i eshopen: `product` är det eshopen säljer, och lagret i kmom08 säger hur många av varje produkt som ligger på varje hylla. Skillnaden är att banken håller reda på varje sak för sig, med en ägare, medan eshopens lager räknar antal.

I kmom06 kan kunderna sälja och köpa sakerna mellan sig.

1. Tabellen `product` har kolumnerna `product_id`, `name` och `description`, och det finns minst 5 produkter. Någon av dem ägs inte av någon kund.
1. Tabellen `item` har kolumnerna `item_id`, `customer_id` och `product_id`, med FOREIGN KEY till `customer` och `product`.
1. `item` har tidsstämplarna `created` och `updated`, som får sina värden automatiskt när en rad läggs till respektive ändras.
1. Adam och Eva äger minst 2 saker var.
1. `product list [search]` visar produkterna med kolumnerna `product_id`, `name` och `description`. Med ett sökord visas de produkter där sökordet finns i id, namn eller beskrivning.
1. `item list [search]` visar sakerna med kolumnerna `item_id`, `customer_id`, `customer` (kundens namn), `product_id`, `product` (produktens namn), `created` och `updated`. Med ett sökord visas de saker där sökordet finns i id, kundens namn eller produktens namn.

```text
bank> product list
╭────────────┬───────────┬─────────────────────────────────────╮
│ product_id │ name      │ description                         │
├────────────┼───────────┼─────────────────────────────────────┤
│ 1          │ Svärd     │ Ett enhandssvärd av stål            │
│ 2          │ Bägare    │ En dryckesbägare i guld             │
│ 3          │ Diadem    │ Ett diadem i silver med en ädelsten │
│ 4          │ Medaljong │ En medaljong som går att öppna      │
│ 5          │ Ring      │ En ring i guld                      │
│ 6          │ Drakägg   │ Ett ägg från en drake               │
╰────────────┴───────────┴─────────────────────────────────────╯
                            6 rader
bank> item list Adam
╭─────────┬─────────────┬──────────┬────────────┬─────────┬─────────────────────┬─────────────────────╮
│ item_id │ customer_id │ customer │ product_id │ product │ created             │ updated             │
├─────────┼─────────────┼──────────┼────────────┼─────────┼─────────────────────┼─────────────────────┤
│ 1       │ 1           │ Adam     │ 1          │ Svärd   │ 2026-12-26 10:07:36 │ 2026-12-26 10:07:36 │
│ 2       │ 1           │ Adam     │ 2          │ Bägare  │ 2026-12-26 10:07:36 │ 2026-12-26 10:07:36 │
│ 3       │ 1           │ Adam     │ 5          │ Ring    │ 2026-12-26 10:07:36 │ 2026-12-26 10:07:36 │
╰─────────┴─────────────┴──────────┴────────────┴─────────┴─────────────────────┴─────────────────────╯
                                                3 rader
```

Ändra en sak med en `UPDATE` i terminalklienten och kör `item list` igen, så ser du att `updated` får en ny tid.

Tabellen `product` kan du låna till eshopen i kmom07, med de ändringar din logiska modell kräver.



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
