import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { NextConfig } from "next";

/** true quando almeno un articolo inglese è pubblicato (stessa regola di
 *  isPublished in lib/posts.ts). Fino ad allora /en resta chiusa. */
function ingleseOnline(): boolean {
  const dir = path.join(process.cwd(), "content/en");
  return fs.readdirSync(dir).filter((f) => f.endsWith(".mdx")).some((f) => {
    try {
      const { data } = matter(fs.readFileSync(path.join(dir, f), "utf8"), {});
      return data.published !== false && new Date(String(data.date)).setHours(0, 0, 0, 0) <= new Date().setHours(0, 0, 0, 0);
    } catch {
      return false;
    }
  });
}

const nextConfig: NextConfig = {
  // L'unica pagina che può leggere gli articoli anche dopo la build: uno slug
  // nuovo (articolo programmato) si genera alla prima visita.
  outputFileTracingIncludes: { "/blog/*": ["./content/blog/**/*"] },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // Solo le regole che non toccano script e immagini (GA, Pixel, YouTube,
          // R2): niente plugin, niente <base> altrui, niente sito dentro altri siti.
          { key: "Content-Security-Policy", value: "base-uri 'self'; object-src 'none'; frame-ancestors 'self'" },
        ],
      },
      // Pagine in spagnolo: il layout radice scrive <html lang="it"> lato
      // server (strada leggera del test, vedi components/HtmlLang.tsx).
      // Questa intestazione dichiara la lingua giusta già nella risposta HTTP,
      // per i motori che la leggono (Bing); Google guarda il testo visibile.
      {
        source: "/es/:path*",
        headers: [{ key: "Content-Language", value: "es" }],
      },
      // Pagine in portoghese (Brasile). "/pt" e "/pt/..." esatti: il redirect
      // /pt-virtuale → /coaching non deve ricevere questa intestazione.
      { source: "/pt", headers: [{ key: "Content-Language", value: "pt-BR" }] },
      { source: "/pt/:path*", headers: [{ key: "Content-Language", value: "pt-BR" }] },
      { source: "/en/:path*", headers: [{ key: "Content-Language", value: "en" }] },
    ];
  },
  async redirects() {
    return [
      // Sfida Estiva chiusa il 04/08/2026 — la landing non esiste più.
      // 302 e non 301: se un domani riapri l'offerta stagionale non vuoi che
      // Google si sia già mangiato l'URL come permanente.
      { source: "/sfida-estiva", destination: "/", permanent: false },
      { source: "/sfida-estiva/:path*", destination: "/", permanent: false },
      // Dal 22/12/2026 il sito non vende più niente da solo e non ha più un'area
      // riservata: Addominali è dentro il Club, il vecchio checkout e il vecchio
      // login portano là.
      { source: "/addominali", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/checkout/:path*", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/grazie", destination: "https://club.davegamba.com", permanent: true },
      { source: "/club/:path*", destination: "https://club.davegamba.com", permanent: true },
      { source: "/login", destination: "https://club.davegamba.com", permanent: true },
      { source: "/auth/:path*", destination: "https://club.davegamba.com", permanent: true },
      // /quiz → /quiz-fisico
      {
        source: "/quiz",
        destination: "/quiz-fisico",
        permanent: true,
      },
      // links.html → /links (URL pulito)
      {
        source: "/links.html",
        destination: "/links",
        permanent: true,
      },
      // Redirect da vecchi URL Podia → nuovi slug ottimizzati
      {
        source: "/blog/le-proteine-fanno-male-quante-come-quali",
        destination: "/blog/proteine-fanno-male-ai-reni",
        permanent: true,
      },
      // Redirect da slug rinominati nel tempo (trovati in Search Console come 404)
      // protocollo-integratori → quali-integratori-prendere: rinominato il 2026-08-19
      // per intercettare la query reale ("quali integratori prendere"), che il vecchio
      // titolo brandizzato non copriva.
      { source: "/blog/protocollo-integratori", destination: "/blog/quali-integratori-prendere", permanent: true },
      { source: "/blog/cortisolo-alto-grasso-addominale", destination: "/blog/cortisolo-alto", permanent: true },
      { source: "/blog/cortisolo-e-grasso-addominale", destination: "/blog/cortisolo-alto", permanent: true },
      { source: "/blog/creatina-guida-scientifica", destination: "/blog/creatina-a-cosa-serve", permanent: true },
      { source: "/blog/creatina-benefici-dosi", destination: "/blog/creatina-a-cosa-serve", permanent: true },
      { source: "/blog/osteoporosi-e-osteopenia", destination: "/blog/osteoporosi-sintomi", permanent: true },
      { source: "/blog/osteoporosi-sintomi-cure", destination: "/blog/osteoporosi-sintomi", permanent: true },
      { source: "/blog/come-dimagrire-estate-protocollo", destination: "/blog/come-dimagrire-velocemente", permanent: true },
      { source: "/blog/come-dimagrire", destination: "/blog/come-dimagrire-velocemente", permanent: true },
      { source: "/blog/perdere-peso-velocemente", destination: "/blog/come-dimagrire-velocemente", permanent: true },
      { source: "/blog/allenarsi-stomaco-vuoto", destination: "/blog/allenarsi-a-digiuno", permanent: true },
      { source: "/blog/cardio-o-pesi", destination: "/blog/cardio-o-pesi-per-dimagrire", permanent: true },
      { source: "/blog/testosterone-naturale-dopo-i-40", destination: "/blog/come-aumentare-testosterone", permanent: true },
      { source: "/blog/sonno-benefici-ormoni", destination: "/blog/come-dormire-meglio", permanent: true },
      { source: "/blog/alimentazione-post-allenamento", destination: "/blog/cosa-mangiare-dopo-allenamento", permanent: true },
      { source: "/blog/esercizi-respirazione-benefici", destination: "/blog/esercizi-respirazione", permanent: true },
      { source: "/blog/quante-uova-a-settimana", destination: "/blog/quante-uova-al-giorno", permanent: true },
      { source: "/blog/benefici-camminata-quanti-passi", destination: "/blog/quanti-passi-al-giorno", permanent: true },
      { source: "/blog/stretching-benefici-mobilita", destination: "/blog/stretching-benefici", permanent: true },
      // Redirect da vecchi URL flat Podia (senza prefisso /blog) → struttura attuale
      { source: "/stare-seduti-fa-male", destination: "/blog/stare-seduti-fa-male", permanent: true },
      // Backlink reale da grey-panthers.it (maggio 2025) verso l'indirizzo dei tempi di WordPress: era un 404
      // Vecchi indirizzi (WordPress 2012-2020, Podia) che danno 404 e hanno storia su Google o backlink. Analisi 08/10/2026:
      // Search Console 16 mesi + Internet Archive. I temi "da riscrivere" puntano al più vicino finché non esce l'articolo nuovo.
      { source: "/sfida-bruciagrassi", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/sfida-bruciagrassi/:path*", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/dg-fit", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/dg-fit/:path*", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/dg-fit-2/:path*", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/piani-dg-fit", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/ricette-dg-fit", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/dg-club", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/club-presto", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/bodymastery-1/:path*", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/programmi", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/protocollo-bruciagrassi", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/prova-sfida", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/dg-fit-scheda-luglio", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/100-pillole", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/programma-dimagrante-completo", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/trasformazione-3-settimane", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/summerfit", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/sfida-estiva-2025", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/fit-journey-inizia-lestate-16", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/sommario-schede", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/project/:path*", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/area-personale", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/non-membri", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/oops-this-content-is-members-only", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/oops-wrong-membership-level", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/membership-cancelled", destination: "https://club.davegamba.com/entra-nel-club", permanent: true },
      { source: "/testimonianze", destination: "/coaching", permanent: true },
      { source: "/testimonianze-opinioni", destination: "/coaching", permanent: true },
      { source: "/dieta-personalizzata", destination: "/coaching", permanent: true },
      { source: "/dieta-personalizzata-online", destination: "/coaching", permanent: true },
      { source: "/downloads/:path*", destination: "/coaching", permanent: true },
      { source: "/consulenza-personal-trainer-online", destination: "/coaching", permanent: true },
      { source: "/coaching-12-settimane", destination: "/coaching", permanent: true },
      { source: "/pt-virtuale", destination: "/coaching", permanent: true },
      { source: "/i-servizi", destination: "/coaching", permanent: true },
      { source: "/il-personal-trainer-puo-fare-diete", destination: "/coaching", permanent: true },
      { source: "/mission", destination: "/autore/dave-gamba", permanent: true },
      { source: "/about", destination: "/autore/dave-gamba", permanent: true },
      { source: "/about.html", destination: "/autore/dave-gamba", permanent: true },
      { source: "/davegamba", destination: "/autore/dave-gamba", permanent: true },
      { source: "/blogdavegamba", destination: "/autore/dave-gamba", permanent: true },
      { source: "/articolo-su-mi-tomorrow", destination: "/autore/dave-gamba", permanent: true },
      { source: "/la-mia-intervista-per-il-magazine-ethos-sullallenamento-al-trx", destination: "/autore/dave-gamba", permanent: true },
      { source: "/cosa-fa-e-a-cosa-serve-un-personal-trainer-il-mio-articolo-per-la-rivista-vivitenerife", destination: "/autore/dave-gamba", permanent: true },
      { source: "/disclaimer", destination: "/privacy", permanent: true },
      { source: "/legal", destination: "/privacy", permanent: true },
      { source: "/tos", destination: "/privacy", permanent: true },
      { source: "/tos.html", destination: "/privacy", permanent: true },
      { source: "/cookies", destination: "/privacy", permanent: true },
      { source: "/privacy.html", destination: "/privacy", permanent: true },
      { source: "/quiz-metabolico.html", destination: "/quiz-fisico", permanent: true },
      { source: "/english", destination: "/", permanent: true },
      { source: "/blog/dieta-rughe-antirughe", destination: "/blog/anti-aging", permanent: true },
      { source: "/blog/allenamento-giovinezza", destination: "/blog/anti-aging", permanent: true },
      { source: "/blog/creme-pelle-scientifiche", destination: "/blog/crema-solare-fa-male", permanent: true },
      { source: "/blog/cibi-fit-non-mangio", destination: "/blog/colazione-proteica-cosa-mangiare", permanent: true },
      { source: "/blog/benefici-uova", destination: "/blog/quante-uova-al-giorno", permanent: true },
      { source: "/blog/uova-fanno-male-colesterolo", destination: "/blog/quante-uova-al-giorno", permanent: true },
      { source: "/blog/vitamina-d-antidepressivo", destination: "/blog/vitamina-d", permanent: true },
      { source: "/vitamina-d", destination: "/blog/vitamina-d", permanent: true },
      { source: "/blog/calcola-fabbisogno-calorico", destination: "/blog/calcolo-fabbisogno-calorico", permanent: true },
      { source: "/corso-glutei-alti-sodi", destination: "/blog/esercizi-glutei", permanent: true },
      { source: "/blog/esercizi-glutei-come-averli-alti-e-sodi-senza-ingrossare-le-gambe", destination: "/blog/esercizi-glutei", permanent: true },
      { source: "/esercizi-glutei", destination: "/blog/esercizi-glutei", permanent: true },
      { source: "/esercizi-gambe-glutei-casa", destination: "/blog/esercizi-glutei", permanent: true },
      { source: "/scolpire-gambe-glutei-4-minuti", destination: "/blog/esercizi-glutei", permanent: true },
      { source: "/i-3-migliori-esercizi-attrezzi-per-gambe", destination: "/blog/esercizi-gambe", permanent: true },
      { source: "/3-esercizi-addominali-fanno-male", destination: "/blog/esercizi-addominali", permanent: true },
      { source: "/esercizi-addominali-allenamento", destination: "/blog/esercizi-addominali", permanent: true },
      { source: "/addome-pancia-piatta", destination: "/blog/esercizi-addominali", permanent: true },
      { source: "/trainingtrick-lesercizio-piu-breve-intenso-per-sfinire-gli-addominali", destination: "/blog/esercizi-addominali", permanent: true },
      { source: "/esercizi-pettorali-casa", destination: "/blog/esercizi-pettorali", permanent: true },
      { source: "/trucchi-pettorali", destination: "/blog/esercizi-pettorali", permanent: true },
      { source: "/dolore-spalla", destination: "/blog/esercizi-spalle", permanent: true },
      { source: "/allenamento-casa-massa", destination: "/blog/allenamento-a-casa", permanent: true },
      { source: "/allenamento-dimagrire-casa-2", destination: "/blog/allenamento-a-casa", permanent: true },
      { source: "/allenamento-dimagrire-casa-3", destination: "/blog/allenamento-a-casa", permanent: true },
      { source: "/programma-allenamento-casa", destination: "/blog/allenamento-a-casa", permanent: true },
      { source: "/top-25-esercizi-a-casa", destination: "/blog/allenamento-a-casa", permanent: true },
      { source: "/attrezzi-casa-fitness", destination: "/blog/allenamento-a-casa", permanent: true },
      { source: "/elastici-fitness-7-benefici-ed-esercizi", destination: "/blog/allenamento-a-casa", permanent: true },
      { source: "/trx-esercizi", destination: "/blog/allenamento-a-casa", permanent: true },
      { source: "/allenamento-alta-intensita", destination: "/blog/allenarsi-20-minuti", permanent: true },
      { source: "/perche-alta-intensita", destination: "/blog/allenarsi-20-minuti", permanent: true },
      { source: "/maldischiena", destination: "/blog/mal-di-schiena", permanent: true },
      { source: "/mal-di-schiena-parte-2", destination: "/blog/mal-di-schiena", permanent: true },
      { source: "/stretching", destination: "/blog/stretching-benefici", permanent: true },
      { source: "/digiuno-intermittente", destination: "/blog/digiuno-intermittente", permanent: true },
      { source: "/cosa-mangiare-prima-dopo-allenamento", destination: "/blog/cosa-mangiare-dopo-allenamento", permanent: true },
      { source: "/bcaa", destination: "/blog/quali-integratori-prendere", permanent: true },
      { source: "/integratori", destination: "/blog/quali-integratori-prendere", permanent: true },
      { source: "/proteine-fanno-male", destination: "/blog/proteine-fanno-male-ai-reni", permanent: true },
      { source: "/dieta-iperproteica", destination: "/blog/proteine-fanno-male-ai-reni", permanent: true },
      { source: "/domanda-quante-quali-proteine", destination: "/blog/proteine-fanno-male-ai-reni", permanent: true },
      { source: "/pancake", destination: "/blog/pancake-proteici", permanent: true },
      { source: "/pancake-proteico-low-fat", destination: "/blog/pancake-proteici", permanent: true },
      { source: "/porridge-paleo", destination: "/blog/pancake-proteici", permanent: true },
      { source: "/pancia-gonfia", destination: "/blog/gonfiore-addominale-estate", permanent: true },
      { source: "/problemi-digestione", destination: "/blog/fibre-solubili-insolubili", permanent: true },
      { source: "/per-dimagrire-velocemente", destination: "/blog/come-dimagrire-velocemente", permanent: true },
      { source: "/guida-dimagrimento-definitiva", destination: "/blog/come-dimagrire-velocemente", permanent: true },
      { source: "/3-modi-alternativi-ritrovare-peso-forma", destination: "/blog/come-dimagrire-velocemente", permanent: true },
      { source: "/i-diversi-tipi-metabolici-consigli-alimentari", destination: "/blog/metabolismo-lento", permanent: true },
      { source: "/effetti-caffe", destination: "/blog/cortisolo-alto", permanent: true },
      { source: "/blog/ciclo-fame-nervosa", destination: "/blog/perche-non-dimagrisco", permanent: true },
      { source: "/ciclo-fame-nervosa", destination: "/blog/perche-non-dimagrisco", permanent: true },
      { source: "/ho-sempre-fame", destination: "/blog/perche-non-dimagrisco", permanent: true },
      { source: "/sgarro", destination: "/blog/deficit-calorico", permanent: true },
      { source: "/sgarro-dieta-guida", destination: "/blog/deficit-calorico", permanent: true },
      { source: "/5-errori-sgarro", destination: "/blog/deficit-calorico", permanent: true },
      { source: "/3-trucchi-abbuffate-natale", destination: "/blog/deficit-calorico", permanent: true },
      { source: "/blog/riposo-serie", destination: "/blog/recupero-tra-le-serie", permanent: true },
      { source: "/blog/a-che-ora-allenarsi", destination: "/blog/quante-volte-allenarsi-a-settimana", permanent: true },
      { source: "/blog/allenamento-antidepressivo", destination: "/blog/allenamento-ansia-depressione", permanent: true },
      { source: "/blog/benefici-allenamento-cervello-neuroscienza", destination: "/blog/allenamento-ansia-depressione", permanent: true },
      { source: "/come-aumentare-trazioni-alla-sbarra", destination: "/blog/trazioni-alla-sbarra", permanent: true },
      { source: "/come-aumentare-trazioni-sbarra", destination: "/blog/trazioni-alla-sbarra", permanent: true },
      { source: "/faq-doms", destination: "/blog/stretching-benefici", permanent: true },
      { source: "/cellulite", destination: "/blog/esercizi-glutei", permanent: true },
      { source: "/tag/:path*", destination: "/blog", permanent: true },
      { source: "/category/:path*", destination: "/blog", permanent: true },
      { source: "/categories.html", destination: "/blog", permanent: true },
      { source: "/blog/categories/:path*", destination: "/blog", permanent: true },
      { source: "/blog/posts/:path*", destination: "/blog", permanent: true },
      { source: "/:year(20[0-9]{2})/:path*", destination: "/blog", permanent: true },
      { source: "/articles/:path*", destination: "/blog", permanent: true },
      { source: "/blog/cioccolato", destination: "/blog", permanent: true },
      { source: "/blog/cioccolato-diabete", destination: "/blog", permanent: true },
      { source: "/cioccolato", destination: "/blog", permanent: true },
      { source: "/esercizi-spalle-allenamento", destination: "/blog/esercizi-spalle", permanent: true },
      // Altri backlink reali verso indirizzi del vecchio sito, trovati nell'export Link di Search Console (07/10/2026)
      { source: "/allenamento-aerobico-dimagrire", destination: "/blog/cardio-o-pesi-per-dimagrire", permanent: true }, // dcomedieta.com
      { source: "/ripetute-scatti-benefici", destination: "/blog/allenarsi-20-minuti", permanent: true }, // progettofelice.wordpress.com
      { source: "/tag/lattosio", destination: "/blog/latte-fa-male", permanent: true }, // thetalentbay.com
      { source: "/glutine", destination: "/blog", permanent: true }, // thetalentbay.com — nessun articolo equivalente
      { source: "/malattie-autoimmuni", destination: "/blog", permanent: true }, // thetalentbay.com — nessun articolo equivalente
      { source: "/solo-membri", destination: "https://club.davegamba.com/entra-nel-club", permanent: true }, // dcomedieta.com, area membri del vecchio sito
      { source: "/latte-fa-male", destination: "/blog/latte-fa-male", permanent: true },
      { source: "/allenamento-a-casa", destination: "/blog/allenamento-a-casa", permanent: true },
      { source: "/cardio-per-dimagrire", destination: "/blog/cardio-o-pesi-per-dimagrire", permanent: true },
      // Altri slug Podia con varianti diverse, trovati nel drilldown Search Console del 2026-07-04
      { source: "/blog/osteoporosi-osteopenia-cose-cure-rimedi", destination: "/blog/osteoporosi-sintomi", permanent: true },
      { source: "/blog/creatina-cosa-e-benefici-effetti-collaterali", destination: "/blog/creatina-a-cosa-serve", permanent: true },
      { source: "/blog/dimagrimento-deficit-calorico", destination: "/blog/deficit-calorico", permanent: true },
      { source: "/blog/digiuno-contro-deficit-calorico", destination: "/blog/deficit-calorico", permanent: true },
      // Pagine Podia sostituite da equivalenti nel nuovo sito
      { source: "/coaching-personal-trainer-online", destination: "/coaching", permanent: true },
      { source: "/cookie-policy", destination: "/privacy", permanent: true },
      { source: "/Instagram", destination: "https://www.instagram.com/davegamba_fit/", permanent: true },
      // === RECUPERO URL PODIA MORTI (2026-08-25) ===
      // Diagnosi via Search Console API: 41 vecchi URL Podia rispondevano 404
      // pur ricevendo ancora 3.429 impressioni nel periodo 1 apr - 22 ago.
      // Ogni 404 disperde i link esterni accumulati negli anni e peggiora i
      // segnali di qualità del dominio. Destinazione = articolo attuale più
      // vicino per intento di ricerca; dove non esiste un equivalente si manda
      // all'indice del blog (redirect di categoria, non soft-404 sulla home).
      { source: "/blog/latte-sonno", destination: "/blog/come-dormire-meglio", permanent: true },
      { source: "/blog/pistole-massaggianti-recupero-muscolare", destination: "/blog/stretching-benefici", permanent: true },
      { source: "/blog/miochine-tumore-allenamento", destination: "/blog/quante-volte-allenarsi-a-settimana", permanent: true },
      { source: "/blog/dimagrimento-hit-pesi", destination: "/blog/cardio-o-pesi-per-dimagrire", permanent: true },
      { source: "/blog/benefici-sole-mattino", destination: "/blog/crema-solare-fa-male", permanent: true },
      { source: "/blog/fegato-grasso-arancia", destination: "/blog/dieta-detox", permanent: true },
      { source: "/blog/magnesio-post-allenamento", destination: "/blog/quali-integratori-prendere", permanent: true },
      { source: "/blog/creatina-alzheimer", destination: "/blog/creatina-a-cosa-serve", permanent: true },
      { source: "/blog/bruciare-calorie-camminando", destination: "/blog/quanti-passi-al-giorno", permanent: true },
      { source: "/blog/variare-esercizi-allenamento-massa", destination: "/blog/quante-volte-allenarsi-a-settimana", permanent: true },
      { source: "/blog/benefici-nicotinammide-nad-nr-nmn", destination: "/blog/quali-integratori-prendere", permanent: true },
      { source: "/blog/camminata-dimagrire-perdere-grasso", destination: "/blog/quanti-passi-al-giorno", permanent: true },
      { source: "/blog/maggiore-di-zero", destination: "/blog/stato-di-flow", permanent: true },
      { source: "/blog/allenamento-breveintenso-un-minuto", destination: "/blog/allenarsi-20-minuti", permanent: true },
      { source: "/blog/power-nap-riposo-pomeridiano", destination: "/blog/come-dormire-meglio", permanent: true },
      { source: "/blog/sistema-immunitario-emozioni", destination: "/blog/cortisolo-alto", permanent: true },
      { source: "/blog/allenamento-corpo-giovane", destination: "/blog/sarcopenia-perdita-massa-muscolare", permanent: true },
      { source: "/blog/2-min-camminata", destination: "/blog/quanti-passi-al-giorno", permanent: true },
      { source: "/blog/ansia-staticita", destination: "/blog/stare-seduti-fa-male", permanent: true },
      { source: "/blog/dimagrimento-sonno", destination: "/blog/come-dormire-meglio", permanent: true },
      { source: "/blog/rallentare-invecchiamento-dna", destination: "/blog/quante-volte-allenarsi-a-settimana", permanent: true },
      { source: "/blog/dimagrimento-proteine", destination: "/blog/deficit-calorico", permanent: true },
      { source: "/blog/allenamento-forza-per-corsa", destination: "/blog/quante-volte-allenarsi-a-settimana", permanent: true },
      { source: "/blog/magnetismo-miglioramento", destination: "/blog/stato-di-flow", permanent: true },
      { source: "/blog/flessibilita-longevita", destination: "/blog/stretching-benefici", permanent: true },
      { source: "/blog/la-mente-tiene-il-punteggio", destination: "/blog/stato-di-flow", permanent: true },
      { source: "/blog/dormire-meglio-insonnia-allenamento", destination: "/blog/come-dormire-meglio", permanent: true },
      { source: "/blog/gonfiore-stanchezza-estate-caldo-soluzioni", destination: "/blog/gonfiore-addominale-estate", permanent: true },
      { source: "/blog/mindfulness-dimagrimento", destination: "/blog/stato-di-flow", permanent: true },
      { source: "/blog/segreto-longevita-forza", destination: "/blog/sarcopenia-perdita-massa-muscolare", permanent: true },
      { source: "/blog/stile-di-dieta-dimagrimento", destination: "/blog/deficit-calorico", permanent: true },
      // Senza equivalente nel nuovo blog → indice blog
      { source: "/blog/dolore-articolazioni-cannabis", destination: "/blog/dolori-articolari", permanent: true },
      { source: "/blog/attacchi-fame-ciclo-preciclo", destination: "/blog", permanent: true },
      { source: "/blog/danni-benefici-cipolla", destination: "/blog", permanent: true },
      { source: "/blog/esercizi-kegel-benefici", destination: "/blog", permanent: true },
      { source: "/blog/allenamento-in-gravidanza", destination: "/blog", permanent: true },
      { source: "/blog/cibo-intelligenza-mirtilli", destination: "/blog", permanent: true },
      { source: "/blog/maldischiena-gambe", destination: "/blog/mal-di-schiena", permanent: true },
      { source: "/blog/olio-oliva-salute-longevita", destination: "/blog", permanent: true },
      { source: "/blog/calze-maniche-compressione-recupero", destination: "/blog", permanent: true },
      // Endpoint di sistema Podia ancora indicizzati
      { source: "/posts/:id*", destination: "/blog", permanent: true },
      { source: "/registration/new", destination: "/", permanent: true },
      // Vecchi indirizzi inglesi di Podia → homepage, finché la sezione /en non
      // ha articoli. Dal primo articolo pubblicato il redirect sparisce da solo e
      // un indirizzo sbagliato dà 404, come in /es. Temporaneo: uno permanente
      // resterebbe nella memoria dei browser anche dopo l'apertura.
      ...(ingleseOnline() ? [] : [{ source: "/en/:path*", destination: "/", permanent: false }]),
    ];
  },
  images: {
    remotePatterns: [
      // Cloudflare R2 — solo il NOSTRO bucket. Con "**.r2.dev" l'ottimizzatore
      // immagini di Next accettava qualsiasi bucket R2 pubblico del mondo,
      // diventando un proxy aperto a nostre spese di banda.
      { protocol: "https", hostname: "pub-7d3698aed8524dc8aa7cc9808575f501.r2.dev" },
    ],
  },
};

export default nextConfig;
