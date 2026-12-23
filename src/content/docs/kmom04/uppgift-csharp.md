---
title: "Uppgift: CSharp bank med transaktioner"
description: "Uppgift att bygga en bank i kursens terminalprogram, där pengar flyttas mellan konton i en transaktion."
revision:
    "2026-12-23": "(D) Databasen bank byggs i övningen Skapa databasen bank. (C) Förtydligat att varje tx.Query ger en tabell."
    "2026-12-22": "(B) Omskriven för kursens terminalprogram i app/ med tester. Databasen i sql/bank/, transaktionen med Db.Transaction. Borttaget: egen meny, kommandot move utan argument, bank.puml och tipsen i forumet."
    "2026-02-08": "(A) Första utgåvan."
sidebar:
    order: 0040
---

I uppgiften bygger du en bank med kunder och konton i databasen `bank`, och skriver kommandona `customer list` och `account list/move/swish/secret` i kursens terminalprogram. Pengar som flyttas mellan konton flyttas i en transaktion.

Banken fortsätter i kmom05 och kmom06, där du flyttar transaktionen in i databasen och bygger vidare med saker som kunderna köper och säljer.



## Förutsättning

Du har gjort övningarna [Skapa databasen bank](/kmom04/ovning-skapa-databas/) och [Transaktioner i databas](/kmom04/ovning-transaktioner/), och uppgiften i kmom03, så att du vet hur ett kommando skrivs i `app/`.



## Krav: databasen bank

Tabellerna och innehållet skrev du i övningen, i `sql/bank/ddl.sql` och `sql/bank/insert.sql`. Databasen skapar du med `db reset bank` i terminalprogrammet, och testerna skapar en egen kopia, `bank_test`, från samma filer.

1. Tabellen `customer` har kunderna, med (minst) ett id, namn, e-post och ort.
1. Tabellen `account` har bankkontona. Ett konto har ett id på fyra tecken, till exempel `1111`, och ett saldo med två decimaler. Ett konto tillhör en kund och en kund kan ha flera konton.
1. Tabellerna har PRIMARY KEY och FOREIGN KEY.
1. Kunderna Adam, Eva och Doe finns. Adam har kontot `1111` med 10 bitcoin. Eva har kontot `2222` med 7 bitcoin och kontot `3333` med 0 bitcoin.
1. Doe äger det hemliga kontot `0000`, med 0 bitcoin. Varje gång pengar flyttas eller swishas går 0.01 bitcoin till det hemliga kontot. Flyttar Adam 1.5 bitcoin till Eva får Eva bara 1.49.
1. Det är okej om saldot på ett konto blir mindre än 0.



## Krav: customer list

Kommandot `customer list [search]` finns i `app/Commands/Bank/CustomerCommands.cs`.

1. Kolumnerna är `customer_id`, `name`, `email` och `city`.
1. Med ett sökord visas de kunder där sökordet finns i någon av kolumnerna.

```text
bank> customer list Eva
╭─────────────┬──────┬─────────────────┬─────────╮
│ customer_id │ name │ email           │ city    │
├─────────────┼──────┼─────────────────┼─────────┤
│ 2           │ Eva  │ eva@example.com │ Ronneby │
╰─────────────┴──────┴─────────────────┴─────────╯
                     1 rader
```



## Krav: account list och account secret

Kommandona finns i `app/Commands/Bank/AccountCommands.cs`.

1. `account list [search]` visar kontona med kolumnerna `account_id`, `customer_id`, `name` och `balance`, där `name` är kundens namn.
1. Med ett sökord visas de konton där sökordet finns i kontonumret, kundens namn eller saldot. `account list Eva` visar Evas två konton.
1. `account secret` visar bara det hemliga kontot, med samma kolumner.

```text
bank> account list
╭────────────┬─────────────┬──────┬─────────╮
│ account_id │ customer_id │ name │ balance │
├────────────┼─────────────┼──────┼─────────┤
│ 0000       │ 3           │ Doe  │ 0.00    │
│ 1111       │ 1           │ Adam │ 10.00   │
│ 2222       │ 2           │ Eva  │ 7.00    │
│ 3333       │ 2           │ Eva  │ 0.00    │
╰────────────┴─────────────┴──────┴─────────╯
                   4 rader
```



## Krav: account move och account swish

1. `account move <amount> <from> <to>` flyttar `amount` från kontot `from` till kontot `to`. Mottagaren får `amount` minus 0.01, och 0.01 går till det hemliga kontot.
1. `account swish <amount> <to>` sätter in `amount` på kontot `to`, på samma sätt: mottagaren får `amount` minus 0.01 och 0.01 går till det hemliga kontot.
1. Ändringarna av saldona görs i en transaktion, så att alla eller ingen av dem sparas.
1. Finns inte något av kontona ger kommandot ett fel och inget saldo ändras.
1. Är beloppet inte större än avgiften 0.01 ger kommandot ett fel och inget saldo ändras.
1. Efter flytten visas de konton som berördes, med samma kolumner som i `account list`.

```text
bank> account move 1.5 1111 2222
╭────────────┬─────────────┬──────┬─────────╮
│ account_id │ customer_id │ name │ balance │
├────────────┼─────────────┼──────┼─────────┤
│ 0000       │ 3           │ Doe  │ 0.01    │
│ 1111       │ 1           │ Adam │ 8.50    │
│ 2222       │ 2           │ Eva  │ 8.49    │
╰────────────┴─────────────┴──────┴─────────╯
                   3 rader
```



## En transaktion i C#

I kmom03 använde du `Db.Query`, som öppnar en koppling, kör en SQL-sats och stänger kopplingen. En transaktion behöver flera SQL-satser i samma koppling, och det ger `Db.Transaction`. Den kör satserna du skriver i en transaktion och gör `COMMIT` när alla är klara. Kastas ett undantag på vägen, från databasen eller från din egen kod, görs `ROLLBACK` i stället.

```csharp
public Result Move(decimal amount, string from, string to) => Db.Transaction(tx =>
{
    tx.Exec("UPDATE account SET balance = balance - ? WHERE account_id = ?", amount, from);
    // fler satser i samma transaktion
    tx.Query("SELECT ... WHERE account_id IN (?, ?, ?)", from, to, "0000");
});
```

`tx.Exec` kör en `UPDATE`, `INSERT` eller `DELETE` och returnerar antalet rader som ändrades. `tx.Query` kör en `SELECT`, och dess tabell blir det som kommandot visar. Varje `tx.Query` lägger till en tabell, så använd den bara för det som kommandot skall visa. Ett fel som du själv vill ge kastar du med `throw new TuiException("meddelande")`; terminalprogrammet visar meddelandet och transaktionen rullas tillbaka.

I kmom05 flyttar du transaktionen från C# till en lagrad procedur i databasen. Det är samma flytt, men skriven där datan finns.



## Testerna

Testerna för kmom04 skapar databasen `bank_test` från dina filer i `sql/bank/` och kör kommandona mot den. När ett test misslyckas säger meddelandet vilket krav som inte är uppfyllt. Kör testerna från repots rot.

```bash
dotnet test tests --filter Kmom=04
```



## Avslutningsvis

Prova kommandona i terminalprogrammet, till exempel `account move 1.5 1111 2222` och `account move 1 1111 9999`, och kontrollera med `account list` att saldona stämmer. Kör `db reset` för att börja om med de ursprungliga saldona. Kör sedan testerna och kontrollen av inlämningen, committa och pusha.

```bash
dotnet test tests --filter Kmom=04
bash scripts/check-submission.sh kmom04
git add app/Commands/Bank sql/bank
git commit -m "Uppgiften CSharp bank med transaktioner"
git push
```

Taggen gör du när hela kursmomentet är klart, med redovisningstexten, se [Inlämning på kmom04-sidan](/kmom04/#inlämning).
