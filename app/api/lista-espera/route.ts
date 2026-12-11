import { NextRequest, NextResponse } from "next/server";
import { rateLimit, DIECI_MINUTI } from "@/lib/rate-limit";
import { LOCALES, type LangCode } from "@/lib/locales";

// Lista d'attesa del programma in spagnolo/portoghese (box negli articoli /es e /pt).
// Va su Supabase (tabella `lista_espera`) e NON su Systeme: il piano Systeme è
// al limite di 10 tag (11/12/2026) e senza tag gli iscritti finirebbero mescolati
// alla lista italiana, ricevendo le newsletter in italiano.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  const limite = rateLimit(req, "lista-espera", 5, DIECI_MINUTI);
  if (limite) return limite;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const { email, lang, pagina, hp_riferimento } = body;

  // Honeypot: compilato solo dai bot
  if (hp_riferimento) return NextResponse.json({ ok: true });

  const mail = typeof email === "string" ? email.trim().toLowerCase() : "";
  if (!EMAIL_RE.test(mail) || mail.length > 254 || (lang !== "es" && lang !== "pt")) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("[lista-espera] credenziali Supabase mancanti");
    return NextResponse.json({ ok: false }, { status: 500 });
  }

  // Il testo del consenso si salva dal server, così è quello davvero mostrato.
  // on_conflict: chi si iscrive due volte alla stessa lingua non è un errore.
  const res = await fetch(`${url}/rest/v1/lista_espera?on_conflict=email,lang`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: key,
      Authorization: `Bearer ${key}`,
      Prefer: "resolution=ignore-duplicates,return=minimal",
    },
    body: JSON.stringify({
      email: mail,
      lang,
      pagina: typeof pagina === "string" ? pagina.slice(0, 200) : null,
      consenso: LOCALES[lang as LangCode].t.waitlist.consent,
    }),
  });
  if (!res.ok) {
    console.error("[lista-espera] Supabase", res.status, await res.text());
    return NextResponse.json({ ok: false }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
