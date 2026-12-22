import { NextRequest } from "next/server";
import { rateLimit, DIECI_MINUTI } from "@/lib/rate-limit";
import { linkValido } from "@/lib/link-firmato";
import { avviso, cornice, tabelleHtml, type Questionario } from "@/lib/questionario";
import { supabase } from "@/lib/supabase-rest";
import { esc } from "@/lib/validazione";

// Il questionario coaching di un cliente, letto da Dave con il link firmato che
// riceve via mail. Contiene dati sulla salute: niente cache, niente indicizzazione.

function pagina(contenuto: string, status = 200) {
  return new Response(
    `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Questionario coaching</title></head><body style="margin:0;background:#0a0a0a">${cornice(contenuto)}</body></html>`,
    {
      status,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "private, no-store",
        "X-Robots-Tag": "noindex, nofollow",
        "Referrer-Policy": "no-referrer",
        "Content-Security-Policy": "default-src 'none'; img-src https:; style-src 'unsafe-inline'",
      },
    }
  );
}

/** Indirizzo temporaneo della foto: vale un'ora, si rigenera riaprendo la pagina. */
async function linkFoto(percorso: string): Promise<string> {
  // I questionari prima del 22/12/2026 hanno la foto nel bucket dell'app coaching.
  const completo = percorso.startsWith("questionari-foto/") ? percorso : `coaching-foto/${percorso}`;
  const res = await supabase(`/storage/v1/object/sign/${completo}`, {
    method: "POST",
    body: JSON.stringify({ expiresIn: 3600 }),
  });
  const { signedURL } = await res.json();
  return `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1${signedURL}`;
}

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const limite = rateLimit(req, "questionario-leggi", 60, DIECI_MINUTI);
  if (limite) return limite;

  const { id } = await params;
  const query = req.nextUrl.searchParams;
  if (!/^[0-9a-f-]{36}$/.test(id) || !linkValido(id, query.get("scade"), query.get("firma"))) {
    return pagina(avviso("Questo link non è valido o è scaduto."), 403);
  }

  let questionario: Questionario | undefined;
  try {
    const res = await supabase(`/rest/v1/coaching_questionari?id=eq.${id}&limit=1`);
    [questionario] = await res.json();
  } catch (e) {
    console.error("[questionario] lettura fallita:", e);
    return pagina(avviso("Il database non risponde. Riprova tra un minuto."), 502);
  }
  if (!questionario) return pagina(avviso("Questo questionario non c'è più."), 404);

  let foto = "";
  if (questionario.foto_url) {
    try {
      foto = `<img src="${esc(await linkFoto(questionario.foto_url))}" alt="Foto di partenza" style="width:100%;border-radius:12px;display:block">`;
    } catch (e) {
      console.error("[questionario] foto non leggibile:", e);
      foto = avviso("La foto non si apre in questo momento.");
    }
  }

  return pagina(
    `<h1 style="color:#fafaf8;font-size:22px;margin:0 0 20px">Questionario coaching</h1>${tabelleHtml(questionario)}${foto}`
  );
}
