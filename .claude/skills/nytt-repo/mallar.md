# Mallar

Platshållare står inom `<...>`. Fyll i dem från svaren i steg 1. Prosa på svenska, kod och filnamn på engelska.

## README.md

````markdown
# <namn>

<syfte i en mening>

## Kom igång

```bash
<installera och starta, eller "Inget att installera än.">
```

## Hitta i repot

- [`AGENTS.md`](./AGENTS.md): regler för agenter som arbetar här.
- [`docs/`](./docs/README.md): dokumentation, beslut och ordlista.
````

## AGENTS.md

````markdown
# <namn>

<syfte i en mening>

## Stack

<språk och ramverk, en rad>

## Kommandon

<Bygg, testa, kör: de kommandon som inte syns i package.json eller motsvarande. Radera avsnittet om allt syns där.>

## Struktur

<Katalogerna som finns och vad var och en är till för. En rad per katalog. Uppdatera när en katalog läggs till.>

- `docs/`: dokumentation, se [`docs/README.md`](./docs/README.md).

## Konventioner

<Bara sådant som inte går att läsa ur koden: orsaken bakom ett val, en fälla. Tomt är bättre än fyllnad.>
````

Lämna avsnittet `## Agent skills` till `/setup-matt-pocock-skills`. Skriv det inte själv.

## CLAUDE.md

```markdown
@AGENTS.md
```

## docs/README.md

```markdown
# Dokumentation

Index över det som finns under `docs/`. Lägg till en rad här när en ny fil eller katalog tillkommer.

- `agents/`: hur agenter ska arbeta i repot (skapas av `/setup-matt-pocock-skills`).
- `adr/`: arkitekturbeslut, ett per fil (skapas när det första beslutet fattas).
```

## .gitignore

```
node_modules/
dist/
.env
.env.*
!.env.example
.DS_Store
.scratch/
```

Lägg till stackens egna byggkataloger. `.scratch/` används av Matt Pococks skills för lokala utkast.
