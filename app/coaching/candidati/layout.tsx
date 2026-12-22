import { metaPagina } from "@/lib/metadata";

// La pagina è "use client" e non può dichiarare i metadati: stanno qui.
export const metadata = metaPagina({
  percorso: "/coaching/candidati",
  titolo: "Candidati al coaching 1:1 con Dave Gamba",
  descrizione: "Rispondi a poche domande e raccontami dove vuoi arrivare. Leggo io ogni candidatura e ti ricontatto entro 24-48 ore. Gratis e senza impegno.",
});

export default function CandidatiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
