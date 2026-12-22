import { NextRequest, NextResponse } from "next/server";
import { rateLimit, DIECI_MINUTI } from "@/lib/rate-limit";
import { FOTO_MAX_BYTE, riconosciFoto } from "@/lib/foto";
import { firmaLink } from "@/lib/link-firmato";
import { notificaDave } from "@/lib/notify";
import { avviso, cornice, SEZIONI, tabelleHtml } from "@/lib/questionario";
import { BASE_URL } from "@/lib/site";
import { inserisci, supabase } from "@/lib/supabase-rest";
import { aggiungiASysteme, TAG_COACHING_ACQUIRENTE } from "@/lib/systeme";
import { esc, leggiEmail, leggiNome, leggiTesto } from "@/lib/validazione";

const MAX_LEN = 4000;

/** Bucket privato, senza nessuna regola per il pubblico: ci entra solo il server.
 *  Diverso da `coaching-foto`, che è dell'app coaching. */
const BUCKET = "questionari-foto";

/** Quanto resta apribile il link nella mail: il percorso più lungo è di 12 mesi. */
const GIORNI_LINK = 365;

/** Salva la foto e ne restituisce il percorso, oppure il motivo per cui non c'è. */
async function salvaFoto(foto: FormDataEntryValue | null): Promise<{ percorso: string | null; problema: string }> {
  if (!(foto instanceof File) || foto.size === 0) return { percorso: null, problema: "" };
  if (foto.size > FOTO_MAX_BYTE) return { percorso: null, problema: "La foto era troppo pesante e non è stata salvata." };
  try {
    const byte = new Uint8Array(await foto.arrayBuffer());
    const tipo = riconosciFoto(byte);
    if (!tipo) return { percorso: null, problema: "Il file allegato non era una foto leggibile e non è stato salvato." };
    // Nome generato: niente di quello che scrive l'utente finisce nel percorso.
    const file = `${Date.now()}_${crypto.randomUUID()}.${tipo.ext}`;
    await supabase(`/storage/v1/object/${BUCKET}/${file}`, {
      method: "POST",
      headers: { "Content-Type": tipo.mime },
      body: byte,
    });
    return { percorso: `${BUCKET}/${file}`, problema: "" };
  } catch (e) {
    console.error("[questionario] foto non salvata:", e);
    return { percorso: null, problema: "La foto non è stata salvata per un errore del server." };
  }
}

async function haPagatoCoaching(email: string): Promise<boolean> {
  try {
    // Poche righe: si confronta qui, perché alcune email hanno le maiuscole.
    const res = await supabase("/rest/v1/purchases?select=email&product=eq.coaching");
    const righe: { email: string }[] = await res.json();
    return righe.some((r) => r.email.trim().toLowerCase() === email);
  } catch (e) {
    console.error("[questionario] verifica acquisto fallita:", e);
    return false;
  }
}

export async function POST(req: NextRequest) {
  const limite = rateLimit(req, "questionario", 5, DIECI_MINUTI);
  if (limite) return limite;

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Richiesta non valida" }, { status: 400 });
  }

  const nome = leggiNome(formData.get("nome"));
  const email = leggiEmail(formData.get("email"));
  if (!nome || !email) {
    return NextResponse.json({ ok: false, error: "Controlla nome ed email: servono per prepararti il piano." }, { status: 400 });
  }
  // Consenso esplicito ai dati sulla salute (art. 9 GDPR): obbligatorio anche nel form.
  if (formData.get("consenso_salute") !== "on") {
    return NextResponse.json({ ok: false, error: "Serve il consenso al trattamento dei dati per procedere" }, { status: 400 });
  }

  const risposte: Record<string, string> = {};
  for (const { chiave } of SEZIONI.flatMap((s) => s.campi)) {
    const valore = formData.get(chiave);
    risposte[chiave] = typeof valore === "string" ? leggiTesto(valore, MAX_LEN) : "";
  }
  Object.assign(risposte, { nome, email });

  const foto = await salvaFoto(formData.get("foto"));

  const id = crypto.randomUUID();
  let salvato = true;
  try {
    await inserisci("coaching_questionari", {
      id,
      ...risposte,
      foto_url: foto.percorso,
      created_at: new Date().toISOString(),
    });
  } catch (e) {
    salvato = false;
    console.error("[questionario] salvataggio fallito:", e);
  }

  // Il modulo è pubblico: il tag "coaching acquirente" va solo a chi risulta
  // aver pagato, altrimenti chiunque potrebbe darlo a qualsiasi email.
  let notaTag = "";
  if (await haPagatoCoaching(email)) {
    const systeme = await aggiungiASysteme(email, nome, [TAG_COACHING_ACQUIRENTE]);
    if (!systeme.ok) notaTag = "Il tag coaching-acquirente su Systeme non è stato assegnato: aggiungilo a mano.";
  } else {
    notaTag = `Non trovo un pagamento coaching con questa email. Se ha pagato con bonifico o con un'altra email è normale: aggiungi a mano il tag coaching-acquirente su Systeme. Se non lo conosci, ignora il questionario.`;
  }

  // Nella mail solo l'avviso e il link: misure, salute e foto restano nel
  // database. Unica eccezione, se il salvataggio è fallito: allora la mail è
  // l'unica copia che esiste.
  const link = salvato ? `${BASE_URL}/api/questionario-acquisto/${id}?${firmaLink(id, GIORNI_LINK)}` : "";
  const { inviata } = await notificaDave(`📋 Nuovo questionario coaching: ${nome}`, {
    html: cornice(
      `<h2 style="color:#fafaf8;font-size:22px;margin:0 0 16px">Nuovo questionario coaching</h2>` +
        (salvato ? "" : avviso("Questo questionario NON è stato salvato sul database: conserva questa mail, è l'unica copia.")) +
        (foto.problema ? avviso(`${foto.problema} Chiedila al cliente.`) : "") +
        (!salvato && foto.percorso ? avviso(`La foto invece è arrivata: la trovi su Supabase, Storage, in ${esc(foto.percorso)}`) : "") +
        (notaTag ? avviso(notaTag) : "") +
        (salvato
          ? `<p style="color:#fafaf8;font-size:15px;line-height:1.7;margin:0 0 24px"><strong>${esc(nome)}</strong><br><a href="mailto:${esc(email)}" style="color:#00BEDB">${esc(email)}</a>${risposte.whatsapp ? `<br>WhatsApp: ${esc(risposte.whatsapp)}` : ""}</p>
             <a href="${esc(link)}" style="display:inline-block;background:#00BEDB;color:#000;font-size:15px;font-weight:700;padding:14px 28px;border-radius:12px;text-decoration:none">Apri il questionario</a>
             <p style="color:#9a9a94;font-size:13px;line-height:1.6;margin:20px 0 0">Dentro trovi misure, obiettivo, alimentazione, note${foto.percorso ? " e foto" : ""}. Il link è personale e vale un anno: non inoltrarlo.</p>`
          : tabelleHtml(risposte))
    ),
  });

  if (!salvato && !inviata) {
    console.error("[questionario] questionario PERSO: né salvato né notificato");
    return NextResponse.json(
      { ok: false, error: "Non siamo riusciti a registrare il questionario. Riprova tra qualche minuto o scrivimi a info@davegamba.com." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, fotoScartata: Boolean(foto.problema) });
}
