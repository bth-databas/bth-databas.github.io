---
title: "Uppgift: Eshop med order och orderrader"
description: "Uppgift att fylla databasen eshop med innehåll och hantera ordrar med kommandon i terminalprogrammet."
revision:
    "2026-12-23": "(D) Tabeller och kod får lånas från banken. (C) Omskriven för kursens terminalprogram i app/ med tester. Databasen skapas med db reset eshop från sql/eshop/, kommandona har fasta namn och order del tar bort en produkt. Borttaget: eget C#-projekt i kmom/07/Eshop, egen meny, setup.sql, eshop.puml (modellen finns i er/README.md) och roslynator."
    "2026-03-11": "(B) Uppdatera kravet om order_del."
    "2026-02-27": "(A) Första utgåvan."
sidebar:
    order: 0070
---

Du börjar använda databasen till eshopen som du modellerade i kmom04-06. Du fyller den med innehåll och gör kommandona som visar kunder och produkter och hanterar ordrar. Orderns status räknas fram av en funktion och en trigger håller reda på när ordern ändrades.

Eshopen växer i kmom08 och blir klar i projektet i kmom10, så koden du skriver nu är en del av din slutliga inlämning.



## Förutsättning

Du har gjort övningen [Lagrade funktioner i databas](/kmom07/ovning-lagrade-funktioner/) och ER-uppgiften i kmom04-06, och har tabellerna i `sql/eshop/ddl.sql`.



## Krav: databasen

1. Databasen skapas med `db reset eshop` från filerna i `sql/eshop/`, och du väljer den med `use eshop`. Ändra gärna i `ddl.sql` när du märker att modellen behöver det, och uppdatera då den fysiska modellen i `er/README.md` så att den stämmer med tabellerna.
1. `insert.sql` fyller tabellerna med minst 3 kunder, minst 7 produkter och minst 5 ordrar. En av ordrarna har inga orderrader, fyra har en eller flera orderrader och en av dem är beställd. Lägg in orderraderna innan ordern beställs, annars stoppar låsningen dem.
1. Vill du läsa in innehållet från CSV-filer med `LOAD DATA LOCAL INFILE` lägger du filerna i `sql/eshop/` och skriver sökvägen relativt den katalogen.
1. Procedurer, funktioner och triggrar ligger i `proc.sql`. Alla kommandon anropar lagrade procedurer.

Låna gärna från banken. Tabellerna `customer` och `product`, med tidsstämplarna, är en bra start för eshopens kunder och produkter, och procedurerna och triggrarna i `sql/bank/proc.sql` visar hur kommandona och loggningen kan göras. Anpassa det du lånar efter din egen modell.



## Krav: kunder och produkter

1. `customer list [search]` visar kunderna med (minst) kolumnerna `customer_id`, `name` och `email`.
1. `product list [search]` visar produkterna med (minst) kolumnerna `product_id`, `name` och `price`, där `price` är inköpspriset.
1. Med ett sökord visas de rader där sökordet finns i någon av kolumnerna.



## Krav: ordrar

1. `order create <customer_id>` skapar en ny order till kunden. Ordern får tidsstämpeln `created`.
1. `order add <order_id> <product_id> <qty> <price>` lägger till en orderrad med produkten, antalet och försäljningspriset per styck.
1. `order del <order_id> <product_id>` tar bort produkten från ordern.
1. En trigger sätter tidsstämpeln `updated` på ordern varje gång en orderrad läggs till eller tas bort. En ny order har inget värde i `updated`, så kolumnen ska inte ha `ON UPDATE` eller ett standardvärde.
1. `order done <order_id>` beställer ordern och sätter tidsstämpeln `ordered`. En beställd order är låst: `order add` och `order del` ger ett fel och ingenting ändras.
1. En funktion räknar fram orderns status ur tidsstämplarna: `created` för en ny order, `updated` när orderrader har lagts till eller tagits bort och `ordered` när den är beställd.
1. `order list [search]` visar ordrarna med (minst) kolumnerna `order_id`, `customer_id`, `customer`, `status` och `rows`, antalet orderrader. Sökordet kan också vara en status, `order list ordered` visar de beställda ordrarna.
1. `order show <order_id>` visar två tabeller. Den första är ordern med (minst) kolumnerna `order_id`, `customer`, `created`, `updated`, `ordered`, `status` och `total`, summan av orderraderna. Den andra är orderraderna med kolumnerna `product_id`, `name`, `qty`, `price` och `sum`.
1. `order create`, `order add`, `order del` och `order done` visar ordern efteråt, som `order show`.
1. Det blir ett fel om kunden, ordern eller produkten inte finns.

```text
eshop> order list ordered
╭──────────┬─────────────┬─────────────────┬─────────┬──────╮
│ order_id │ customer_id │ customer        │ status  │ rows │
├──────────┼─────────────┼─────────────────┼─────────┼──────┤
│ 5        │ 4           │ Karin Boye      │ ordered │ 2    │
│ 6        │ 1           │ Astrid Lindgren │ ordered │ 2    │
╰──────────┴─────────────┴─────────────────┴─────────┴──────╯
                           2 rader
eshop> order show 6
╭──────────┬─────────────┬─────────────────┬─────────────────────┬─────────────────────┬─────────────────────┬─────────┬────────╮
│ order_id │ customer_id │ customer        │ created             │ updated             │ ordered             │ status  │ total  │
├──────────┼─────────────┼─────────────────┼─────────────────────┼─────────────────────┼─────────────────────┼─────────┼────────┤
│ 6        │ 1           │ Astrid Lindgren │ 2026-12-23 10:55:11 │ 2026-12-23 10:55:11 │ 2026-12-23 10:55:11 │ ordered │ 149.50 │
╰──────────┴─────────────┴─────────────────┴─────────────────────┴─────────────────────┴─────────────────────┴─────────┴────────╯
                                                            1 rader
╭────────────┬───────────────┬─────┬───────┬───────╮
│ product_id │ name          │ qty │ price │ sum   │
├────────────┼───────────────┼─────┼───────┼───────┤
│ 1          │ Kaffekopp     │ 2   │ 25.00 │ 50.00 │
│ 3          │ Kaffebryggare │ 1   │ 99.50 │ 99.50 │
╰────────────┴───────────────┴─────┴───────┴───────╯
                      2 rader
eshop> order add 6 2 1 10
Databasfel 1644: Ordern är beställd och kan inte ändras.
```



## Testerna

Testerna för kmom07 skapar databasen `eshop_test` från dina filer i `sql/eshop/` och kör kommandona mot den. Testerna för tidigare kursmoment ska fortfarande gå igenom. Kör testerna från repots rot.

```bash
dotnet test tests --filter Kmom=07
```



## Avslutningsvis

Prova kommandona i terminalprogrammet: skapa en order, lägg till och ta bort orderrader, beställ den och se hur statusen ändras. Kör `db reset eshop` när du vill börja om. Kör sedan testerna och kontrollen av inlämningen, committa och pusha.

```bash
dotnet test tests --filter Kmom=07
bash scripts/check-submission.sh kmom07
git add app/Commands/Eshop sql/eshop er
git commit -m "Uppgiften eshop med order och orderrader"
git push
```

Taggen gör du när hela kursmomentet är klart, med redovisningstexten, se [Inlämning på kmom07-sidan](/kmom07/#inlämning).
