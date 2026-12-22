import type { Metadata } from "next";
import { metaPagina } from "@/lib/metadata";
import LezioneView from "./LezioneView";
import { LEZIONI } from "@/lib/lezioni";

export const metadata: Metadata = {
  ...metaPagina({
    percorso: "/protocollo",
    titolo: "Protocollo Dimagrimento con Dave Gamba",
    descrizione: "Il metodo Breve-Intenso-Mirato con Dave Gamba, in 7 step gratuiti.",
  }),
  robots: { index: true, follow: true },
};

export default function CorsoStartPage() {
  return <LezioneView lezione={LEZIONI[0]} />;
}
