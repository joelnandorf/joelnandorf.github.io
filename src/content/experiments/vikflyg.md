---
title: Vikflyg
summary: Tre pappersflygplan att vika steg för steg, ritade som i en japansk origamibok. Dessutom en prototyp av en flygsimulator där planen kastas över en världskarta.
date: 2026-11-30
status: Klar
url: /vikflyg/
tools: [Claude Code, JavaScript, SVG, Cesium]
plugins:
  - name: mattpocock-skills
    url: https://github.com/mattpocock/skills
skills:
  - /mattpocock-skills:setup-matt-pocock-skills
  - /mattpocock-skills:to-spec
  - /mattpocock-skills:implement
  - /mattpocock-skills:pr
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

Vikflyg lär ut tre pappersflygplan på ett A4: Pilen (10 steg, snabb och rak), Glidaren (13 steg, långsam och svävande) och Nakamura-låset (12 steg, lång och stabil). Diagrammet viks framför dig, så du ser vart papperet ska. Dessutom finns en prototyp av en flygsimulator där planen kastas över en världskarta.

### Så gick det till

1. Vikflyg började som en Claude-artefakt: en HTML-sida med animerade diagram. Den 30 november gjorde jag den till ett eget repo, [joelnandorf/vikflyg](https://github.com/joelnandorf/vikflyg).
2. Jag började med en spec. Claude satte först upp repot (GitHub Issues, fyra triage-etiketter, en `CLAUDE.md`) och föreslog att bara vikmotorn skulle testas. Jag svarade "seam OK", och specen blev ärende #1.
3. På "implement issue 1" delade Claude artefakten i moduler, skrev 12 tester och granskade sidan i webbläsare på dator, mobil och i utskrift. Då syntes att varje modell fick två utskriftssidor i stället för en. Det rättades i PR #2.
4. Samma kväll frågade jag hur man gör en flygsimulator där planen kastas från kända platser. Claude lade fram tre vägar: Cesium med Googles 3D-miljöer (kräver nyckel och Googles villkor), Cesium ion med fri nivå, eller three.js. Jag valde den gratis.
5. Simulatorn byggdes i fem steg som jag godkände med ett kort "ja": fysik och fyra platser, egna flygegenskaper per modell, sju platser med tre spelsätt och rekord, pekstyrning, och till sist plan som ritas från själva vikningen. Det blev PR #3 och 40 tester.

### Det som fungerar

- Vikmotorn och flygfysiken: 40 tester går igenom (`npm test`, kört i dag mot repot).
- Sidan med de tre modellerna är granskad i headless Chromium på dator, mobil och i utskrift.
- Simulatorn kastar planet från sju platser i tre spelsätt, och rekorden sparas i webbläsaren.

### Det som inte fungerar eller inte är provat

- Inget är provat på en riktig telefon, bara i headless Chromium. Pekstyrningen med spak och kastknapp har aldrig hållits i en hand.
- Terräng och 3D-byggnader kräver en gratis Cesium ion-token och är inte provade. Utan token flyger planet över OpenStreetMap-kartan på ett platt klot.
- Flygvärdena, till exempel vingytan, är uppskattningar. Om ett plan känns rätt att flyga är inte bedömt, och planet ritas 25 gånger större än verkligheten för att synas.
- Googles fotorealistiska miljöer är inte med. Jag valde bort dem för att slippa nyckeln och villkoren.
