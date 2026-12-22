---
title: "Skriv redovisningstext"
description: Vad en redovisningstext är, hur lång den ska vara och vad läraren vill se i den.
sidebar:
    order: 0700
---

<!-- Master: ~/g/doc/report/redovisningstext.md, här i databas variant med löpande text. -->

Varje kursmoment avslutas med en redovisningstext. Det är din egen reflektion över kursmomentet: vad du gjorde, vad du såg hända och vad du förstod. Läraren läser den när du lämnar in, och tillsammans med din kod är det texten som visar att du har förstått och inte bara följt instruktionerna.



## Var du skriver

Du skriver i `report/kmomNN.md` i ditt kursrepo, en fil per kursmoment. Committa och pusha som vanligt. Texten lämnas in tillsammans med resten av kursmomentet, se avsnittet Inlämning på kursmomentets sida.



## Hur den ser ut

Skriv löpande text med egna ord, en halv till en hel A4-sida (20-30 meningar). Kontrollskriptet kräver minst 300 ord, rubriker och kod oräknade. Varje kursmoment har frågor under rubriken Redovisningstext. Väv in svaren i texten i stället för att ställa upp dem som en lista med fråga och svar. Avsluta med din TIL, det viktigaste du lärde dig i kursmomentet.

Längden är inte målet. En kort text med konkreta exempel från ditt eget arbete är bättre än en lång som kunde ha skrivits av vem som helst.



## Visa ditt eget arbete

Skriv om det som hände när du jobbade, inte om vad tekniken är i allmänhet. Ta med en fråga, ett felmeddelande eller ett resultat som överraskade dig. Klistra gärna in SQL och utskrift i ett kodblock.

En svag mening:

> Jag lärde mig att JOIN är viktigt när man har flera tabeller.

En bättre:

> När jag jämförde min rapport med en fråga mot bara `country` saknades Zambia. Det tog en stund innan jag förstod att landet inte har något officiellt språk och därför inte matchar i JOIN-en.

Dina commits visar hur du har arbetat. Många små commits medan du jobbar gör det lättare för dig att minnas vad du gjorde när du skriver texten.



## Kod som kursen inte tagit upp

Använder du något som kursen inte har tagit upp, till exempel `WITH`, fönsterfunktioner som `ROW_NUMBER() OVER (...)` eller en `LEFT JOIN` innan den kommit i kursen, ska du förklara det i redovisningstexten: vad det gör, varför du valde det framför det kursen visar och var du lärde dig det.

Det är tillåtet att kunna mer än kursen, men läraren behöver se att det är du som kan det. Saknas förklaringen får du en komplettering där du ombeds förklara koden, i texten eller muntligt.



## Egna ord

Skriv med dina egna ord, på svenska eller engelska. Texten behöver inte vara polerad: stavfel och ett enkelt språk gör ingenting. Be inte en AI att skriva eller förbättra texten. Det läraren vill läsa är hur *du* tänkte, och det syns bara om det är du som skriver. Läs mer i [Att använda AI i studier och lärande](/studieguide/ai/).



## Återkoppling

Vill du säga något om kursmomentet, vad som var bra, otydligt eller tog för lång tid, skriv det sist i texten. Läraren läser det och använder det för att förbättra kursen.



## Om något saknas

Är texten för kort, saknas svar på frågorna eller finns det kod du inte förklarat, får du en komplettering som säger vad som fattas. Du skriver till det, committar och pushar, och säger till i din inlämning att du har kompletterat.
