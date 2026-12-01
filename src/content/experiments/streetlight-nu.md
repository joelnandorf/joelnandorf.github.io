---
title: Streetlight
summary: Webbplatsen för föreningen Streetlight, som stöttar 20 fadderbarns skolgång i Addis Abeba. Besökaren kan bli fadder, ge ett julpaket och läsa nyheter, och föreningen redigerar innehållet själv i Pages CMS.
date: 2026-10-30
status: Pågår
url: https://streetlight.nu
tools:
  [
    Claude Code,
    Claude-artefakter,
    Claude-projekt,
    Astro,
    React,
    Tailwind,
    Pages CMS,
    Playwright,
  ]
plugins:
  - name: impeccable
  - name: mattpocock-skills
    url: https://github.com/mattpocock/skills
skills:
  - impeccable:impeccable
screenshots:
  - src: /media/experiments/streetlight-nu/startsida.png
    alt: Startsidan med rubriken "Ett ljus på vägen till skolan." på mörkgrön botten, en gul gatlykta med ljuskon till höger och knapparna Bli fadder och Vad stödet går till.
    caption: Startsidan. Gatlyktan är sajtens bildspråk, och ordet "ljus" står på amhariska bredvid.
  - src: /media/experiments/streetlight-nu/julpaket.png
    alt: Sidan Ge ett julpaket med rubriken "Ge ett julpaket som sprider hopp", ett digitalt julkort med ett paket märkt Addis Abeba och en knapp.
    caption: Ge ett julpaket, sidan som byggdes för julinsamlingen. Under kortet ska en mätare visa insamlingsmålet.
  - src: /media/experiments/streetlight-nu/bli-fadder.png
    alt: Sidan Bli fadder på gul botten. Till höger en streckad ruta med texten "Här visas Repejos formulär för att bli fadder."
    caption: Bli fadder i det lokala bygget. Formuläret kommer från Repejo, och här syns bara en platshållare.
  - src: /media/experiments/streetlight-nu/historia.png
    alt: Sidan Vår historia, från 1995 till idag, med en inledande text och fyra knappar för tidsperioderna.
    caption: Vår historia. Föreningen fyller i tidslinjen själv, och enligt sessionen var bara 1995 och idag ifyllda när sidan byggdes.
  - src: /media/experiments/streetlight-nu/mobil.png
    alt: Startsidan i mobilbredd, 390 px, med rubrik, två knappar, gatlyktan skymtande och kakrutan längst ner.
    caption: Startsidan i mobil. Kakrutan täcker nederkanten tills besökaren väljer.
draft: false
---

Streetlight är webbplatsen för en ideell förening som betalar skolgången för 20 fadderbarn i Addis Abeba. Man kan bli fadder, ge ett julpaket, läsa nyheter och läsa föreningens historia, och föreningen ändrar texter, siffror och nyheter själv utan att röra koden.

### Så gick det till

1. Den 30 oktober byggde jag två statiska förslag med Claude: V1 med en lyktstolpe och V2 med vägmärken i natten, bredvid varandra i samma repo. De är de första commits i [streetlight-nu/web](https://github.com/streetlight-nu/web).
2. Med skillen impeccable tog jag fram ett helt designsystem med logotyp, färgsättning och typografi. Tokens från det ligger i `src/styles/tokens.json`.
3. Därefter byggdes sajten om i Astro med React-öar, shadcn/ui och Tailwind v4. Enligt ADR 0001 var önskemålet "React", men sajten har få interaktiva delar och ska ligga statiskt på GitHub Pages. React Router med prerender, Next.js och en Vite-SPA övervägdes och valdes bort.
4. Under första veckan i november kom nyheter, föreningsuppgifter, Bli fadder och en historiesida som föreningen fyller i via Pages CMS. Ett tomt fält i CMS ger ingen text, rad eller sektion på sidan. Tester kontrollerar det mot ett bygge med tomma uppgifter.
5. Betalning och formulär hämtas från den externa tjänsten Repejo. Vilka externa anrop som är tillåtna står i ADR 0003, och Google Tag Manager laddas först när besökaren har accepterat i kakrutan (ADR 0004).
6. I november tillkom funktionsflaggor (`pa`, `av`, `ejProduktion`) som föreningen styr i Pages CMS, och julinsamlingen Ge ett julpaket. Sidan startar och slutar på datum som föreningen anger. Länken i menyn syns bara medan insamlingen pågår, en vecka före och efter.

### Det som fungerar

- Enhetstesterna: 133 gick igenom i 13 filer (`npm test`, kört i dag).
- Bygget: `npm run build` gav 12 sidor utan fel (kört i dag).
- Sidorna på bilderna är öppnade i headless Chromium mot det byggda resultatet, på dator (1280 px) och mobil (390 px).
- Enligt sessionernas egna sammanfattningar gick Playwright-testerna med tillgänglighetskontroll (axe) igenom vid flera tillfällen, till exempel 223 godkända och 6 överhoppade den 14 november. Jag har inte kört dem själv i den här genomgången.

### Det som inte fungerar eller inte är provat

- Repejos formulär och betalning är aldrig sedda fungera i den här genomgången. Lokalt visas bara platshållare, och i en session den 17 november gick det inte att nå den riktiga sajten.
- Jag har inte kört `npm run check` eller `npm run test:e2e`, så "klar" enligt `CLAUDE.md` är inte bekräftat av mig.
- Flera sessioner slutar med att Pages CMS-formulär inte är provade i själva CMS:et, till exempel fälten för bilder på historiesidorna.
- Mätningen med Google Tag Manager (GTM-PPLM8TZG) är inte verifierad hos Google eller Repejo.
- Ett Cloudflare Workers-bygge misslyckades i en session den 28 och 29 november. Jag har inte kontrollerat hur det slutade eller var sajten ligger just nu.
- Enligt en session den 2 november var bara 1995 och idag ifyllda på historiesidan. Jag har inte kontrollerat hur det ser ut nu.
- Samtycke till bilder på barn och familjer ansvarar föreningen för. Bygget kontrollerar det inte.
- E-postutskick och CRM för faddrar finns bara som research i `docs/research/`, inte som något som körs.

### Reflektion

Det som överraskade mig var att designen blev oväntat välgjord och stämde överens med hur jag tänker mig Streetlight.

Jag skulle välja en annan hosting än GitHub Pages för en så här omfattande sajt. Jag kunde bara publicera `master`, inte andra grenar, och det hade varit bra för att förhandsgranska PR:er.
