---
title: "Automatiserade tester"
description: Så här testar och kontrollerar du ditt eget repo inför en inlämning.
revision:
    "2026-12-26": "(B) Testerna körs med scripts/test.sh, som visar ett test per rad. Stora och små bokstäver i tabellnamn."
sidebar:
    order: 0860
---

Ditt kursrepo innehåller kursens tester i katalogen `tests/`. Det finns tester för varje kmom. I kmom01 och kmom02
kör de din fil `sql/world/kmomNN.sql` mot en kopia av databasen world och letar efter svaren. Från kmom03 anropar de
kommandona i din app mot en testdatabas. Testerna kontrollerar att svaren blir de som kraven säger.

När du pushar taggen för ett kmom, och när du gör en PR i kmom03, kmom06 och kmom10, körs testerna i GitHub Actions
för alla kmom fram till och med det du lämnar in. Kör dem själv innan, så hittar du felen först.



## Kör testerna

Stå i roten av ditt kursrepo. Så här kör du testerna fram till och med ett kmom, till exempel kmom03. Det är samma tester som GitHub Actions kör när du lämnar in kmom03.

```bash
bash scripts/test.sh kmom03
```

Utskriften visar ett test per rad, ordnat efter kmom, och för varje test som inte går igenom vad som är fel.

```text
kmom03
  ✅  CustomerList
  ❌  ProductListSearch
      Inte gjort än: 'product list', kommandot skrivs i kmom03.
```

Utan argument kör skriptet alla tester. Skriptet använder `dotnet test`, som du också kan köra direkt, till exempel för ett enda kmom med hela utskriften.

```bash
dotnet test tests --filter Kmom=03 --logger "console;verbosity=normal"
```

Testerna behöver en MariaDB som är igång, samma som du använder för din app.



## Kontrollera inlämningen

Ett skript i ditt kursrepo kontrollerar det som inte är tester: att redovisningstexten i `report/kmomNN.md` är
skriven och inte för kort, att inga kommandon i kursmomentet har `Todo` kvar och att taggen finns. I kmom01 och
kmom02 kontrollerar det i stället att `sql/world/kmomNN.sql` finns och går att köra mot databasen world.

```bash
bash scripts/check-submission.sh kmom03
```

Samma kontroll körs i GitHub Actions när du pushar en tagg och när du gör en PR.



## När ett test inte går igenom

Läs utskriften: den visar vilket test som gick fel, vilket kommando det körde och vad det fick tillbaka jämfört med
vad det väntade sig. Rätta din kod, kör testet igen, och fortsätt tills alla går igenom.

Ändra inte i testerna. Det är kursens tester som körs när din PR bedöms, inte din kopia av dem.

Går testerna igenom hos dig men inte i GitHub Actions, kontrollera att du skriver namnen på tabellerna likadant överallt. På Windows och macOS är `Account` och `account` samma tabell, men inte på Linux, där testerna körs i GitHub Actions.
