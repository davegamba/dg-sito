import { NextRequest, NextResponse } from "next/server";
import { rateLimit, DIECI_MINUTI } from "@/lib/rate-limit";
import { LOCALES, type LangCode } from "@/lib/locales";
import { inserisci } from "@/lib/supabase-rest";
import { leggiEmail, leggiJson } from "@/lib/validazione";

// Lista d'attesa del programma in spagnolo/portoghese (box negli articoli /es e /pt).
// Va su Supabase (tabella `lista_espera`) e NON su Systeme: il piano Systeme è
// al limite di 10 tag (11/12/2026) e senza tag gli iscritti finirebbero mescolati
// alla lista italiana, ricevendo le newsletter in italiano.

export async function POST(req: NextRequest) {
  const limite = rateLimit(req, "lista-espera", 5, DIECI_MINUTI);
  if (limite) return limite;

  const body = await leggiJson(req);
  if (!body) return NextResponse.json({ ok: false }, { status: 400 });
  const { email, lang, pagina, hp_riferimento } = body;

  // Honeypot: compilato solo dai bot
  if (hp_riferimento) return NextResponse.json({ ok: true });

  const mail = leggiEmail(email);
  if (!mail || (lang !== "es" && lang !== "pt")) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  // Il testo del consenso si salva dal server, così è quello davvero mostrato.
  // on_conflict: chi si iscrive due volte alla stessa lingua non è un errore.
  try {
    await inserisci(
      "lista_espera",
      {
        email: mail,
        lang,
        pagina: typeof pagina === "string" ? pagina.slice(0, 200) : null,
        consenso: LOCALES[lang as LangCode].t.waitlist?.consent,
      },
      "email,lang"
    );
  } catch (e) {
    console.error("[lista-espera]", e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
