---
title: "Automatiserade tester"
description: Så här testar du ditt eget repo inför en inlämning.
sidebar:
    order: 0860
---

Ditt kursrepo innehåller kursens tester i katalogen `tests/`. Testerna anropar kommandona i din app mot en
testdatabas och kontrollerar att svaren blir de som kraven säger. Det finns tester för varje kmom från kmom03.

När du gör en PR i kmom03, kmom06 och kmom10 så körs testerna i GitHub Actions, för alla kmom fram till och med det
du lämnar in. Kör dem själv innan du gör din PR, så hittar du felen först.



## Kör testerna

Stå i roten av ditt kursrepo. Så här kör du testerna för ett kmom, till exempel kmom03.

```bash
dotnet test tests --filter Kmom=03
```

Så här kör du alla tester.

```bash
dotnet test tests
```

Testerna behöver en MariaDB som är igång, samma som du använder för din app.



## När ett test inte går igenom

Läs utskriften: den visar vilket test som gick fel, vilket kommando det körde och vad det fick tillbaka jämfört med
vad det väntade sig. Rätta din kod, kör testet igen, och fortsätt tills alla går igenom.

Ändra inte i testerna. Det är kursens tester som körs när din PR bedöms, inte din kopia av dem.
