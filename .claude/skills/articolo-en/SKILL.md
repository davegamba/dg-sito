---
name: articolo-en
description: Fa uscire il prossimo articolo inglese del test di davegamba.com (/en/), già scritto come bozza nascosta, seguendo docs/coda-en.md. Usa quando parte la routine del mercoledì e del sabato, o quando Dave dice "/articolo-en" o "pubblica il prossimo articolo inglese".
---

# Uscita di un articolo inglese

Gli articoli sono già scritti in `content/en/` con `published: false`. Qui non si scrive da zero:
si controlla e si pubblica **un** articolo per volta. Gira in automatico (routine cloud, mercoledì e
sabato) e Dave non approva prima: nel dubbio non pubblicare, e scrivilo nella mail.
Nel cloud c'è solo questo repository: tutto quello che serve è qui.

## 1. Quale articolo
1. `git pull --rebase`.
2. In `docs/coda-en.md` prendi la voce `bozza pronta` con la `Data uscita` più vecchia **uguale o precedente a oggi**.
   - Nessuna voce valida → fermati. **Niente mail**, basta un messaggio finale "Oggi nessuna uscita".
   - Mai prima della data. Mai due nella stessa esecuzione. Mai un articolo che non è nella coda.
     `fermo` = Dave l'ha bloccato: non toccarlo.
3. L'italiano gemello deve essere già online (`content/blog/<slug>.mdx`: `published: true` e data non futura).
   Se non lo è, non pubblicare: mail con il motivo.

## 2. Ultima lettura
1. Se l'italiano è stato corretto dopo il 23/12/2026 (`git log` sul file), riporta la correzione.
2. Domande di Google USA nella voce:
   - **Ci sono** → confrontale con titolo, H2 e FAQ. Cambia una frase quando la gente la cerca in un altro modo,
     aggiungi alle FAQ al massimo 3 domande utili che mancano, togli quelle doppie. L'articolo non si riscrive.
     Scarta domande fuori tema, clickbait e mediche personali.
   - **Mancano** → esci lo stesso con i titoli attuali e scrivilo nella mail. Mai aggirare la verifica anti-robot di Google.
3. Una risposta nuova usa solo fatti già presenti nell'articolo o uno studio verificato: titolo vero su Crossref
   (`https://api.crossref.org/works/<DOI>`), numeri letti nel riassunto su PubMed, limiti dichiarati nel testo.
   Zero fonti o numeri inventati.
4. Regole del testo:
   - inglese americano, frasi corte, prima persona; valori in once e tazze accanto ai grammi;
   - il metodo è "Brief-Intense-Targeted", per esteso, mai l'acronimo; mai "21 minutes" ("less than 30 minutes a day");
   - mai il trattino lungo nei titoli; `title` con la ricerca principale all'inizio; `excerpt` massimo 155 caratteri;
   - FAQ: risposta in un solo paragrafo, almeno 5 domande, diverse dagli H2;
   - temi medici: nessuna prescrizione al singolo lettore, rimando al medico;
   - nessuna CTA, nessun link a pagine italiane, spagnole o portoghesi, nessuna promessa di un programma in inglese;
   - firma "**Level up, Dave.**"
5. Non cambiare mai lo slug (il nome del file).

## 3. Pubblicazione
1. Nel `.mdx`: `published: true` e `date:` di oggi. Indice `/en`, sitemap, hreflang, link di cambio lingua,
   riassunto privacy e apertura di `/en` si aggiornano da soli. Gli abbinamenti con l'italiano sono già in
   `lib/gruppi.ts`. **Non toccare** codice, layout, `lib/translations.ts` o `next.config.ts`.
2. `npm ci` se manca `node_modules`, poi `npx next build` e `node scripts/check-en.mjs <slug-inglese>`.
   Build fallita o un ERRORE → correggi l'articolo; se dopo 2 tentativi non passa, niente push e mail con il motivo.
   Lo script stampa il titolo vero di ogni studio: confrontalo con la citazione nel testo.
3. In `docs/coda-en.md` lo stato diventa `fatto <data di oggi> · https://www.davegamba.com/en/<slug>`. Poi:

```bash
git add content/en/<slug>.mdx docs/coda-en.md
git commit -m "Articolo inglese: <slug>"
git pull --rebase && git push
```

Vercel pubblica da solo: non aspettare il deploy. Mai `git add -A`: nella stessa cartella lavorano altre sessioni.

## 4. Mail a Dave
Quando c'era un articolo da far uscire, anche se è andata male: connettore Gmail, a **davept.info@gmail.com**,
oggetto `Blog EN: <esito> - <slug o motivo>`, in italiano, massimo 10 righe:
- esito, indirizzo dell'articolo, cosa è cambiato rispetto alla bozza, dubbi;
- "Ricordati: richiesta di indicizzazione in Search Console per <URL>";
- quante uscite restano. Se era l'ultima, scrivi che la routine inglese si può spegnere e che i dati si
  guardano a metà marzo e si decide a metà maggio 2027.

Se il connettore Gmail non c'è, scrivi lo stesso riepilogo come ultimo messaggio.

## Note
- I link verso bozze ancora nascoste diventano testo semplice, e tornano link quando la bozza esce.
- Niente box lista d'attesa in inglese: non è previsto un programma (`waitlist` manca in `lib/locales.ts`).
