import { metaPagina } from "@/lib/metadata";

// La pagina è "use client" e non può dichiarare i metadati: stanno qui.
// /coaching/candidati ha il suo layout: senza, erediterebbe questo canonical.
export const metadata = metaPagina({
  percorso: "/coaching",
  titolo: "Coaching online 1:1 con Dave Gamba: il piano su misura per te",
  descrizione: "Allenamento Breve-Intenso-Mirato e alimentazione su misura, check ogni settimana e WhatsApp diretto. Meno di mezz'ora, 3 volte a settimana.",
});

export default function CoachingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
