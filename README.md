# joelnandorf.github.io

Personlig sida för Joel Nandorf — namn, kort presentation och kontaktuppgifter.

## Tech stack

- [Astro](https://astro.build) — statisk sajtgenerator
- [Tailwind CSS](https://tailwindcss.com) (v4, via Vite-plugin)
- [Pages CMS](https://pagescms.org) — redigera innehåll via webbgränssnitt (se [`.pages.yml`](.pages.yml))
- Publiceras på [Vercel](https://vercel.com)

## Kom igång

Kräver Node.js 24.

```bash
npm install
npm run dev
```

Sajten körs på `http://localhost:4321`.

### Övriga kommandon

| Kommando               | Beskrivning                               |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Startar lokal dev-server                  |
| `npm run build`        | Bygger produktionsversionen till `dist/`  |
| `npm run preview`      | Förhandsgranskar produktionsbygget lokalt |
| `npm run format`       | Formaterar koden med Prettier             |
| `npm run format:check` | Kontrollerar formattering utan att ändra  |

Ett pre-commit-hook (Husky + lint-staged) kör Prettier automatiskt på ändrade filer.

## Projektstruktur

```
src/
├── components/  # Header och Footer
├── content/     # Redigerbart innehåll (Pages CMS)
├── layouts/     # Sidlayout
├── lib/         # Hjälpfunktioner (experiment)
├── pages/       # Startsida, experiment och 404
└── styles/      # Globala stilar
```

## Redigera innehåll med Pages CMS

Texten på startsidan ligger i [`src/content/pages/home.md`](src/content/pages/home.md) och kan redigeras i [Pages CMS](https://app.pagescms.org): logga in med GitHub, välj repot och redigera under **Sidor**. Ändringar committas till repot och triggar en ny deploy. Fälten definieras i [`.pages.yml`](.pages.yml) och måste hållas i synk med schemat i [`src/content.config.ts`](src/content.config.ts).

## Deploy

Sajten ligger på Vercel i projektet `nandorf-dev`. Varje push till `main` publiceras till produktion och varje PR får en förhandsversion.

`/vikflyg/` byggs inte här. Den kommer från repot [joelnandorf/vikflyg](https://github.com/joelnandorf/vikflyg) på GitHub Pages och hämtas in via en rewrite i [`vercel.json`](vercel.json).

## Lägga till ett AI-experiment

Varje experiment är en markdown-fil i [`src/content/experiments/`](src/content/experiments) (eller **AI-experiment** i Pages CMS). Fälten: titel, sammanfattning, datum, status, länk, verktyg och skärmbilder. Själva texten under frontmattern är beskrivningen "Så gick jag tillväga".

- **Länk:** experimentet kan ligga i `public/`, t.ex. `public/vikflyg/index.html`, och länkas som `/vikflyg/`. Det hamnar då på `nandorf.dev/vikflyg/`.
- **Skärmbilder:** lägg filerna i `public/media/experiments/<namn>/` och ange sökvägen `/media/experiments/<namn>/bild.png`.
- **Utkast:** `draft: true` visas bara i dev-servern, inte i produktion.
