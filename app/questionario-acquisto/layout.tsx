import { metaPagina } from "@/lib/metadata";

// La pagina è "use client" e non può dichiarare i metadati: stanno qui.
export const metadata = metaPagina({
  percorso: "/questionario-acquisto",
  titolo: "Questionario coaching | Dave Gamba",
  descrizione: "Il questionario per chi ha acquistato il coaching con Dave Gamba.",
  nascosta: true,
});

export default function QuestionarioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
