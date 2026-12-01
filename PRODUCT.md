# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Kollegor och teknikintresserade: människor som arbetar med eller är nyfikna på AI och mjukvara, och som vill se hur Joel Nandorf jobbar och få idéer av hans experiment. De kommer för att läsa och prova, inte för att utvärdera en kandidat.

## Product Purpose

nandorf.dev är Joel Nandorfs personliga sajt. Joel är tech lead i Umeå och arbetar med AI i produktion. Sajten visar arbetet i stället för att beskriva det: AI-experiment som går att köra på samma domän, med en sammanfattning, skärmbilder och en ärlig beskrivning av hur de byggdes. Framgång är att en besökare förstår vad ett experiment är och hur det gjordes, och kan öppna det.

## Positioning

Experimenten är körbara på nandorf.dev, och varje beskrivning bygger på vad som faktiskt gjordes och testades, inklusive vad som inte är provat. Det skiljer sajten från en CV-sida som bara påstår vad någon kan.

## Operating Context

- Sajten byggs med Astro och Tailwind och publiceras statiskt via GitHub Pages på nandorf.dev.
- Innehåll redigeras i Pages CMS (`.pages.yml`) och i markdown under `src/content/`.
- Ett experiment är en markdown-fil under `src/content/experiments/` och kan ha en egen körbar sida på samma domän. Skärmbilder ligger under `public/media/experiments/`.
- Experimentens arbetsflöde sker ofta i Claude Code-sessioner, och beskrivningarna hämtar underlag från sessionshistorik och repon.

## Capabilities and Constraints

- Språket är svenska (`lang="sv"`), och all text, meny och alla etiketter skrivs på svenska.
- Sajten är statisk: ingen backend, ingen spårning, inga tunga ramverk i webbläsaren.
- Innehållsschemat i `src/content.config.ts` och fälten i `.pages.yml` hålls i synk.
- Experimentbeskrivningar bygger bara på det som faktiskt gjordes och testades. Det som inte är provat sägs, och inga motiv eller resultat hittas på.
- Utkast (`draft: true`) visas bara i dev-servern.
- Ej bestämt: om experiment ska kunna ligga i det här repot eller i egna repon, och hur de i så fall publiceras under nandorf.dev.

## Brand Commitments

- Namnet och domänen är nandorf.dev, med `.dev` som den enda markerade delen av logotypen.
- Rösten är saklig och personlig. Beskrivningar skrivs i jag-form när Joel står som avsändare.

## Evidence on Hand

- Ett publicerat experiment, Vikflyg (`/vikflyg/`), med fem skärmbilder i `public/media/experiments/vikflyg/` och en beskrivning byggd på sessionshistorik och repot `joelnandorf/vikflyg`.
- Inga omdömen, kundcase eller pressklipp finns, och sådana ska inte hittas på.
- `/vikflyg/` ligger inte i det här repot, så länken fungerar bara så länge sidan serveras från annat håll.

## Product Principles

1. **Visa, bevisa inte.** Experimentet själv och skärmbilder är beviset. Påståenden utan något att öppna räknas inte.
2. **Redovisa det som inte är provat.** Ärlighet om begränsningar är en del av innehållet, inte en brasklapp.
3. **Ett fokus per sida.** Varje sida har ett enda budskap och en enda handling.
4. **Enkelt att fylla på.** Att lägga till ett experiment ska gå i Pages CMS utan kod.
5. **Håll det statiskt och litet.** Inget som kräver backend eller spårning.
