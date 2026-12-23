---
name: articolo-en
description: Fa uscire il prossimo articolo inglese del test di davegamba.com (/en/), già scritto come bozza nascosta, seguendo docs/coda-en.md. Usa quando Dave dice "/articolo-en", "pubblica il prossimo articolo inglese", o quando parte una routine dedicata.
---

# Uscita di un articolo inglese

Gli articoli sono già scritti in `content/en/` con `published: false`. Qui non si scrive da zero:
si controlla e si pubblica **un** articolo per volta.

## 1. Si può uscire?
1. `git pull --rebase`.
2. Leggi `docs/coda-en.md`. Se c'è ancora la riga "Calendario NON ancora approvato", **fermati** e dillo a Dave.
3. Prendi la prima voce `bozza pronta` con data uguale o precedente a oggi. Nessuna → fermati.
4. L'italiano gemello deve essere già online (`published: true` e data non futura in `content/blog/`).
   Se non lo è, fermati: senza, l'articolo inglese non avrebbe il collegamento tra le lingue.

## 2. Ultima lettura
1. Se l'italiano è stato corretto dopo il 23/12/2026 (`git log` sul file), riporta la correzione.
2. Se la voce ha le domande di Google USA (`hl=en&gl=us`), adatta titolo, H2 e FAQ dove serve.
   Se non le ha, esci con i titoli attuali e scrivilo nel riepilogo. Mai aggirare la verifica anti-robot di Google.
3. Regole del testo: inglese americano, "Brief-Intense-Targeted" per esteso, mai "21 minutes"
   ("less than 30 minutes a day"), mai il trattino lungo nei titoli, firma "Level up, Dave.",
   nessun link a pagine italiane, nessuna promessa di un programma in inglese.

## 3. Pubblicazione
1. Nel `.mdx`: `published: true` e `date:` di oggi. **Nient'altro**: indice `/en`, sitemap, hreflang,
   link di cambio lingua, riassunto privacy e apertura di `/en` si aggiornano da soli.
   Gli abbinamenti con l'italiano sono già in `lib/gruppi.ts`.
2. `npx next build`, poi `node scripts/check-en.mjs <slug-inglese>`. Un ERRORE → non si pubblica.
   Lo script stampa il titolo vero di ogni studio: confrontalo con la citazione nel testo.
3. Stato `fatto <data>` in `docs/coda-en.md`, poi:

```bash
git add content/en/<slug>.mdx docs/coda-en.md
git commit -m "Articolo inglese: <slug>"
git pull --rebase && git push
```

Vercel pubblica da solo. Mai `git add -A`: nella stessa cartella lavorano altre sessioni.

## 4. Riepilogo a Dave
Indirizzo dell'articolo, cosa è cambiato rispetto alla bozza, dubbi, e il promemoria:
"richiesta di indicizzazione in Search Console per <URL>".

## Note
- I link verso bozze ancora nascoste diventano testo semplice, e tornano link quando la bozza esce.
- Niente box lista d'attesa in inglese: non è previsto un programma (`waitlist` manca in `lib/locales.ts`).
