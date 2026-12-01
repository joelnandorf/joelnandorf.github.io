---
title: Vikflyg
summary: Tre pappersflygplan att vika steg för steg, ritade som i en japansk origamibok. Dessutom en prototyp av en flygsimulator där planen kastas över en världskarta.
date: 2026-11-30
status: Klar
url: /vikflyg/
tools: [Claude Code, JavaScript, SVG, Cesium]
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

### Så började det

Vikflyg började som en Claude-artefakt: en enda HTML-sida som lär ut tre modeller på ett A4, **Pilen** (10 steg), **Glidaren** (13) och **Nakamura-låset** (12), med animerade diagram i stil med en japansk origamibok. Den 30 november gjorde jag den till en riktig sajt i ett eget repo, [joelnandorf/vikflyg](https://github.com/joelnandorf/vikflyg).

### Från artefakt till sajt

1. **Spec först.** Jag gav Claude artefakten och körde `to-spec` från Matt Pococks skills. Innan det ställde Claude upp repot: GitHub Issues som ärendehantering, fyra triage-etiketter och en `CLAUDE.md` som pekar på dem.
2. **Ett enda testställe.** Claude föreslog att bara vikmotorn skulle testas (en modelldefinition in, papperets tillstånd per steg ut). Jag svarade "seam OK", och specen publicerades som ärende #1: statisk och offline, på svenska, med animerade diagram, ett 3D-plan i sista steget, en notationsguide, en felsökningstabell, utskrift och en kort historik.
3. **Genomförande.** Jag skrev "implement issue 1". Claude delade upp artefaktens skript i moduler (`engine`, `draw`, `models`, `player`, `main`), skrev 12 tester för vikmotorn och granskade sidan i en riktig webbläsare på dator, mobil och i utskrift. Där visade sig att varje modell hamnade på två utskriftssidor, trots att specen sa ett A4 per modell, och det rättades. Resultatet blev PR #2.

### Flygsimulatorn

Samma kväll frågade jag: _hur kan jag göra en flygsimulator med pappersflygplanen, där de kastas från kända platser med verkliga miljöer?_ Claude svarade med tre delar och ett svårt val: Cesium med Googles fotorealistiska 3D-miljöer (kräver nyckel och binder en till Googles villkor), Cesium ion med fri nivå, eller three.js med egna modeller. Jag valde gratisvarianten och byggde sedan i fem steg, där varje steg var ett förslag från Claude som jag godkände med ett kort "ja":

1. **Prototyp:** fysik för en glidare som punktmassa (lyft, motstånd, stall, sväng, vind, landning) och fyra startplatser. Fysiken ligger som ren kod med tester.
2. **Tre flygegenskaper:** Pilen vill ha ett hårt kast och flyger snabbt, Glidaren är långsammast och sjunker minst, Nakamura-låset har bäst glidtal och flyger längst.
3. **Platser, mål och poäng:** sju platser, tre spelsätt (längst, längst tid i luften, träffa målet) och rekord som sparas i webbläsaren.
4. **Pekstyrning:** en analog spak och en kastknapp för mobil.
5. **Vikta 3D-modeller:** planet ritas från själva vikningen i stället för som lådor, med skuggning efter lutning.

Det gav PR #3 och 40 tester.

### Det som fungerar

- Vikmotorn och flygfysiken: 40 tester går igenom (`npm test`, kört i dag mot repot).
- Sidan med de tre modellerna är granskad i headless Chromium på dator, mobil och i utskrift. Utskriften hade två sidor per modell i stället för en, och det rättades.
- Simulatorn kastar planet från sju platser i tre spelsätt, och rekorden sparas i webbläsaren.

### Det som inte fungerar eller inte är provat

- Inget är provat på en riktig telefon, bara i headless Chromium. Pekstyrningen med spak och kastknapp har alltså aldrig hållits i en hand.
- Terräng och 3D-byggnader kräver en gratis Cesium ion-token och är inte provade. Utan token flyger planet över OpenStreetMap-kartan på ett platt klot.
- Flygvärdena, till exempel vingytan, är uppskattningar. Om ett plan _känns_ rätt att flyga är inte bedömt, och planet ritas 25 gånger större än verkligheten för att synas.
- Googles fotorealistiska miljöer är inte med. Jag valde bort dem för att slippa nyckeln och villkoren.
