import { SchedaStartCta } from "./SchedaStartCta";

// Il nome resta "QuizCtaMid" perché è scritto negli articoli: dal 28/12/2026 mostra il riquadro
// della Scheda Start al posto del quiz fisico, nascosto per ora (vedi lib/scheda-start.ts).
export function QuizCtaMid() {
  return <SchedaStartCta da="blog-mezzo" />;
}
