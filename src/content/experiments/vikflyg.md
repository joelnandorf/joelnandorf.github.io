---
title: Vikflyg
summary: Tre pappersflygplan att vika steg för steg, ritade som i en japansk origamibok. Dessutom en prototyp av en flygsimulator där planen kastas över en världskarta.
date: 2026-11-30
status: Klar
url: /vikflyg/
tools: [JavaScript, SVG, Cesium]
screenshots:
  - src: /media/experiments/vikflyg/omslag.png
    alt: Omslaget till Vikflyg med rubriken "Vik ett pappersflygplan som flyger", en innehållsförteckning med tre modeller och ett vikdiagram till höger.
    caption: Omslaget. Diagrammet till höger viks framför läsaren, ett steg i taget.
  - src: /media/experiments/vikflyg/pilen.png
    alt: Uppslaget för modellen Pilen med tio numrerade steg till vänster och ett vikdiagram med knapparna Förra, Vik igen och Nästa steg till höger.
    caption: Varje modell är ett uppslag med stegen i text och diagrammet bredvid.
  - src: /media/experiments/vikflyg/nakamura.png
    alt: Uppslaget för modellen Nakamura-låset med tolv steg och ett vikdiagram.
    caption: Nakamura-låset är den svåraste modellen, med tolv steg.
  - src: /media/experiments/vikflyg/diagram.png
    alt: Avsnittet "Så läser du diagrammen" med de fem tecknen i Yoshizawas system.
    caption: De fem tecknen från Yoshizawa–Randlett-systemet förklaras innan första vikningen.
  - src: /media/experiments/vikflyg/flygtips.png
    alt: Avsnittet "När planet inte flyger som det ska" med en tabell över fel och åtgärder och en skiss av en vinge där bakkanten är böjd uppåt.
    caption: Flygtips. Nästan alla fel rättas genom att böja bakkanten på vingarna.
draft: false
---

Vikflyg lär ut tre pappersflygplan på ett vanligt A4: **Pilen** (10 steg, snabb och rak), **Glidaren** (13 steg, långsam och svävande) och **Nakamura-låset** (12 steg, lång och stabil). Det som skiljer sidan från en vanlig vikanvisning är att diagrammet viks framför dig, så att du ser exakt vart papperet ska.

### Upplägget

1. **Vikningarna är data.** Varje modell är en lista med steg, och varje steg är en vikning på arket (en dal- eller bergvikning mellan två punkter, på ett A4 på 210 × 297 mm), en vridning eller en utfällning. Diagrammen ritas som SVG utifrån den datan.
2. **En spelare går igenom stegen.** Knapparna Förra, Vik igen och Nästa steg styr animationen, och stegen i texten till vänster följer med.
3. **Formen kommer från en tryckt bok.** Sidan är satt som en japansk bok från Edoperioden, med ram, mittremsa med modellens namn och steg, och en tråd längs omslagets kant. Det ger varje modell ett eget uppslag.
4. **Diagramtecknen förklaras först.** Avsnittet "Så läser du diagrammen" går igenom de fem tecknen innan någon vikning börjar.
5. **Planen tål att skrivas ut.** Knappen _Visa alla steg på ett ark_ samlar hela vikningen, och utskriften blir ett A4 per modell. En service worker cachar filerna så att sidan fungerar offline vid vikbordet.

### Flygsimulatorn

Som en förlängning finns en prototyp där man kastar de tre planen över en karta. Den använder Cesium med OpenStreetMap-kartor, räknar flygningen 120 gånger per sekund och har egna flygegenskaper för varje modell. Planet ritas 25 gånger större än verkligheten så att man kan se det. Det finns tre spelsätt: längst, längst tid i luften och att träffa en målcirkel.
