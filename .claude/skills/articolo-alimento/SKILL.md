---
name: articolo-alimento
description: Pubblica l'articolo italiano del giorno dal calendario blog di davegamba.com (di solito una bozza già scritta dal Mac; se manca la scrive da zero dalla coda alimenti), lo aggiunge alla pagina hub /blog/alimenti-fanno-male-o-ingrassare quando serve e manda la mail a Dave. Usa quando parte la routine del martedì e venerdì, o quando Dave dice "/articolo-alimento", "fai il prossimo alimento", "pubblica l'articolo del giorno".
---

# Articolo alimento della settimana (italiano)

Pubblica **un** articolo italiano su `www.davegamba.com/blog/<slug>`. Gira in automatico
il martedì e il venerdì alle 9:00 (routine cloud; dal 22/12/2026 due volte a settimana) e
Dave non approva prima: **i controlli di questa skill sono
l'unica rete di sicurezza**. Nel dubbio, non pubblicare e scrivilo nella mail.

Questa skill è autosufficiente: nel cloud c'è solo questo repository, non la
memoria di Dave. Tutto quello che serve è qui.

Modelli di tono e struttura (leggine almeno due prima di scrivere):
`content/blog/tonno-in-scatola-fa-male.mdx`, `content/blog/ricotta-fa-ingrassare.mdx`,
`content/blog/burro-di-arachidi-fa-ingrassare.mdx`. Pagina hub:
`content/blog/alimenti-fanno-male-o-ingrassare.mdx`.

---

## 0. Prima di tutto

1. `git pull --rebase` (sul repository lavorano anche altre sessioni).
2. Leggi `AGENTS.md`: questa è una versione di Next.js diversa da quella che conosci.
3. **Dal 22/12/2026 c'è il calendario** `docs/calendario-blog.md`: gli articoli li scrive in anticipo
   il Mac di Dave come bozze nascoste (`published: false`). Cerca la riga con la **data di oggi**;
   se non c'è o non è `bozza pronta`, la **più vecchia riga `bozza pronta` con data già passata**.
   - Trovata → **non scrivere niente da zero: vai alla sezione 0b** e poi salta alla 6.
   - Nessuna bozza pronta → scrivi da zero come sotto, prendendo dalla coda la voce della riga
     di oggi del calendario (o, se non c'è, la prima voce `da fare` della coda). **Mai saltare un'uscita.**
     A fine lavoro segna anche nel calendario quella riga `pubblicato <AAAA-MM-GG>`.
   Le voci della coda con `Pagina hub: no` (integratori, allenamento, dieta) non vanno nella
   pagina hub: niente sezione 5.1 e il controllo si lancia con `--no-hub`.
4. (Solo se scrivi da zero) Leggi `docs/coda-alimenti.md`. Prendi la voce indicata al punto 3.
   - Coda senza voci `da fare` → non scrivere niente, mail "coda finita" (sezione 8) e fermati.
   - La voce ha ancora "Domande Google: (da raccogliere dal Mac)" → **non scrivere**:
     mail "Blog IT: servono le domande Google per <voce>" e fermati. (Google dal
     cloud non restituisce risultati: le domande le raccoglie il Mac di Dave.)
   - La voce ha "Copertina: da fare" oppure il file
     `public/images/blog/<slug>-davegamba.jpeg` non esiste → **non scrivere**:
     mail "Blog IT: manca la copertina per <voce>" e fermati.
5. Guarda la copertina con Read. Se ha scritte, loghi, mani deformi o è chiaramente
   sbagliata: non pubblicare, mail con il motivo.
6. Controlla che non esista già un articolo sullo stesso alimento
   (`ls content/blog/`, grep del nome nei titoli). Se esiste: stato
   `saltato <data>: esiste già <slug>`, mail, fermati.

## 0b. Uscita di una bozza già scritta

1. Apri `content/blog/<slug>.mdx` e guarda la copertina con Read (stesse regole del punto 0.5).
   Rileggi l'articolo: se trovi un errore evidente (numero senza fonte, prescrizione al lettore,
   "BIM", "21 minuti") correggilo; se è grave e non sai correggerlo, non pubblicare e scrivilo nella mail.
2. Nel frontmatter: `date:` = oggi (`AAAA-MM-GGT00:00:00.000Z`), `published: true`.
3. Pagina hub "sì" nel calendario → sezione 5.1 (riga in tabella, risposta breve, numero nel titolo).
4. Sezione 5.2: link verso il nuovo articolo in 1-2 articoli già pubblicati. Se nel calendario ci sono
   articoli già usciti dello stesso tema (es. birra ↔ vino, zucchero ↔ dolcificanti), aggiungi il link
   in entrambi i sensi.
5. Sezione 6 (build + `node scripts/check-alimento.mjs <slug>`, con `--no-hub` se hub "no").
6. Sezione 7, ma il commit si chiama `Articolo alimento: <slug> (bozza)`, nel `git add` metti anche
   `docs/calendario-blog.md`; nel calendario la riga diventa `pubblicato <AAAA-MM-GG>`, nella coda
   la voce `fatto <AAAA-MM-GG> · https://www.davegamba.com/blog/<slug>`.
7. Sezione 8 (mail). Aggiungi quante righe del calendario sono `bozza pronta` e quante `da scrivere`.

## 1. Domande vere della gente

Le domande sono nella voce della coda, raccolte dal box "Le persone hanno chiesto
anche" di Google. Usale così:
- **Titolo, H2, H3 nascono da queste domande**, scritte come le scrive la gente.
- Un tema con più domande diventa H2; una domanda precisa diventa H3.
- La sezione "## Le Domande che la Gente Fa su Google" risponde a 8-12 domande vere,
  copiate quasi alla lettera, risposta di 2-4 righe ciascuna.
- Filtra: fuori tema, clickbait, domande mediche personali (lì: rimando al medico).

## 2. Fonti: zero fonti non verificate, zero numeri inventati

Nel blog sono state trovate decine di fonti false e numeri gonfiati. Per ogni studio:
1. Cercalo con il connettore PubMed (o `esearch.fcgi`). Usa solo studi che hai
   trovato davvero, preferendo meta-analisi, revisioni e trial sull'uomo.
2. Titolo vero dal DOI: `curl -s https://api.crossref.org/works/<DOI>` →
   `message.title`. Deve essere lo studio che stai citando.
3. Numeri dall'abstract (connettore PubMed o `efetch.fcgi?db=pubmed&id=<PMID>&rettype=abstract&retmode=text`).
   **Leggi anche le CONCLUSIONI**, non solo i numeri.
4. Il numero non c'è nell'abstract → cercalo nel testo completo (PMC) o rendi
   l'affermazione qualitativa. Mai un numero senza fonte.
5. Limiti dichiarati (studio osservazionale, pochi partecipanti, animali): **dillo nel testo**.
6. Valori nutrizionali: USDA FoodData Central
   (`https://api.nal.usda.gov/fdc/v1/food/<fdcId>?api_key=${USDA_API_KEY:-DEMO_KEY}`)
   o tabelle CREA. La `DEMO_KEY` spesso risponde 429: aspetta un minuto, riprova una
   volta, poi scrivi valori arrotondati con "circa, controlla l'etichetta".
7. Enti: EFSA, OMS, CREA (Linee guida per una sana alimentazione), ministero della Salute.
8. Marchi e prodotti: solo se verificati, altrimenti generico.

## 3. Scrittura: voce di Dave Gamba

Dave è personal trainer online dal 2009, oltre 3.000 clienti, autorità scientifica
con comunicazione diretta, anti-fuffa.
- prima persona singolare, frasi corte, a capo spesso, opinioni nette
- niente domande retoriche in apertura, niente frasi di riscaldamento, niente
  "in questo articolo vedremo", niente superlativi vuoti, niente riferimenti che datano il testo
- niente tono accademico: ogni termine tecnico spiegato con parole semplici nella stessa frase
- **target ampio**: uomini e donne, giovani e over 40. Esempi vari, non solo il manager 40enne
- **mai prescrizioni dirette al singolo lettore** ("devi mangiare 80 g"): parla di
  come fai tu, di cosa dicono gli studi, di pattern generali. Sui temi medici rimanda al medico
- **mai il trattino lungo "—" nei titoli**: usa i due punti. Nel testo usalo poco
- il metodo, se serve, è "Breve-Intenso-Mirato" per esteso, **mai "BIM"**
- per il Club: "meno di mezz'ora al giorno", **mai "21 minuti"**
- citazioni inline nel testo: `([Autore et al., Rivista, anno](https://doi.org/...))`

## 4. Struttura obbligatoria (come i modelli)

```mdx
---
title: "<Alimento> Fa Ingrassare? <promessa con la domanda principale>"
date: <data di oggi>T00:00:00.000Z
category: Nutrizione
excerpt: "<massimo 155 caratteri, risposta + un dato concreto>"
image: /images/blog/<slug>-davegamba.jpeg
imageAi: true
published: true
---

<div className="succo-box">
  ## Il Succo della Guida

  * 4-5 punti, comprensibili da soli, almeno due con un dato
</div>

## 1. Risposta Diretta: <domanda principale>?
Un paragrafo denso che risponde subito (è quello che Google usa nelle risposte in evidenza).

## 2-6. H2 dalle domande di Google, con H3 (valori nutrizionali, quanto mangiarne,
## la sera, a dieta, controindicazioni, come sceglierlo...)

<QuizCtaMid />   (a metà articolo, tra due H2)

## 7. Il Punto di Frizione: <titolo specifico>
## Conclusione: <titolo>

<ClubCta />

**Sali di livello,**

**Dave.**

→ Tutti gli alimenti: [Fa male o fa ingrassare? Le risposte alimento per alimento](/blog/alimenti-fanno-male-o-ingrassare)

→ Approfondisci: [<titolo>](/blog/<slug-esistente>)
→ Approfondisci: [<titolo>](/blog/<slug-esistente>)

## Le Domande che la Gente Fa su Google
### <domanda vera>?
<risposta 2-4 righe>

## FAQ: Domande Frequenti
### <domanda>?
<risposta in UN SOLO paragrafo: il parser legge solo il primo>

## Riferimenti Scientifici
[\[1\] Autore et al. (anno). Titolo vero. Rivista.](https://doi.org/...)
```

- **Almeno 2 tabelle** (es. valori per 100 g a confronto; porzioni/situazioni) e **3 liste**.
- **4-6 FAQ** che NON ripetono gli H2 né le domande Google.
- **Punto di Frizione scritto da zero** per questo alimento: il lettore ha la
  risposta, mostragli perché da sola non basta. Righe corte. Mai uno stampo.
- **Link interni**: 3-5 nel testo verso articoli esistenti in `content/blog/` dove
  c'entrano (deficit-calorico, quante-proteine-al-giorno, calcolo-fabbisogno-calorico,
  fibre-solubili-insolubili, gli altri alimenti della hub...). Solo slug che esistono.
- Lunghezza simile ai modelli (circa 1.800-2.500 parole). Mai riempitivo.

## 5. Collegamenti (stesso commit)

1. **Pagina hub** `content/blog/alimenti-fanno-male-o-ingrassare.mdx`:
   - aggiungi una riga alla tabella "## La Tabella: Gli Alimenti in Breve", stesso
     formato delle altre: `| [<Alimento>](/blog/<slug>) | <fa male?> | <fa ingrassare?> | <il punto da sapere> |`
   - aggiungi una risposta breve (H3 + 3-5 righe + link) nella sezione H2 giusta.
     Se non c'è un gruppo adatto, crea un H2 nuovo **prima** di "## Punto di Frizione"
     (es. "## Carboidrati: Pasta, Pane, Riso e Patate", "## Frutta e Dolci"),
     separato con `---` come gli altri.
   - aggiorna il numero nel titolo: "La Verità su **N** Alimenti Comuni" = righe della tabella.
   - controlla che il Succo e la risposta diretta della hub restino veri anche con
     il nuovo alimento. Se non lo sono più, correggili con una frase precisa.
2. **Articoli vicini**: aggiungi un link verso il nuovo articolo in 1-2 articoli
   esistenti dove c'entra davvero (una frase o una riga "→ Approfondisci:"). Niente forzature.
3. Non toccare layout, componenti, `next.config.ts`, `lib/`.

## 6. Build e controlli: se uno fallisce, NON si pubblica

```bash
npm ci            # solo se manca node_modules
npx next build
node scripts/check-alimento.mjs <slug>
```

- Build fallita → correggi e riprova. Dopo 2 tentativi falliti: niente commit, mail di errore.
- `check-alimento.mjs` con ERRORE → correggi e riprova. Gli AVVISI leggili e decidi.
- Lo script stampa il titolo vero di ogni DOI: **confrontalo con la citazione**.

## 7. Pubblicazione

Aggiorna `docs/coda-alimenti.md` nella voce: stato `fatto <AAAA-MM-GG> · https://www.davegamba.com/blog/<slug>`.

```bash
git add content/blog/<slug>.mdx content/blog/alimenti-fanno-male-o-ingrassare.mdx docs/coda-alimenti.md <articoli vicini modificati>
git commit -m "Articolo alimento: <slug>"
git pull --rebase && git push
```

Vercel pubblica da solo dopo il push. **Non aspettare il deploy.**
Se hai saltato una voce: stato `saltato <data>: motivo`; la successiva si fa
all'uscita seguente (un articolo per esecuzione, mai due).

## 8. Mail a Dave (sempre, anche se è andato tutto male)

Con il connettore Gmail, a **davept.info@gmail.com**, oggetto
`Blog IT: <esito> – <slug o motivo>`. In italiano, massimo 10 righe:
- esito: pubblicato / NON pubblicato e perché / coda finita
- URL dell'articolo
- "Se vuoi: Search Console → Controllo URL → Richiedi indicizzazione per <URL>"
- dubbi, fonti che non sei riuscito a verificare, cosa hai cambiato nella hub
- quante voci `da fare` restano (se ≤ 3: "la coda sta finendo: aggiungo le riserve?")

Se il connettore Gmail non c'è, scrivi lo stesso riepilogo come ultimo messaggio.

## Cosa NON fare mai

- Più di un articolo per esecuzione.
- Pubblicare una bozza con una data diversa da quella di oggi, o pubblicare bozze di date future.
- Pubblicare con un controllo fallito, senza domande Google o senza copertina.
- Aggirare verifiche anti-robot.
- Inventare fonti, numeri, marchi, prodotti o testimonianze.
- Generare copertine (le fa il Mac di Dave).
- Modificare codice, layout o configurazione del sito.
