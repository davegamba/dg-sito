import { ArticleCta } from "./ArticleCta";
import { schedaStart } from "@/lib/scheda-start";

// Riquadro compatto per la POSIZIONE CENTRALE dell'articolo.
// Il nome resta "QuizCtaMid" perché è scritto negli articoli: dal 28/12/2026 propone la Scheda Start
// al posto del quiz fisico, nascosto per ora (vedi lib/scheda-start.ts).
// Per aggiornare il messaggio ovunque, modifica solo questo file.
export function QuizCtaMid() {
  return (
    <ArticleCta
      kicker="Scheda Start · Gratis"
      title="Comincia ad allenarti con me: ricevi la Scheda Start"
      href={schedaStart("blog-mezzo")}
      cta="Ricevi la Scheda"
      compact
    />
  );
}
