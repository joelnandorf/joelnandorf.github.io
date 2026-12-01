---
name: experiment-writer
description: Skriver ner anteckningar för ett AI-experiment som en post under src/content/experiments/. Använd när Joel vill dokumentera, skriva upp eller publicera ett experiment, eller säger "anteckningar", "skriv ner experimentet" eller /experiment-writer. Underlag är experimentets repo, Claude-historiken och Joels egna reflektioner.
---

# Experimentanteckningar

Gör ett experiment till en kort, ärlig post på nandorf.dev. Bilderna bär berättelsen, texten förklarar bara det bilderna inte kan.

## Underlag

Samla alla tre innan du skriver. Saknas något, fråga Joel i stället för att gissa.

1. **Repot.** Läs README, `git log` (datum, vändpunkter, PR:er), `package.json` och testerna. Kör testerna och bygget om det går, så att "fungerar" bygger på något du själv sett.
2. **Claude-historiken.** Sessioner för repot: lokalt under `~/.claude/projects/`, i molnet via `list_sessions` och `list_events` (med `kinds: ["user","assistant"]`). Leta efter Joels prompter, val mellan alternativ, bakslag och rättelser.
3. **Joels reflektioner.** Be om dem i ett enda meddelande med tre frågor: vad överraskade dig, vad skulle du göra annorlunda, vad litar du inte på? Hitta inte på reflektioner. Skriv bara det Joel sagt, med hans ord.

## Bilder

Bilderna är huvudinnehållet. Välj 4–6 som tillsammans visar experimentet från början till slut.

- Ta dem själv med Playwright (Chromium finns förinstallerat) mot det körande experimentet, `deviceScaleFactor: 2`. Använd Joels egna bilder om de finns.
- Spara i `public/media/experiments/<namn>/` och ange `src: /media/experiments/<namn>/<bild>.png`.
- Skriv `alt` som beskriver vad som syns, och en `caption` på en mening som säger varför bilden är med.
- Visa också det som inte fungerar om det går att fånga (felläge, tomt tillstånd, trasig layout).

## Plugins och skills

Fyll i `plugins` (namn och `url` till repot om det finns) och `skills` (som `plugin:skill`) med det som verkligen användes i experimentets sessioner.

- Hämta dem ur Claude-historiken: `Skill`-anrop, `/kommandon` i Joels prompter och filer som lästs under plugin-mappar. Plugin-mappen under `~/.claude/plugins/` visar vilka skills ett plugin har.
- Ta bara med det som syns i historiken. Är ett anrop osynligt men troligt (till exempel en spec i skillens mall), fråga Joel i stället för att lista det.
- Länka till repot bara om du sett länken i historiken, README eller plugin-metadata. Gissa inte url:er. Saknas länk, utelämna `url`.
- Läs äldre händelser med `before_id` på `list_events`. Första sidan visar bara de senaste.
- Skills du själv kör för att skriva posten, som `humanizer`, hör inte hit.
- Skills ska alltid benämnas med `/` framför, till exempel `/mattpocock-skills:to-spec`. Det gäller i frontmattern, brödtexten, bildtexter och dina rapporter till Joel. Sidan grupperar skills per plugin och visar `/` framför varje namn, så plugins får ingen egen rubrik.

## Skriv posten

Fil: `src/content/experiments/<namn>.md`. Följ schemat i `src/content.config.ts` (`title`, `summary`, `date`, `status`, `url`, `tools`, `plugins`, `skills`, `screenshots`, `draft`). Status är `Pågår`, `Klar` eller `Parkerad`. Börja med `draft: true` tills Joel godkänt.

Brödtexten är beskrivningen på sidan och ska rymmas på en skärm eller två. Rubriknivå `###`, svenska, jag-form, saklig ton. Använd bara de avsnitt som behövs:

- **Ingress.** Två meningar: vad det är och vad man kan göra med det.
- **Så gick det till.** Tre till fem punkter i tidsordning. Ta med Joels verkliga val ("jag valde X framför Y för att …"), inte en genomgång av varje steg.
- **Det som fungerar.** Bara det som är provat, med hur det provades (testantal, webbläsare, enhet).
- **Det som inte fungerar eller inte är provat.** Lika konkret och lika framträdande som föregående avsnitt. Namnge felen, genvägarna och antagandena. Skriv aldrig "i princip klart" eller "fungerar bra" utan belägg.
- **Reflektion.** Två till fyra meningar ur Joels egna svar. Hoppa över avsnittet om Joel inte gett någon.

## Regler

- Konkret före allmänt: siffror, filnamn och PR-nummer i stället för adjektiv.
- Inga påhittade motiv, resultat, mätvärden eller citat. Osäkert, ta bort eller fråga.
- Ett påstående om att något fungerar kräver att du eller Joel sett det fungera. Annars hör det hemma under "inte provat".
- Håll det kort. Om en mening inte tillför något som bilden eller koden inte redan visar, stryk den.
- Skriv utan AI-klichéer (inga "inte X utan Y", staplade tretal eller säljspråk).
- Eventuellt nytt fält i frontmattern kräver ändring i både `src/content.config.ts` och `.pages.yml`.

## Humanizer

Kör alltid skillen `humanizer` på brödtexten, `summary` och alla `alt` och `caption` innan du avslutar. Gör det som filläge: ändra bara prosa och lämna frontmatterns nycklar, länkar, sökvägar och kod orörda. Humanizern får inte lägga till eller ta bort fakta, siffror eller reflektioner. Jämför före och efter, och återställ allt som ändrat innebörd, särskilt under "Det som inte fungerar".

## Avslut

1. `npm run format` och `npm run build` ska gå igenom.
2. Förhandsgranska med `npm run dev` och titta på sidan `/experiment/<namn>/`.
3. Lista för Joel vilka plugins och skills du tagit med och vilka du är osäker på.
4. Lista för Joel vad du hämtat från repo, historik respektive hans egna ord, och vad du lämnat osagt. Committa inte och sätt inte `draft: false` utan att Joel ber om det.
