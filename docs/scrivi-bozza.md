# Scrivi la prossima bozza del calendario blog

Procedura della routine del Mac `scrivi-articoli-piano` (ogni ora 8-23, decisa da Dave il 22/12/2026).
Ogni giro porta **un** articolo fino alla bozza salvata, poi passa al successivo finché c'è tempo
(massimo 3 articoli per giro). Dave non approva prima: **i controlli qui sotto sono l'unica rete di
sicurezza**. Nel dubbio non salvare, scrivi il problema nel riepilogo.

Cartella di lavoro: `/Users/davegamba/Documents/DAVE CLAUDE`. Il sito è in `dg-sito/`.

---

## 0. Il lucchetto (mai due al lavoro insieme)

File: `~/.claude/scheduled-tasks/scrivi-articoli-piano/in-corso.txt` (una riga: `<slug> <AAAA-MM-GG HH:MM>`).

1. Se il file esiste e l'ora scritta è di **meno di 90 minuti fa**: un'altra esecuzione sta lavorando.
   Esci subito, riepilogo "scrittura già in corso (<slug>)".
2. Se esiste ed è più vecchio: il lavoro si era interrotto (Mac chiuso). Riparti da quello slug,
   ricominciando l'articolo da capo (sovrascrivi la bozza a metà se c'è).
3. Altrimenti scegli l'articolo (punto 1) e scrivi il file con slug e ora attuale (`date "+%Y-%m-%d %H:%M"`).
4. **Aggiorna l'ora nel file** all'inizio di ogni fase lunga (fonti, scrittura, build), così chi arriva
   dopo non pensa che tu sia fermo.
5. Alla fine dell'articolo (salvato o saltato) **cancella il file**.

## 1. Quale articolo

`git -C dg-sito pull --rebase --autostash`, poi leggi `dg-sito/docs/calendario-blog.md`.
Prendi la **prima riga dall'alto con stato `da scrivere`** (la riga `subito` per prima).
Nessuna riga `da scrivere` → il piano è finito: riepilogo "piano finito, spegni la routine" e fermati.

I dati della voce (ricerche, domande Google, prompt copertina, note, pagina hub sì/no, categoria)
sono in `dg-sito/docs/coda-alimenti.md` al numero della colonna "N. coda". **Leggi le Note.**

Leggi anche, solo la prima volta in un giro: `dg-sito/AGENTS.md` (Next.js diverso da quello che conosci)
e la skill `dg-sito/.claude/skills/articolo-alimento/SKILL.md` sezioni 1-4 (domande, fonti, voce,
struttura): **valgono tutte, parola per parola.** Modelli da leggere prima di scrivere:
`content/blog/tonno-in-scatola-fa-male.mdx`, `content/blog/ricotta-fa-ingrassare.mdx`, e per gli
articoli senza pagina hub anche `content/blog/quante-proteine-al-giorno.mdx`.

## 2. Domande Google (se la voce ha "(da raccogliere dal Mac)")

Browser integrato (tool `mcp__Claude_Browser__*`): navigate su
`https://www.google.com/search?q=<prima ricerca>&hl=it&gl=it`. Banner cookie → "Rifiuta tutto" (mai "Accetta").
Per ognuna delle 4 ricerche della riga "Ricerche", con javascript_tool dentro google.com:
`fetch('/search?q='+encodeURIComponent(q)+'&hl=it&gl=it')` → testo → `new DOMParser().parseFromString(h,'text/html')`
→ elementi `div[data-q]` → attributo `data-q` (togli doppioni e la riga uguale alla ricerca).
**Pausa di 4 secondi** tra le ricerche. Massimo 8 ricerche per giro.

**BLOCCO**: se l'HTML contiene "unusual traffic", "traffico insolito" o "non sono un robot", o la pagina è
google.com/sorry → **fermati con le ricerche**, mai aggirare una verifica anti-robot. In quel caso questo
articolo resta `da scrivere`: passa alla prossima riga che ha già le domande (le altre le raccoglie la
routine del mattino). Tutte vuote senza quei testi = banner cookie: clicca "Rifiuta tutto" e riprova una volta.

Salva nella voce della coda, al posto di `- **Domande Google:** (da raccogliere dal Mac)`:
`- **Domande Google** (<gg/mm/aaaa>, hl=it):` e sotto una riga per ricerca `  - **<ricerca>**: domanda; domanda; ...`

## 3. Copertina (se la voce ha "Copertina: da fare" o il file non esiste)

Dalla cartella di lavoro: `bash strumenti/copertina_alimento.sh <slug> "<testo della riga Prompt copertina>"`.
Guarda `dg-sito/public/images/blog/<slug>-davegamba.jpeg` con Read. Scritte, loghi, mani o volti deformi,
cibo sbagliato → rilancia **una** volta. Ancora sbagliata → articolo `saltato: copertina` nel riepilogo,
resta `da scrivere`, passa al prossimo. Buona → nella voce `- **Copertina:** pronta`.

## 4. Scrittura

Segui la skill `articolo-alimento` sezioni 1-4 (fonti verificate su PubMed e Crossref, numeri solo
dall'abstract, voce di Dave, struttura, almeno 2 tabelle e 3 liste, 4-6 FAQ, Punto di Frizione scritto
da zero, 3-5 link interni). Differenze per le bozze:

- **Frontmatter**: `date:` = la data della riga del calendario (`AAAA-MM-GGT00:00:00.000Z`; per la riga
  `subito` la data di oggi), `published: false`, `imageAi: true`, `category:` dalla voce della coda.
- **Link interni solo verso articoli già pubblicati** (mai verso altre bozze del calendario: il controllo
  lo blocca). I link tra articoli nuovi li aggiunge la routine di pubblicazione.
- **Pagina hub "sì"**: riga `→ Tutti gli alimenti: [Fa male o fa ingrassare? Le risposte alimento per alimento](/blog/alimenti-fanno-male-o-ingrassare)` come nei modelli.
  **Pagina hub "no"**: niente riga hub; al suo posto 2-3 righe `→ Approfondisci:` verso articoli vicini.
- **Non toccare** la pagina hub, gli altri articoli, layout, componenti, `lib/`, `next.config.ts`.
- Temi delicati: alcol (mai incoraggiare a bere, nessuna dose "che fa bene"), caffè e integratori
  (limiti EFSA, rimando al medico per gravidanza, farmaci, reni, pressione), carni lavorate (IARC spiegata
  in proporzione). Mai prescrizioni al singolo lettore. Mai "BIM", mai "21 minuti".

## 5. Prova di build (la bozza diventa visibile SOLO sul Mac, per la prova)

1. Nel file metti temporaneamente `published: true` e `date:` di oggi.
2. `cd dg-sito && npx next build` (se manca node_modules: prima `npm ci`).
3. `node scripts/check-alimento.mjs <slug> --bozza` (aggiungi `--no-hub` se la pagina hub è "no").
   Confronta ogni titolo stampato da Crossref con la citazione nel testo: deve essere lo stesso studio.
4. Errore di build o ERRORE del controllo → correggi e ripeti. Dopo 2 tentativi falliti: rimetti
   `published: false`, articolo resta `da scrivere`, segnalalo nel riepilogo, passa al prossimo.
5. Superato → **rimetti `published: false` e la data del calendario.** Verifica con Read che sia così.

## 6. Salvataggio (un commit per articolo)

1. Nel calendario la riga diventa `bozza pronta`. Nella coda alimenti la voce: `- **Stato:** bozza pronta`.
2. Dalla cartella di lavoro, solo questi file:
   `git -C dg-sito add content/blog/<slug>.mdx public/images/blog/<slug>-davegamba.jpeg docs/calendario-blog.md docs/coda-alimenti.md`
   `git -C dg-sito commit -m "Bozza blog: <slug> (esce <data>)"`
   `git -C dg-sito pull --rebase --autostash && git -C dg-sito push`
   Mai aggiungere altri file di dg-sito (altre sessioni ci lavorano).
3. Cancella il lucchetto. Se il giro dura da meno di 40 minuti, torna al punto 0 per il prossimo articolo.

### Solo per la riga `subito` (Dieta dopo le feste): pubblica subito

Al punto 5.5 lascia `published: true` e la data di oggi. Il commit si chiama
`Articolo blog: <slug>`, la riga del calendario diventa `pubblicato <AAAA-MM-GG>`, la voce della coda
`fatto <AAAA-MM-GG> · https://www.davegamba.com/blog/<slug>`. Prima del commit aggiungi un link
"→ Approfondisci:" verso il nuovo articolo in 1-2 articoli vicini già pubblicati
(es. `sgarro-abbuffata`, `come-non-ingrassare-a-natale`) e includili nel `git add`.
Poi manda una mail a Dave (connettore Gmail, a davept.info@gmail.com, oggetto
`Blog IT: pubblicato <slug>`) con il link, 3 righe su cosa dice l'articolo e
"Se vuoi: Search Console → Controllo URL → Richiedi indicizzazione". Se il connettore non c'è, scrivilo nel riepilogo.

## 7. Riepilogo finale (5-8 righe)

Articoli salvati in questo giro (slug e data d'uscita), quanti restano `da scrivere`, fonti non
verificate o dubbi, blocchi di Google, copertine rifatte o saltate, errori.

## Cosa NON fare mai

- Pubblicare una bozza (tranne la riga `subito`): le pubblica la routine cloud il martedì e il venerdì.
- Lasciare nel commit un file con `published: true` che non doveva uscire.
- Inventare fonti, numeri, marchi, prodotti, testimonianze.
- Aggirare verifiche anti-robot.
- Aggiungere a git file che non sono quelli del punto 6.
