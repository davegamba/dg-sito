import { ArticleCta } from "./ArticleCta";
import { schedaStart } from "@/lib/scheda-start";

// Riquadro da fondo articolo.
// Il nome resta "QuizCta" perché è scritto negli articoli: dal 28/12/2026 propone la Scheda Start
// al posto del quiz fisico, nascosto per ora (vedi lib/scheda-start.ts).
// Per aggiornare il messaggio ovunque, modifica solo questo file.
export function QuizCta() {
  return (
    <ArticleCta
      kicker="Scheda Start · Gratis"
      title="Allenati con me, gratis"
      description="Allenamenti brevi e intensi, per casa e per palestra. Cominci subito con il mio metodo Breve-Intenso-Mirato."
      href={schedaStart("blog-fondo")}
      cta="Ricevi la Scheda"
    />
  );
}
