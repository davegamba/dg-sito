import { after, NextRequest, NextResponse } from "next/server";
import { rateLimit, DIECI_MINUTI } from "@/lib/rate-limit";
import { determineProfile } from "@/lib/quiz";
import { notificaDave } from "@/lib/notify";
import { apriOffertaBenvenuto } from "@/lib/offerta-benvenuto";
import { inserisci } from "@/lib/supabase-rest";
import { aggiungiASysteme, TAG_NURTURE_ATTIVO, TAG_PROFILO_FISICO } from "@/lib/systeme";
import { dominioEsiste, leggiEmail, leggiJson, leggiNome, leggiTesto } from "@/lib/validazione";

const CHIAVI = ["obiettivo", "blocchi", "fisico", "tempo", "sessioni", "livello", "luogo"];

/** Solo le risposte attese, accorciate: il resto della richiesta si butta. */
function leggiRisposte(v: unknown): Record<string, string | string[]> {
  if (!v || typeof v !== "object") return {};
  const risposte: Record<string, string | string[]> = {};
  for (const chiave of CHIAVI) {
    const valore = (v as Record<string, unknown>)[chiave];
    if (Array.isArray(valore)) risposte[chiave] = valore.slice(0, 12).map((x) => leggiTesto(x, 60));
    else if (typeof valore === "string") risposte[chiave] = valore.slice(0, 60);
  }
  return risposte;
}

// La pagina del quiz legge la risposta così:
//   400 con campo "email" → mostra l'errore accanto al campo;
//   qualsiasi altra cosa  → fa vedere comunque il profilo.
// Per questo, se un salvataggio fallisce, il contatto arriva a Dave via mail:
// chi ha fatto il quiz non se ne accorgerebbe mai.
export async function POST(req: NextRequest) {
  const limite = rateLimit(req, "quiz-submit", 8, DIECI_MINUTI);
  if (limite) return limite;

  const body = await leggiJson(req);
  if (!body) return NextResponse.json({ ok: false, error: "Richiesta non valida" }, { status: 400 });

  // Honeypot: campo invisibile agli utenti, compilato solo dai bot
  if (body.hp_riferimento) return NextResponse.json({ ok: true });

  const nome = leggiNome(body.name);
  const email = leggiEmail(body.email);
  if (!nome) {
    return NextResponse.json({ ok: false, campo: "nome", error: "Scrivi il tuo nome." }, { status: 400 });
  }
  if (!email || !(await dominioEsiste(email))) {
    return NextResponse.json(
      { ok: false, campo: "email", error: "Questa email non esiste: controlla di averla scritta bene." },
      { status: 400 }
    );
  }

  const risposte = leggiRisposte(body.answers);
  const profilo = determineProfile(risposte);

  // Prima il nostro database, poi Systeme: se Systeme è fermo il contatto c'è.
  let erroreDb = "";
  try {
    await inserisci("quiz_leads", {
      name: nome,
      email,
      answers: risposte,
      profile: profilo,
      created_at: new Date().toISOString(),
    });
  } catch (e) {
    erroreDb = String(e);
    console.error("[quiz-submit] salvataggio fallito:", e);
  }

  // Dopo la risposta: chi fa il quiz non aspetta i tempi di Systeme.
  after(async () => {
    // profilo-fisico: sempre, serve a segmentare.
    // nurture-attivo: SOLO ai contatti nuovi. Accende il "Funnel SOS": darlo a un
    // iscritto storico gli rimanderebbe il benvenuto e un percorso di un anno.
    const systeme = await aggiungiASysteme(email, nome, [TAG_PROFILO_FISICO], {
      tagSoloSeNuovo: [TAG_NURTURE_ATTIVO],
      intero: true,
    });
    // Chi è nuovo riceve le stesse mail della Scheda Start, offerta 149 € compresa:
    // la sua finestra va aperta adesso, altrimenti il checkout la rifiuta.
    let erroreOfferta = "";
    if (systeme.ok && systeme.nuovo) {
      try {
        await apriOffertaBenvenuto(email);
      } catch (e) {
        erroreOfferta = String(e);
        console.error("[quiz-submit] offerta di benvenuto non aperta:", e);
      }
    }
    if (!erroreDb && !erroreOfferta && systeme.ok) return;
    await notificaDave("⚠️ Contatto del quiz da sistemare a mano", {
      text: [
        "Una persona ha finito il quiz, ma qualcosa non si è salvato.",
        "",
        `Nome: ${nome}`,
        `Email: ${email}`,
        `Profilo: ${profilo}`,
        "",
        `Database: ${erroreDb ? "NON salvato" : "salvato"}`,
        `Systeme: ${systeme.ok ? "salvato" : `problema (${systeme.errore})`}`,
        ...(erroreOfferta ? ["Offerta 149 €: NON aperta, il pagamento scontato non gli funzionerà"] : []),
        ...(systeme.ok ? [] : ["", "Cosa fare: apri Systeme, cerca il contatto (o crealo) e aggiungi i tag profilo-fisico e, se è nuovo, nurture-attivo."]),
      ].join("\n"),
    });
  });

  return NextResponse.json({ ok: true });
}
