// Apre la finestra personale dell'offerta di benvenuto (annuale 149 €) a chi
// entra nel funnel dal quiz. Senza questa riga le mail promettono i 149 €, ma il
// checkout del Club risponde "Non trovo un'offerta di benvenuto per questa email".
//
// Il calcolo è lo stesso di dgclub/netlify/functions/lib/offerta-benvenuto.js,
// che resta la fonte: se cambiano i giorni o i mesi là, vanno cambiati anche qui.

import { inserisci, supabase } from "@/lib/supabase-rest";

/** La scadenza è alle 23:59:59 italiane del giorno della mail G10. */
const GIORNI_FINESTRA = 10;
/** Chi rientra nel funnel dopo più di 6 mesi riceve una finestra nuova. */
const RIENTRO_MS = 183 * 86_400_000;

function offsetRomaMin(data: Date): number {
  const nome = new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Rome", timeZoneName: "longOffset" })
    .formatToParts(data)
    .find((p) => p.type === "timeZoneName")?.value;
  const m = /GMT([+-])(\d{2}):(\d{2})/.exec(nome ?? "");
  if (!m) return 60;
  return (m[1] === "-" ? -1 : 1) * (Number(m[2]) * 60 + Number(m[3]));
}

export function calcolaScadenza(ingresso: Date): Date {
  const [anno, mese, giorno] = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Rome",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(ingresso)
    .split("-")
    .map(Number);
  const comeUtc = new Date(Date.UTC(anno, mese - 1, giorno + GIORNI_FINESTRA, 23, 59, 59));
  return new Date(comeUtc.getTime() - offsetRomaMin(comeUtc) * 60_000);
}

/** Lancia un errore se il salvataggio non riesce: chi chiama avvisa Dave. */
export async function apriOffertaBenvenuto(email: string, ora = new Date()): Promise<void> {
  const mail = email.trim().toLowerCase();
  const finestra = {
    ingresso: ora.toISOString(),
    scadenza: calcolaScadenza(ora).toISOString(),
    aggiornato_il: ora.toISOString(),
  };
  // Una finestra già aperta non si allunga: il doppione viene ignorato.
  await inserisci("offerta_benvenuto", { email: mail, ...finestra }, "email");
  const limite = new Date(ora.getTime() - RIENTRO_MS).toISOString();
  await supabase(
    `/rest/v1/offerta_benvenuto?email=eq.${encodeURIComponent(mail)}&ingresso=lt.${encodeURIComponent(limite)}`,
    { method: "PATCH", prefer: "return=minimal", body: JSON.stringify(finestra) }
  );
}
