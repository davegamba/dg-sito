---
name: articolo-pt
description: Scrive e pubblica il prossimo articolo del blog in portoghese del Brasile di davegamba.com (/pt/) prendendolo dalla coda, adattandolo dall'articolo italiano e da quello spagnolo già pubblicati. Usa quando parte la routine settimanale del mercoledì, o quando Dave dice "/articolo-pt", "fai il prossimo articolo portoghese", "pubblica l'articolo in portoghese della settimana".
---

# Articolo portoghese (Brasile) della settimana

Pubblica **un** articolo in portoghese del Brasile su `www.davegamba.com/pt/<slug>`,
adattato da un articolo italiano di `content/blog/` e dalla sua versione spagnola
in `content/es/` (già controllata). Gira in automatico ogni mercoledì
(routine cloud, dal 11/11/2026) e Dave non approva prima: **i controlli di questa skill sono
l'unica rete di sicurezza**. Nel dubbio, non pubblicare e scrivilo nella mail.

Questa skill è autosufficiente: nel cloud c'è solo questo repository, non la
memoria di Dave né la cartella `references/`. Tutto quello che serve è qui.

Copia della skill `articolo-es` (stesse regole, collaudate su 7 articoli spagnoli).
Modello di tono e struttura: `content/pt/iogurte-grego-beneficios-faz-mal-engorda.mdx`
(fatto a mano il 30/10/2026).

---

## 0. Prima di tutto

1. `git pull --rebase` (sul repository lavorano anche altre sessioni).
2. Leggi `docs/coda-pt.md`. **Prima di tutto cerca una bozza da far uscire** (sezione 0a).
   Solo se non ce n'è una valida oggi, prendi la **prima voce con stato `da fare` che ha già le domande
   di Google** (riga `- **Domande Google** (<data>, hl=..):` con l'elenco).
   - Mai un'uscita saltata: se nessuna voce `da fare` ha le domande, prendi comunque la prima
     `da fare` e segui il ripiego della sezione 1. Scrivilo nella mail.
   - Se hai preso una voce che non è la prima `da fare`, le voci sopra restano `da fare`
     (le prenderai quando il Mac avrà raccolto le domande).
   - Coda vuota → prima riempila (punto 0b), poi prendi la prima voce nuova e vai avanti.
3. Leggi l'articolo italiano di partenza in `content/blog/<slug-it>.mdx`, la sua
   versione spagnola in `content/es/<slug-es>.mdx` (indicata nella coda) e gli
   articoli già pubblicati in `content/pt/` per tono e formato.
4. Leggi `AGENTS.md`: questa è una versione di Next.js diversa da quella che conosci.

## 0a. Bozze già pronte (scritte in anticipo il 23/12/2026)

Alcune voci hanno stato `bozza pronta` e una `Data uscita`. L'articolo esiste già in
`content/pt/<slug>.mdx` con `published: false`: **non si riscrive**.

Prendi la bozza con la `Data uscita` più vecchia tra quelle con data **uguale o precedente a oggi**
e con la **gemella italiana già uscita** (nel file `content/blog/<slug-it>.mdx`: `published: true` e
`date` non futura). Una sola per esecuzione, anche se ce ne sono due arretrate. Poi:
1. nel file portoghese: `published: true` e `date:` di oggi;
2. `pt: "<slug-pt>"` nella riga del gruppo in `PAIRS` di `lib/translations.ts` (sezione 4). Se la riga
   con quell'italiano non esiste ancora, creala. Mai prima del giorno di uscita;
3. se l'italiano o lo spagnolo sono stati corretti dopo il 23/12/2026 (`git log` sui file), riporta la correzione;
4. build e controlli (sezione 5), pubblicazione (sezione 6), mail (sezione 7). Salta le sezioni 1-3.

Se la gemella italiana non è ancora uscita, lascia la bozza com'è, scrivilo nella mail e prova la
bozza successiva con data valida. Nessuna bozza valida → prima voce `da fare`, come al solito.
Mai far uscire una bozza prima della sua data. Stato `fermo` = Dave ha bloccato l'uscita: non toccarla.

## 0b. Coda che si riempie da sola

Dopo aver scelto la voce del giorno, conta le altre voci `da fare` **e `bozza pronta`** in `docs/coda-pt.md`.
**Se sono meno di 3**, aggiungi in fondo alla coda **4 voci nuove**, scelte dall'alto di `docs/classifica-it.json` (articoli italiani in ordine di clic e impressioni, aggiornata ogni lunedì dal Mac di Dave), **prendendo prima quelli già pubblicati in spagnolo** (in `lib/translations.ts` hanno `es:` ma non `pt:`): il portoghese parte dall'italiano e dallo spagnolo già controllato. Solo se non ne restano, prendi anche articoli senza versione spagnola (allora parti solo dall'italiano).

Salta un articolo se:
- è già nella coda (qualsiasi stato: cerca lo slug italiano nelle righe `Italiano:`);
- è già tradotto (`lib/translations.ts` ha già `pt:` per quello slug, o esiste in `content/pt/`);
- è stagionale o legato a una data (estate, settembre, Natale, Black Friday, "dopo le feste"...);
- parla di farmaci (Ozempic e simili);
- è una pagina-raccolta che rimanda ad altri articoli (es. `alimenti-fanno-male-o-ingrassare`).

Tutto il resto entra, **allenamento ed esercizi compresi** (deciso da Dave l'11/12/2026).

Formato di ogni voce nuova (numerazione che continua dall'ultima):

```
## <N>. <tema come lo cerca la gente in Brasile>
- **Stato:** da fare
- **Italiano:** `content/blog/<slug-it>.mdx`
- **Spagnolo:** `content/es/<slug-es>.mdx` (oppure: non ancora pubblicato, parti solo dall'italiano)
- **Slug portoghese proposto:** `<slug>`
- **Ricerche:** <4 ricerche, separate da punto e virgola>
- **Domande Google:** (da raccogliere dal Mac)
```

Le 4 ricerche sono le frasi che la gente scrive davvero su Google, nella lingua del posto,
non traduzioni dell'italiano (es. `kefir benefícios; kefir faz mal; kefir engorda; kefir de leite ou de água`). La prima è la ricerca principale.
Lo slug segue la ricerca principale (minuscole, trattini, niente accenti).
Il Mac di Dave raccoglie le domande (hl=pt-BR&gl=br) nei giorni successivi.

Le voci nuove vanno nello **stesso commit** dell'articolo (il file della coda è già nel `git add`).
Se `docs/classifica-it.json` non esiste o non ti fa trovare 4 articoli validi, aggiungi quelli che trovi e scrivilo nella mail.

## 1. Domande vere della gente

La voce della coda contiene già le domande di Google ("As pessoas também perguntam",
raccolte in anticipo dal Mac di Dave con `hl=pt-BR&gl=br`). Usa quelle.
**Non copiare le domande dell'articolo spagnolo**: in Brasile si cerca in modo diverso.

Se la voce non le ha: prova a raccoglierle (massimo 5-6 ricerche, 3-4 secondi
tra una e l'altra). **Se Google mostra una verifica anti-robot o tutto torna
vuoto, non aggirarla mai**: ricava i temi dai titoli dei primi risultati con
la ricerca web e scrivilo nella mail ("domande non raccolte").

Regole:
- **Titolo, H2, H3 e FAQ nascono da queste domande quando sono coerenti**,
  scritte come le scrive la gente. Mai tradurre i titoli italiani.
- Filtra: fuori tema, clickbait, domande mediche personali (lì: rimando al medico).
- Un tema con più domande diventa H2; una domanda precisa diventa H3; le
  domande secche vanno nelle FAQ.

## 2. Fonti: verificale TUTTE, anche quelle dell'italiano

Nel blog italiano sono state trovate decine di fonti false e numeri gonfiati,
e ci sono finiti dentro anche articoli spagnoli copiati prima della
correzione (yogur: due DOI sbagliati; creatina: una revisione che diceva
l'opposto). Anche le fonti dell'articolo spagnolo vanno ricontrollate. **Non copiare nessuna fonte senza ricontrollarla.**

Per ogni studio:
1. Titolo vero dal DOI: `curl -s https://api.crossref.org/works/<DOI>` →
   `message.title`. Deve essere lo studio che stai citando.
2. Numeri dall'abstract: PMID con
   `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&term=<DOI>[doi]`
   (codifica le parentesi quadre nell'URL), abstract con
   `efetch.fcgi?db=pubmed&id=<PMID>&rettype=abstract&retmode=text`. Se c'è il
   connettore PubMed, puoi usare quello.
3. **Leggi anche le CONCLUSIONI**, non solo i numeri: la creatina citava una
   revisione la cui conclusione premiava altri integratori.
4. Il numero non c'è nell'abstract → cercalo nel testo completo (PMC) o rendi
   l'affermazione qualitativa. Fonte sbagliata o introvabile → sostituisci con
   uno studio vero verificato, o togli l'affermazione.
5. Se uno studio ha limiti dichiarati (qualità bassa, pochi partecipanti,
   studio sugli animali), **dillo nel testo**. È uno dei tratti di Dave.
6. Valori nutrizionali: USDA FoodData Central
   (`https://api.nal.usda.gov/fdc/v1/food/<fdcId>?api_key=${USDA_API_KEY:-DEMO_KEY}`).
   La `DEMO_KEY` è condivisa e spesso risponde **429** (limite superato, visto
   nella prova del 27/10/2026). Se succede: aspetta un minuto e riprova una
   volta; se ancora 429, usa i valori dell'articolo italiano **solo** se sono
   già citati come USDA lì, altrimenti scrivi valori arrotondati come
   "aproximado, confira o rótulo". Per il Brasile puoi usare anche la
   tabella TACO (Unicamp) se riesci a verificarla e segnalalo nella mail.
7. Google dal cloud non restituisce risultati (pagina che chiede JavaScript):
   le domande vanno prese dalla coda, raccolte in anticipo dal Mac.
8. Se trovi un errore anche nell'articolo **italiano** o **spagnolo**, correggilo
   pure lì (stessa verifica) e scrivilo nella mail.

## 3. Scrittura: adattamento, non traduzione

**Portoghese del Brasile**, non di Portogallo (il traffico /pt/ è brasiliano):
- "você", mai "tu" coniugato alla portoghese; lessico brasiliano (academia, não ginásio; café da manhã, não pequeno-almoço; geladeira, não frigorífico)
- tono diretto ma caldo, come parla un brasiliano, non una traduzione dallo spagnolo
- esempi, abitudini, prodotti e supermercati del Brasile (requeijão, tapioca, pão de queijo, Pão de Açúcar, Carrefour...). **Marchi e supermercati solo se verificati**, altrimenti generico
- normativa e enti brasiliani quando servono (ANVISA, MAPA per gli alimenti)
- unità metriche, virgola decimale

**Voce di Dave** (personal trainer online dal 2009, oltre 3.000 clienti):
- prima persona singolare, frasi corte, a capo spesso, opinioni nette
- niente domande retoriche in apertura, niente "en este artículo veremos"
- niente superlativi vuoti, niente riferimenti che datano il testo
- niente tono accademico; spiega i termini tecnici con parole semplici
- target ampio: uomini e donne, giovani e over 40
- mai prescrizioni dirette al singolo lettore; sui temi medici rimanda al médico
- **mai il trattino lungo "—" nei titoli**: usa i due punti. Nel testo usalo poco
- il metodo, se serve, è "**Breve-Intenso-Específico**" (uguale in portoghese) per esteso, mai l'acronimo
- le testimonianze dei clienti italiani si riscrivono o si tolgono, mai tradotte

**Struttura obbligatoria** (vedi gli articoli in `content/pt/`):

```mdx
---
title: 'Titolo: con i due punti, keyword in testa'
date: <data di oggi>T00:00:00.000Z
category: Nutrição | Suplementos | Treino
excerpt: "<massimo 155 caratteri, con un dato, senza punti di domanda iniziali>"
image: /images/blog/<copertina>
published: true
---

<div className="succo-box">
  ## O essencial

  * 4-5 punti, comprensibili da soli, almeno uno con un dato
</div>

Apertura diretta, 3-5 righe corte.

> Risposta diretta: un paragrafo denso che risponde alla domanda principale.

---

## H2 (domande di Google) ... 6-8 H2, con H3

## Ponto de atrito

## Perguntas frequentes
### Domanda?
Risposta in UN SOLO paragrafo (il parser legge solo la prima riga).

***

**Suba de nível, Dave.**

***

## Referências
* [Autore et al. (anno). Titolo vero. Rivista.](https://doi.org/...)
```

- **Almeno 2 tabelle e 3 liste.**
- **Citazioni inline** nel testo: `([Autore et al., Rivista, anno](https://doi.org/...))`.
- **FAQ: 5-10 domande che NON ripetono gli H2.**
- **Ponto de atrito scritto da zero** per questo argomento: il lettore ha la
  risposta, mostragli perché da sola non basta. Righe corte. Mai uno stampo.
- **Zero CTA**: niente `<ClubCta />`, `<QuizCta... />`, `<ArticleCta />`, niente
  link al Club, al quiz, al calcolatore o a qualsiasi pagina `/blog/`. Esistono
  solo in italiano.
- **Link interni solo verso `/pt/<slug>` esistenti** (mai verso /es/ né /blog/), e solo dove c'entrano.
- **Copertina**: riusa quella dell'articolo italiano **solo se non ha scritte
  in italiano** (guardala con Read). Se ne ha, usa la copertina di un altro
  articolo portoghese o spagnolo coerente senza scritte, e scrivilo nella mail.

## 4. Collegamento tecnico (due passi, il resto è automatico)

1. Il file: `content/pt/<slug-pt>.mdx`. Slug in portoghese, con la keyword principale.
2. In `PAIRS` di `lib/translations.ts` **aggiungi `pt: "<slug-pt>"` alla riga già
   esistente** del gruppo (quella con l'italiano e lo spagnolo). Non creare una riga
   nuova: un articolo ha un solo gruppo, e l'hreflang it/es/pt nasce da lì.

Indice `/pt`, "Mais artigos", sitemap, eccezione al redirect `/pt/...` si
aggiornano da soli. **Non toccare** layout, componenti, `next.config.ts`.

## 5. Build e controlli: se uno fallisce, NON si pubblica

```bash
npm ci            # solo se manca node_modules
npx next build
node scripts/check-pt.mjs <slug-pt>
```

- Build fallita → correggi l'articolo e riprova. Se non riesci in 2 tentativi: niente commit, mail di errore.
- `check-pt.mjs` con ERRORE → correggi e riprova. Gli AVVISI leggili e decidi.
- Lo script stampa il titolo vero di ogni DOI: **confrontalo con la citazione**.

## 6. Pubblicazione

```bash
git add content/pt/<slug-pt>.mdx lib/translations.ts docs/coda-pt.md
git commit -m "Articolo portoghese: <slug-pt>"
git pull --rebase && git push
```

Aggiorna `docs/coda-pt.md` **nello stesso commit**: stato `fatto <data>`, URL. Se hai
saltato una voce: stato `saltato <data>: motivo`, e passa alla successiva solo
all'uscita seguente (un articolo per esecuzione, mai due).

Vercel pubblica da solo dopo il push. **Non aspettare il deploy, niente
controlli ripetuti.**

## 7. Mail a Dave (sempre, anche se è andato tutto male)

Con il connettore Gmail, a **davept.info@gmail.com**, oggetto
`Blog PT: <esito> – <slug o motivo>`. In italiano, massimo 10 righe:
- esito: pubblicato / NON pubblicato e perché / coda finita
- URL dell'articolo
- "Ricordati: richiesta di indicizzazione in Search Console per <URL>"
- fonti corrette o tolte rispetto all'italiano, domande non raccolte, dubbi
- quante voci restano in coda, quante hanno già le domande, e quali voci nuove hai aggiunto (punto 0b)

Se il connettore Gmail non c'è, scrivi lo stesso riepilogo come ultimo
messaggio della sessione.

## Cosa NON fare mai

- Più di un articolo per esecuzione.
- Pubblicare con un controllo fallito.
- Aggirare verifiche anti-robot.
- Inventare fonti, numeri, marchi, prodotti o testimonianze.
- Toccare articoli italiani se non per correggere un errore verificato.
- Modificare codice, layout o configurazione del sito.
