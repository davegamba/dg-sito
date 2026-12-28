// Dal 28/12/2026 il quiz fisico è nascosto (richiesta di Dave, "per adesso"): tutti gli inviti
// del sito portano alla Scheda Start. La pagina /quiz-fisico resta online, senza link.
// Per rimettere il quiz: annullare il commit "Quiz fisico nascosto: al suo posto la Scheda Start".
// `da` dice da quale punto del sito arriva l'iscritto (colonna src di club_origini):
// solo lettere, numeri, punto e trattino, e mai "ads" all'inizio (vale per gli annunci).
export const schedaStart = (da: string) => `https://club.davegamba.com/scheda-start?src=${da}`;
