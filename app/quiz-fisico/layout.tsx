import { metaPagina } from "@/lib/metadata";

// La pagina è "use client" e non può dichiarare i metadati: stanno qui.
export const metadata = metaPagina({
  percorso: "/quiz-fisico",
  titolo: "Quiz gratuito: scopri il tuo profilo fisico in 2 minuti",
  descrizione: "6 domande per capire dove sei adesso e cosa ti blocca. Alla fine trovi il tuo profilo e 3 mosse da applicare subito.",
});

export default function QuizLayout({ children }: { children: React.ReactNode }) {
  return children;
}
