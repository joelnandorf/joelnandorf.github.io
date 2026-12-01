---
name: nandorf.dev
description: Personlig sajt för Joel Nandorf, tech lead i Umeå. Serif på varmt papper, mono för detaljer och en enda terrakottaaccent.
colors:
  paper: '#faf9f7'
  paper-low: '#f4f3f1'
  paper-mid: '#efeeec'
  paper-high: '#e9e8e6'
  ink: '#1a1c1b'
  ink-muted: '#494d4a'
  outline: '#6b6f6c'
  hairline: '#dbd9d4'
  terracotta: '#c2410c'
  night: '#121413'
  night-low: '#1a1c1b'
  night-mid: '#1e201f'
  night-high: '#282a29'
  night-ink: '#e7e8e5'
  night-ink-muted: '#c4c7c5'
  night-outline: '#8e928f'
  night-hairline: '#383b39'
  ember: '#e8834a'
typography:
  display:
    fontFamily: 'Libre Caslon Text, Georgia, Times New Roman, serif'
    fontSize: '3.5rem'
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: '-0.025em'
  display-detail:
    fontFamily: 'Libre Caslon Text, Georgia, Times New Roman, serif'
    fontSize: '3.25rem'
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: '-0.025em'
  display-compact:
    fontFamily: 'Libre Caslon Text, Georgia, Times New Roman, serif'
    fontSize: '2.5rem'
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: '-0.025em'
  display-detail-compact:
    fontFamily: 'Libre Caslon Text, Georgia, Times New Roman, serif'
    fontSize: '2.25rem'
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: '-0.025em'
  wordmark:
    fontFamily: 'IBM Plex Mono, Menlo, Monaco, monospace'
    fontSize: '1.0625rem'
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: '-0.025em'
  label-small:
    fontFamily: 'IBM Plex Mono, Menlo, Monaco, monospace'
    fontSize: '0.75rem'
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: 'IBM Plex Mono, Menlo, Monaco, monospace'
    fontSize: '0.6875rem'
    fontWeight: 400
    lineHeight: 1.6
  headline:
    fontFamily: 'Libre Caslon Text, Georgia, Times New Roman, serif'
    fontSize: '1.5rem'
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: '-0.025em'
  title:
    fontFamily: 'Libre Caslon Text, Georgia, Times New Roman, serif'
    fontSize: '1.25rem'
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: '-0.01em'
  body:
    fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: 'IBM Plex Mono, Menlo, Monaco, monospace'
    fontSize: '0.8125rem'
    fontWeight: 400
    lineHeight: 1.6
rounded:
  none: '0px'
spacing:
  xs: '8px'
  sm: '16px'
  md: '24px'
  lg: '40px'
  xl: '64px'
  measure: '46rem'
components:
  button-outline:
    backgroundColor: 'transparent'
    textColor: '{colors.terracotta}'
    rounded: '{rounded.none}'
    padding: '0 20px'
    height: '44px'
  button-outline-hover:
    backgroundColor: '{colors.terracotta}'
    textColor: '{colors.paper}'
  nav-link:
    textColor: '{colors.ink-muted}'
    typography: '{typography.label}'
    padding: '8px 0'
  nav-link-hover:
    textColor: '{colors.ink}'
  ledger-row:
    textColor: '{colors.ink}'
    typography: '{typography.headline}'
    padding: '28px 0'
---

# Design System: nandorf.dev

## Overview

**Creative North Star: "Labbanteckningsboken"**

Sajten är en ordnad anteckningsbok. Varmt papper, en serif som bär rubriker, och mono för det som är en mätning eller en etikett: datum, status, verktyg. En enda färgad penna, bränd terrakotta, används för det som går att klicka på eller som behöver synas. Allt annat är bläck och papper.

Känslan är lugn och redaktionell. Varje sida har ett fokus, mycket luft och en smal läsbredd. Struktur kommer av håll­linjer och placering, inte av rutor. Sidan har en sidokolumn med en tunn linje åt höger som en bokrygg, och innehållet ligger i en kolumn bredvid.

**Key Characteristics:**

- Serif för rubriker, sans för löptext, mono för etiketter och mätvärden.
- En accentfärg, terrakotta, och inga andra.
- Inga skuggor, inga rundade hörn, inga kort.
- Håll­linjer (1px) skiljer sektioner och listrader.
- Ljust och mörkt läge delar samma tokens med nattvärden.

## Colors

Varma off-whites och nästan svart bläck, med en enda jordnära accent.

### Primary

- **Bränd terrakotta** (#c2410c, mörkt läge #e8834a): länkar, understrykningar, domänens `.dev`, utlinjeknappen och hovertillstånd på listtitlar. Används sparsamt.

### Neutral

- **Pappersvit** (#faf9f7 / mörkt #121413): sidans bakgrund.
- **Papper, låg till hög** (#f4f3f1, #efeeec, #e9e8e6 / mörkt #1a1c1b, #1e201f, #282a29): ytor och textmarkering. Hög nivå används som markeringsfärg.
- **Bläck** (#1a1c1b / mörkt #e7e8e5): rubriker och primär text.
- **Dämpat bläck** (#494d4a / mörkt #c4c7c5): löptext, sammanfattningar och mono-etiketter.
- **Kontur** (#6b6f6c / mörkt #8e928f): sekundära konturer.
- **Hårlinje** (#dbd9d4 / mörkt #383b39): alla avgränsare.

### Named Rules

**The One Pencil Rule.** Terrakotta är det enda som får färg. Om något annat behöver betoning används vikt eller storlek.

## Typography

**Display Font:** Libre Caslon Text (med Georgia, serif)
**Body Font:** Inter (med system-ui, sans-serif)
**Label/Mono Font:** IBM Plex Mono (med Menlo, monospace)

**Character:** En klassisk bokserif mot en neutral sans, med mono som anteckningens handskrift. Mono används för data och etiketter, aldrig som dekoration.

### Hierarchy

- **Display** (400, 2.5rem mobil / 3.5rem dator, 1.1, tracking −0.025em): sidrubrik på startsidan och experimentindexet (stegen `display-compact` och `display`). Detaljsidor använder 2.25rem / 3.25rem (`display-detail-compact` och `display-detail`) med `text-balance`.
- **Headline** (400, 1.5rem, tracking −0.025em): sektionsrubriker som "Skärmbilder" och titlar i experimentlistan.
- **Title** (400, 1.25rem, tracking −0.01em): underrubriker i experimentbeskrivningar.
- **Body** (400, 1rem, 1.6 / 1.7 i beskrivningar): löptext, högst 55–65ch. Ingresser är 1.125rem.
- **Label** (400, 0.8125rem, mono): datum, status, verktyg och menyn. `label-small` (0.75rem) används för status- och verktygsraden i registret, `caption` (0.6875rem) för namnraden i sidokolumnen och `wordmark` (1.0625rem) för logotypen.

### Named Rules

**The Measure Rule.** Löptext går aldrig bredare än 65ch, och innehållskolumnen aldrig bredare än 46rem. Skärmbilder får gå ut till 60rem.

## Layout

Ett tvåkolumnsrutnät från `md`: en fast sidokolumn (160px, 180px från `lg`) med logotyp, meny, temaknapp och namn, och en innehållskolumn bredvid. Sidokolumnen är sticky och full höjd, med en hårlinje åt höger. Hela sidan ligger i en container på högst 1180px. Innehållet har 60px vänster- och 40px högermarginal på dator och 20px på mobil.

På mobil blir sidokolumnen en rad överst med logotyp, meny och temaknapp, med en hårlinje under. Sidor börjar med 64px (mobil) eller 96px (dator) luft överst. Vertikal rytm: täta grupper på 8–16px, sektioner åtskilda av 56–80px.

Experimentlistan är ett register: en rad per experiment i ett tvåkolumnsrutnät med datum (7rem) och innehåll, åtskilda av hårlinjer. Detaljsidan staplar ingress, metarad, skärmbilder och beskrivning. Skärmbilder ligger i två kolumner, med den första över hela bredden.

## Elevation & Depth

Systemet är platt. Djup kommer av hårlinjer och tonskift, aldrig skuggor. Textmarkering använder den högsta pappersnivån.

### Named Rules

**The Flat Page Rule.** Inga skuggor, inga glöd och inga genomskinliga lager. En yta skiljs från en annan med en 1px hårlinje.

## Shapes

Rektangulärt och rakt. Inga rundade hörn någonstans: knappar, bilder och faktarutor har skarpa kanter. Bilder får en 1px hårlinje som ram. Den enda formen utöver rektanglar är pilen i texten (← och ↗).

## Components

### Buttons

- **Shape:** skarpa hörn (0px), 1px ram i terrakotta, minst 44px hög.
- **Outline:** terrakottatext på transparent bakgrund, 20px sidopadding. Används för en enda handling per sida, "Öppna experimentet ↗".
- **Hover / Focus:** fylls med terrakotta och texten byter till pappersfärg, med en mjuk färgövergång. Fokus ger samma fyllning.

### Länkar

- **Textlänk:** terrakotta med understrykning (4px offset). Startsidans huvudlänk är bläck med terrakottaunderstrykning och blir terrakotta vid hover.
- **Tillbaka-länk:** dämpat bläck utan understrykning, blir bläck vid hover.

### Navigation

- Meny i mono 13px, dämpat bläck, utan understrykning, och bläck vid hover. Ligger under logotypen i sidokolumnen på dator och bredvid logotypen på mobil. Aktiv sida markeras med `aria-current`.

### Experimentregister (signaturkomponent)

- En rad per experiment med datum i mono till vänster, serifrubrik 1.5rem, dämpad sammanfattning och en mono-rad med status och verktyg. Hela raden är en länk, och rubriken blir terrakotta vid hover och fokus. Rader åtskiljs av hårlinjer, inga kort.

### Faktarad

- En definitionslista i mono 13px med hårlinje ovanför: etikett i dämpat bläck och värde i bläck.

## Do's and Don'ts

### Do:

- **Do** använda terrakotta för klickbara element och för domänens `.dev`, och inget annat.
- **Do** sätta etiketter, datum och status i IBM Plex Mono och rubriker i Libre Caslon Text.
- **Do** skilja sektioner med 1px hårlinjer i `hairline`-färgen.
- **Do** hålla löptext under 65ch och innehållskolumnen under 46rem.
- **Do** visa tangentbordsfokus med en 2px terrakottaring och 3px avstånd, på alla interaktiva element.
- **Do** definiera alla färger som tokens med nattvärden, så båda lägena följer samma struktur.

### Don't:

- **Don't** använda kort, skuggor, rundade hörn eller genomskinliga lager.
- **Don't** lägga till en andra accentfärg.
- **Don't** använda mono som dekoration. Den är till för data och etiketter.
- **Don't** lägga ikoner eller illustrationer där de inte bär information.
