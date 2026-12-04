---
name: nytt-repo
description: Skapar ett nytt GitHub-repo med en enkel grundstruktur som agenter och människor lätt hittar i, förberett för Matt Pococks skills.
disable-model-invocation: true
---

# Nytt repo

Skapa ett GitHub-repo med en liten grundstruktur där README är ingången för människor, `AGENTS.md` är ingången för agenter och varje fil säger var nästa fil finns. Strukturen är _tunn_: den innehåller bara det som behövs dag ett. Matt Pococks skills lägger till resten (`GLOSSARY.md`, `docs/adr/`) när det behövs.

## Steg

### 1. Ta reda på vad repot är

Fråga Joel efter det som saknas i prompten, i ett enda meddelande:

- **Namn**: kebab-case, t.ex. `kassabok-api`.
- **Syfte**: en mening om vad repot gör och för vem.
- **Stack**: språk och ramverk, eller "ingen än".
- **Ägare**: `joelnandorf` om inget annat sägs.

Klart när alla fyra är besvarade. Gissa inte syftet.

### 2. Skapa repot

Skapa det **privat** med README, utan mallar:

```bash
gh repo create <ägare>/<namn> --private --description "<syfte>" --clone
```

Fungerar inte `gh repo create` (t.ex. i en molnsession utan GraphQL), använd `gh api user/repos -f name=<namn> -f description="<syfte>" -F private=true`. Koppla sedan in repot i sessionen med `add_repo` och klona det.

Klart när `gh repo view <ägare>/<namn>` skriver ut repot och du står i klonen. Publikt görs först när Joel ber om det.

### 3. Skriv grundstrukturen

Läs [`mallar.md`](./mallar.md) och skriv filerna därifrån, med platshållarna ifyllda:

```
README.md       ingång för människor
AGENTS.md       ingång för agenter, enda källan för agentregler
CLAUDE.md       en rad: @AGENTS.md
docs/README.md  index över dokumentationen
.gitignore
```

Klart när varje fil i trädet finns och inga `<platshållare>` återstår (`grep -rn '<' README.md AGENTS.md docs/`).

Lägg bara till källkod, lint eller CI om Joel bett om det. Tom struktur som ingen läser är brus.

### 4. Förbered Matt Pococks skills

1. Kontrollera att pluginet finns: `claude plugin list | grep mattpocock`. Saknas det, be Joel köra `claude plugin install mattpocock-skills@claude-plugins-official` och vänta på besked.
2. Kör `/setup-matt-pocock-skills` i det nya repot. Välj **AGENTS.md** när den frågar vilken fil som ska redigeras, eftersom `CLAUDE.md` bara importerar den. Issue tracker: GitHub.
3. Kontrollera att `AGENTS.md` nu har ett `## Agent skills`-avsnitt och att `docs/agents/` finns.

Klart när `docs/agents/issue-tracker.md` finns och `AGENTS.md` pekar på den. Hoppa inte över steget: utan det saknar `to-spec`, `to-tickets` och `triage` en plats att skriva till.

### 5. Committa och pusha

En commit på default-branchen: `chore: grundstruktur`. Pusha. Rapportera repots URL och vilka filer som skapades.

Klart när `git status` är rent och `git log origin/HEAD..HEAD` är tom.
