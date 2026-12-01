# joelnandorf.github.io

Personlig sida för Joel Nandorf — namn, kort presentation och kontaktuppgifter.

## Tech stack

- [Astro](https://astro.build) — statisk sajtgenerator
- [Tailwind CSS](https://tailwindcss.com) (v4, via Vite-plugin)
- [Pages CMS](https://pagescms.org) — redigera innehåll via webbgränssnitt (se [`.pages.yml`](.pages.yml))
- Deploy till GitHub Pages via GitHub Actions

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
├── pages/       # Startsida och 404
└── styles/      # Globala stilar
```

## Redigera innehåll med Pages CMS

Texten på startsidan ligger i [`src/content/pages/home.md`](src/content/pages/home.md) och kan redigeras i [Pages CMS](https://app.pagescms.org): logga in med GitHub, välj repot och redigera under **Sidor**. Ändringar committas till repot och triggar en ny deploy. Fälten definieras i [`.pages.yml`](.pages.yml) och måste hållas i synk med schemat i [`src/content.config.ts`](src/content.config.ts).

## Deploy

Varje push till `main` bygger och publicerar sajten till GitHub Pages via workflowen i [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
