# Brief: pagina "7 lezioni" in stile Hormozi (davegamba.com)

> Prompt per la sessione che lavora su `dg-sito`. Scritto l'11/11/2026 dalla sessione di strategia sui corsi Hormozi.
> Prima di toccare il codice: leggi `dg-sito/CLAUDE.md` e `AGENTS.md` (la versione di Next.js è diversa da quella che conosci: leggi la guida pertinente in `node_modules/next/dist/docs/`, ad esempio per le rotte dinamiche e i metadata), poi mostra a Dave uno **schema** di quello che farai e aspetta il suo ok (regola di progetto).

## Cosa vogliamo

Una pagina pubblica del sito con **7 lezioni video gratuite** sul ripartire e dimagrire, costruita **come le pagine dei corsi gratuiti di Alex Hormozi**. Riferimento da guardare: https://www.acquisition.com/training/scalingstart (e le pagine vicine, ad esempio https://www.acquisition.com/training/leads).

Per ora **i video non ci sono**: al loro posto vanno dei segnaposto. Quando Dave li registrerà, verranno caricati su YouTube e basterà inserire l'ID del video.

**Perché esiste (contesto, non va scritto in pagina):** le lezioni sono contenuto gratuito, senza mail, che costruisce fiducia. La pagina ha **una sola richiesta principale**: la settimana gratis del Club (`/7-giorni`). Sotto, più discreta, c'è la porta per chi vuole il coaching. Le stesse 7 lezioni andranno anche dentro la settimana gratis, ma quello è un altro lavoro, in `dgclub/`: qui non va toccato.

## Com'è fatta la pagina di Hormozi (da riprodurre nella struttura, non nella grafica)

- **Testata:** una piccola etichetta sopra ("START HERE"), il titolo grande, un sottotitolo con il nome del corso.
- **Desktop, tre colonne:**
  - **sinistra:** l'elenco numerato delle lezioni, con la lezione aperta evidenziata;
  - **centro:** il video in 16:9; sotto, il titolo della lezione e un bottone **"Next: [lezione successiva] →"**;
  - **destra:** un riquadro con la richiesta ("Get My Personalized $100M Roadmap"). **Al suo posto mettiamo i nostri due riquadri** (vedi sotto).
- **Ogni lezione ha il suo indirizzo** (`/training/scalingstart`, `/training/context`…), così si può linkare e condividere una lezione sola.
- **In fondo:** l'avvertenza "i risultati non sono tipici, i tuoi dipendono da…".

## La nostra versione

**Indirizzo (provvisorio, da confermare con Dave):** `/riparti` per la pagina iniziale e `/riparti/[lezione]` per le singole lezioni. Se la struttura del sito suggerisce di meglio, proponilo nello schema.

**Testata (testi provvisori, Dave li può cambiare):**
- etichetta: `INIZIA QUI`
- titolo: `Riparti in 7 lezioni`
- sottotitolo: `Il metodo Breve-Intenso-Mirato con Dave Gamba`

**Colonna sinistra: elenco delle lezioni.** Titoli **provvisori**, da tenere in un solo array dati (titolo, slug, breve descrizione, `youtubeId: null`), così Dave li cambia in un punto solo:
0. Inizia qui (presentazione)
1. Perché hai mollato le altre volte (e non era colpa tua)
2. Dimagrire senza contare tutto: le 3 regole che uso io
3. Le proteine a ogni pasto: quanto e come
4. I passi: la cosa più sottovalutata
5. Conta come ti alleni, non quanto
6. Weekend, cene fuori, alcol: come non rovinare la settimana
7. Cosa succede dopo: la progressione dei 6 mesi

**Colonna centrale: il video.**
- Se `youtubeId` è vuoto: un **segnaposto 16:9** nello stile del sito (sfondo scuro, icona play, scritta "Video in arrivo").
- Se c'è l'ID: usa il componente già pronto **`components/VideoYoutube.tsx`** (è già in `app/prova-video` e nel blog; nella memoria c'è la nota che va provato su iPhone prima di usarlo davvero).
- Sotto il video: titolo della lezione, descrizione breve e bottone **"Prossima: [titolo] →"** (sull'ultima lezione il bottone porta alla settimana gratis).

**Colonna destra, riquadro 1 (principale): il riquadro del Club della pagina `/links`.**
- È il primo riquadro di https://www.davegamba.com/links: il componente **`app/links/ClubCard.tsx`** (foto, etichetta "Allenati con me - provalo gratis", "DG Athletic Club", 4 punti, bottone che apre il modulo nome + email e passa la persona a `club.davegamba.com/7-giorni` tramite il cookie `dg_optin`).
- **Riusa lo stesso componente**, non una copia. Gli stili oggi stanno nel `<style>` di `app/links/page.tsx`: spostali dove servono a entrambe le pagine (ad esempio un CSS module condiviso) **senza cambiare l'aspetto né il funzionamento di `/links`**. Verifica `/links` prima e dopo.
- Su desktop il riquadro resta visibile scorrendo (sticky), come quello di Hormozi.
- Testi del riquadro: per ora **identici a `/links`**. Dave sta valutando ritocchi ("Inizia i 7 giorni gratis →", "senza carta", punti scritti come benefici): se lo chiede, rendili configurabili con props, ma non cambiarli di tua iniziativa.

**Colonna destra, riquadro 2 (secondario, sotto il primo): il coaching.**
- Più piccolo e più sobrio del riquadro del Club: bordo oro come `CoachingToggle` in `/links`, ma **bottone a contorno**, non pieno. La gerarchia deve essere chiara: la settimana gratis è la richiesta principale, il coaching è per pochi.
- Testi (provvisori):
  - titolo: `Preferisci che ti segua io?`
  - testo: `Analizzo la tua situazione e ti dico se e come posso aiutarti.` (aggiungere "Posti limitati ogni mese" **solo se Dave conferma** che è vero)
  - bottone: `Richiedi la tua analisi gratuita →` (non "consulenza": è il prodotto a pagamento da 197 €)
- Il bottone porta al **questionario del coaching** già esistente: controlla quale sia l'indirizzo giusto (`/coaching/candidati` oppure `/coaching`, dove oggi punta `CoachingToggle`) e chiedi a Dave in caso di dubbio. Il questionario non va modificato.

**Telefono (ordine dall'alto):** testata → video → titolo e "Prossima" → riquadro Club → riquadro coaching → elenco delle lezioni. L'elenco può essere a fisarmonica. Niente scroll orizzontale.

**In fondo alla pagina:** l'avvertenza sui risultati, in italiano. Esempio: *"I risultati mostrati non sono tipici e non sono una garanzia: dipendono dal punto di partenza, dall'impegno e dalla costanza di ciascuno. I contenuti hanno scopo informativo e non sostituiscono il parere del medico."*

## Regole del brand e di progetto

- Il metodo si scrive **Breve-Intenso-Mirato**, per esteso (mai "BIM").
- Durata degli allenamenti: **"meno di mezz'ora"**, mai "21 minuti".
- Il pubblico è **ampio**: uomini e donne, giovani e over 40. Niente testi tarati solo sugli uomini 35-50.
- Colori e font come `/links`: sfondo scuro, ciano del brand, DM Serif Display e DM Sans.
- **Finché i video sono segnaposto la pagina va in `noindex`** e non va collegata da menu o footer. Si toglie il `noindex` quando ci sono almeno le prime lezioni.
- Non toccare `/links` (a parte lo spostamento degli stili condivisi, a parità di risultato), né il questionario coaching, né niente in `dgclub/` o nella `/7-giorni`.
- Commit e deploy secondo `dg-sito/CLAUDE.md`. Prima di pubblicare, mostra a Dave l'anteprima su **desktop e telefono**.

## Cosa consegnare

1. Lo schema a Dave, e il suo ok.
2. La pagina `/riparti` e le pagine delle lezioni, con segnaposto video, verificate in anteprima su desktop e telefono (screenshot).
3. `/links` verificata identica a prima.
4. Una nota breve per Dave: dove si cambiano titoli e descrizioni, e dove si incolla l'ID YouTube di ogni lezione.
