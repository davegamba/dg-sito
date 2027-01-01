# Calendario blog italiano (articoli scritti in anticipo)

Deciso da Dave il 22/12/2026. Una riga = un articolo. Dati di ogni voce (ricerche, domande Google,
copertina, note) in `docs/coda-alimenti.md` al numero indicato.

**Chi fa cosa**
- **Mac di Dave**, routine locale `scrivi-articoli-piano` (ogni ora 8-23): scrive il primo articolo
  `da scrivere` dall'alto come **bozza nascosta** (`published: false`) seguendo `docs/scrivi-bozza.md`,
  e qui lo segna `bozza pronta`. Riga `subito`: dopo i controlli la pubblica direttamente.
- **Cloud**, routine "Blog IT: alimento martedì e venerdì" (skill `.claude/skills/articolo-alimento/`):
  il martedì e il venerdì alle 9 pubblica la bozza della data (o la più vecchia `bozza pronta` con data
  passata), aggiunge la riga nella pagina hub se la colonna Hub dice sì, segna `pubblicato <data>`.

Stati: `da scrivere` · `in scrittura <AAAA-MM-GG HH:MM>` · `bozza pronta` · `pubblicato AAAA-MM-GG` · `saltato: motivo`

| Data | N. coda | Articolo | Slug | Hub | Stato |
|---|---|---|---|---|---|
| subito | 17 | Dieta dopo le feste | `dieta-dopo-le-feste` | no | pubblicato 2026-12-22 |
| 2026-12-22 | 3 | Skyr | `skyr-cos-e` | sì | pubblicato 2026-12-22 (scritto dal cloud, vecchio metodo) |
| 2026-12-25 | 4 | Patate | `patate-fanno-ingrassare` | sì | pubblicato 2026-12-25 |
| 2026-12-29 | 18 | Camminare per dimagrire | `camminare-per-dimagrire` | no | pubblicato 2026-12-29 |
| 2027-01-01 | 5 | Frutta | `frutta-fa-ingrassare` | sì | pubblicato 2027-01-01 |
| 2027-01-05 | 19 | Vino | `vino-fa-ingrassare` | sì | bozza pronta |
| 2027-01-08 | 6 | Riso | `riso-fa-ingrassare` | sì | bozza pronta |
| 2027-01-12 | 20 | Magnesio | `magnesio-a-cosa-serve` | no | bozza pronta |
| 2027-01-15 | 7 | Banana | `banana-fa-ingrassare` | sì | bozza pronta |
| 2027-01-19 | 21 | Birra | `birra-fa-ingrassare` | sì | bozza pronta |
| 2027-01-22 | 8 | Avena | `avena-fa-ingrassare` | sì | bozza pronta |
| 2027-01-26 | 22 | Proteine in polvere | `proteine-in-polvere-fanno-male` | no | bozza pronta |
| 2027-01-29 | 9 | Cioccolato fondente | `cioccolato-fondente-fa-ingrassare` | sì | bozza pronta |
| 2027-02-02 | 23 | Caffè | `caffe-fa-male` | sì | bozza pronta |
| 2027-02-05 | 10 | Olio extravergine | `olio-extravergine-fa-ingrassare` | sì | bozza pronta |
| 2027-02-09 | 24 | Dolcificanti | `dolcificanti-fanno-male` | sì | bozza pronta |
| 2027-02-12 | 11 | Pizza | `pizza-a-dieta` | sì | bozza pronta |
| 2027-02-16 | 25 | Prosciutto crudo | `prosciutto-crudo-fa-ingrassare` | sì | bozza pronta |
| 2027-02-19 | 12 | Legumi | `legumi-fanno-ingrassare` | sì | bozza pronta |
| 2027-02-23 | 26 | Zucchero | `zucchero-fa-male` | sì | bozza pronta |
| 2027-02-26 | 13 | Mandorle e frutta secca | `mandorle-frutta-secca-quante-al-giorno` | sì | bozza pronta |
| 2027-03-02 | 27 | Bresaola | `bresaola-fa-ingrassare` | sì | bozza pronta |
| 2027-03-05 | 15 | Miele | `miele-fa-ingrassare` | sì | bozza pronta |
| 2027-03-09 | 28 | Gelato | `gelato-fa-ingrassare` | sì | bozza pronta |
| 2027-03-12 | 16 | Mozzarella | `mozzarella-fa-ingrassare` | sì | bozza pronta |
| 2027-03-16 | 14 | Avocado | `avocado-fa-ingrassare` | sì | bozza pronta |
