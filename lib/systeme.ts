// Crea (o ritrova) un contatto su Systeme.io e gli assegna i tag.
//
// Cose imparate a caro prezzo, non "semplificare":
// 1. Il nome va dentro `fields` con slug `first_name`. Un `firstName` al primo
//    livello viene ignorato in silenzio, senza errore.
// 2. `nurture-attivo` accende il Funnel SOS, che vende il Club a €19: si dà solo
//    ai contatti NUOVI del quiz, mai a chi si candida al coaching o è già in lista.
// 3. Se il contatto ha già un nome non si tocca: chiunque può scrivere l'email di
//    un altro in un modulo pubblico, e quel nome finisce nelle newsletter.
// 4. Ogni risposta va controllata: un tag rifiutato non è un'eccezione, e un
//    contatto senza tag non riceve le mail senza che nessuno se ne accorga.

const API = "https://api.systeme.io/api";

export const TAG_COACHING_ACQUIRENTE = 2064450;
export const TAG_PROFILO_FISICO = 2064441;
export const TAG_NURTURE_ATTIVO = 2064505;

type Contatto = {
  id: number;
  fields?: { slug: string; value?: string | null }[];
  tags?: { id: number }[];
};

/** `nuovo` = contatto creato adesso, non già in lista. */
export type EsitoSysteme = { ok: true; nuovo: boolean } | { ok: false; errore: string };

/** Una chiamata a Systeme, con tempo massimo e un secondo tentativo se è un
 *  intoppo passeggero. La creazione si ripete solo se Systeme l'ha rifiutata per
 *  troppe richieste (429): negli altri casi il contatto può essere già nato, e al
 *  secondo giro sembrerebbe "vecchio" e perderebbe il tag dei nuovi. */
async function chiama(key: string, metodo: string, percorso: string, corpo?: object): Promise<Response> {
  const richiesta = () =>
    fetch(`${API}${percorso}`, {
      method: metodo,
      signal: AbortSignal.timeout(8000),
      headers: {
        "X-API-Key": key,
        Accept: "application/json",
        "Content-Type": metodo === "PATCH" ? "application/merge-patch+json" : "application/json",
      },
      ...(corpo ? { body: JSON.stringify(corpo) } : {}),
    });
  const creazione = percorso === "/contacts" && metodo === "POST";
  try {
    const res = await richiesta();
    if (res.status !== 429 && (creazione || res.status < 500)) return res;
  } catch (e) {
    if (creazione) throw e;
  }
  await new Promise((r) => setTimeout(r, 600));
  return richiesta();
}

export async function aggiungiASysteme(
  email: string,
  nome: string,
  tag: number[],
  opzioni: { tagSoloSeNuovo?: number[]; intero?: boolean } = {}
): Promise<EsitoSysteme> {
  const key = process.env.SYSTEME_API_KEY;
  if (!key) {
    console.error("[systeme] SYSTEME_API_KEY mancante");
    return { ok: false, errore: "SYSTEME_API_KEY mancante" };
  }

  // "Mario Rossi" → first_name "Mario", surname "Rossi". Con `intero` (quiz, dove
  // si chiede solo il nome) resta tutto in first_name.
  const parti = nome ? nome.split(" ") : [];
  const primo = opzioni.intero ? nome : parti[0];
  const cognome = opzioni.intero ? "" : parti.slice(1).join(" ");
  const fields = [
    ...(primo ? [{ slug: "first_name", value: primo }] : []),
    ...(cognome ? [{ slug: "surname", value: cognome }] : []),
  ];

  try {
    let contatto: Contatto | null = null;
    let nuovo = false;

    const creato = await chiama(key, "POST", "/contacts", {
      email,
      locale: "it",
      ...(fields.length ? { fields } : {}),
    });
    if (creato.ok) {
      contatto = await creato.json().catch(() => null);
      nuovo = true;
    }

    // 422/409 = il contatto c'è già: lo ritroviamo per email.
    if (!contatto?.id) {
      const trovato = await chiama(key, "GET", `/contacts?email=${encodeURIComponent(email)}`);
      if (trovato.ok) contatto = ((await trovato.json()).items ?? [])[0] ?? null;
    }
    if (!contatto?.id) throw new Error(`contatto non creato né trovato (${creato.status})`);

    const haNome = contatto.fields?.some((f) => f.slug === "first_name" && f.value?.trim());
    if (!nuovo && fields.length && !haNome) {
      const res = await chiama(key, "PATCH", `/contacts/${contatto.id}`, { fields });
      if (!res.ok) console.warn(`[systeme] nome non aggiornato (${res.status})`);
    }

    const giaPresenti = new Set((contatto.tags ?? []).map((t) => t.id));
    const daDare = [...tag, ...(nuovo ? opzioni.tagSoloSeNuovo ?? [] : [])].filter((t) => !giaPresenti.has(t));
    const falliti: string[] = [];
    for (const tagId of daDare) {
      const res = await chiama(key, "POST", `/contacts/${contatto.id}/tags`, { tagId });
      if (!res.ok) falliti.push(`${tagId} (${res.status})`);
    }
    if (falliti.length) throw new Error(`contatto salvato, ma tag non assegnati: ${falliti.join(", ")}`);
    return { ok: true, nuovo };
  } catch (e) {
    console.error("[systeme] errore:", e);
    return { ok: false, errore: e instanceof Error ? e.message : String(e) };
  }
}
