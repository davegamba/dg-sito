// Notifiche email a Dave via Resend.
//
// Il mittente primario è sul nostro dominio, che deve essere VERIFICATO in
// Resend (record DNS SPF/DKIM). Se la verifica manca, Resend rifiuta ogni
// invio: è successo dal 4 agosto 2026, quando il mittente è passato da
// onboarding@resend.dev a info@davegamba.com senza che il dominio fosse
// verificato. Risultato: nessuna notifica per quasi un mese, in silenzio.
//
// Da qui il fallback: se il primario fallisce si riprova con il mittente di
// test di Resend, che funziona sempre ma SOLO verso l'indirizzo del titolare
// dell'account. Va bene per le notifiche a Dave, NON per le mail ai clienti
// (quelle richiedono per forza il dominio verificato).

const FROM_PRIMARIO = "DaveGamba.com <info@davegamba.com>";
const FROM_FALLBACK = "DaveGamba.com <onboarding@resend.dev>";

export const DAVE_EMAIL = "davept.info@gmail.com";

export type EsitoNotifica = { inviata: boolean; errore?: string };

type Corpo = { html: string; text?: never } | { text: string; html?: never };

type Opzioni = {
  /** Stessa chiave entro 24 ore = Resend manda la mail una volta sola. */
  idempotencyKey?: string;
};

async function invia(apiKey: string, from: string, subject: string, corpo: Corpo, chiave?: string) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(8000),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      ...(chiave ? { "Idempotency-Key": chiave } : {}),
    },
    body: JSON.stringify({ from, to: [DAVE_EMAIL], subject, ...corpo }),
  });
  if (res.ok) return null;
  return `${res.status} ${await res.text()}`;
}

export async function notificaDave(
  subject: string,
  corpo: Corpo,
  { idempotencyKey }: Opzioni = {}
): Promise<EsitoNotifica> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[notify] RESEND_API_KEY mancante: notifica non inviata —", subject);
    return { inviata: false, errore: "RESEND_API_KEY mancante" };
  }

  // Una chiave per mittente: con la stessa chiave e un corpo diverso Resend
  // rifiuta il secondo tentativo.
  const tenta = async (from: string, sigla: string) => {
    try {
      return await invia(apiKey, from, subject, corpo, idempotencyKey && `${idempotencyKey}-${sigla}`);
    } catch (e) {
      return `rete: ${String(e)}`;
    }
  };

  const errPrimario = await tenta(FROM_PRIMARIO, "a");
  if (!errPrimario) return { inviata: true };

  // Tipicamente dominio non verificato (403). Non perdiamo la notifica.
  console.error(`[notify] mittente primario rifiutato (${errPrimario}), riprovo con il fallback`);
  const errFallback = await tenta(FROM_FALLBACK, "b");
  if (!errFallback) return { inviata: true };

  console.error(`[notify] anche il fallback ha fallito (${errFallback}) — notifica persa:`, subject);
  return { inviata: false, errore: errFallback };
}
