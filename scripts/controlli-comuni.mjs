// Controlli uguali per tutti gli articoli (IT, ES, PT), usati dai tre script check-*.mjs.

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

/** Problemi che impediscono la pubblicazione. [] = tutto bene.
 *  @param {{ root: string, mdx: string, percorso: string }} dati percorso = "/blog/slug" */
export function controlliComuni({ root, mdx, percorso }) {
  const errori = [];

  // L'intestazione si legge con lo stesso programma del sito: se lì non si apre,
  // il sito salta l'articolo.
  try {
    const { data } = matter(mdx, {});
    if (!data.title) errori.push("frontmatter: manca title");
    if (!data.date || Number.isNaN(new Date(String(data.date)).getTime())) errori.push("frontmatter: date mancante o non valida");
  } catch (e) {
    errori.push(`frontmatter rotto (virgolette o due punti senza virgolette?): ${String(e.message).split("\n")[0]}`);
  }

  // Un redirect su questo indirizzo vince sulla pagina: l'articolo sarebbe
  // pubblicato ma irraggiungibile (è successo a /blog/creatina-donne).
  const config = fs.readFileSync(path.join(root, "next.config.ts"), "utf8");
  if (config.includes(`source: "${percorso}"`)) {
    errori.push(`next.config.ts ha un redirect che parte da ${percorso}: va tolto, altrimenti l'articolo non si apre`);
  }
  return errori;
}
