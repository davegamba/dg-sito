import type { Metadata } from "next";
import { BASE_URL } from "@/lib/site";

const IMMAGINE = "https://pub-7d3698aed8524dc8aa7cc9808575f501.r2.dev/atletico-sbarra-spiaggia.jpg";

/** Metadati completi di una pagina fissa. Ogni pagina deve usarla (o scriversi il
 *  suo canonical): quello che non dichiara lo eredita dal layout, ed è così che
 *  per mesi /blog e /coaching si sono presentate a Google come copie della home. */
export function metaPagina({
  percorso,
  titolo,
  descrizione,
  nascosta = false,
}: {
  percorso: string;
  titolo: string;
  descrizione: string;
  /** true = fuori da Google (moduli per clienti, pagine di servizio) */
  nascosta?: boolean;
}): Metadata {
  return {
    title: titolo,
    description: descrizione,
    alternates: { canonical: percorso },
    ...(nascosta ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: titolo,
      description: descrizione,
      url: `${BASE_URL}${percorso}`,
      siteName: "Dave Gamba",
      locale: "it_IT",
      type: "website",
      images: [{ url: IMMAGINE, width: 1200, height: 630, alt: "Dave Gamba, personal trainer online" }],
    },
    twitter: { card: "summary_large_image", title: titolo, description: descrizione, images: [IMMAGINE] },
  };
}

/** Accorcia senza tagliare a metà una parola (Google mostra circa 155 caratteri). */
export function accorcia(testo: string, max = 155): string {
  const t = testo.trim();
  if (t.length <= max) return t;
  const taglio = t.slice(0, max - 1);
  return `${taglio.slice(0, taglio.lastIndexOf(" ")).replace(/[\s,;:.–—-]+$/, "")}…`;
}
