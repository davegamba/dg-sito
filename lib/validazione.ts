import { promises as dns } from "dns";
import type { NextRequest } from "next/server";

// Controlli comuni ai moduli pubblici. Tutto quello che arriva da qui è scritto
// da sconosciuti: finisce nel database, nelle mail a Dave e nei contatti di
// Systeme (quindi nelle newsletter, che salutano per nome).

const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/;

/** Email in minuscolo, oppure "" se non è scritta come un'email. */
export function leggiEmail(v: unknown): string {
  const email = typeof v === "string" ? v.trim().toLowerCase() : "";
  return email.length <= 254 && EMAIL_RE.test(email) ? email : "";
}

const INDIRIZZO_WEB =
  /(?:https?:\/\/|www\.)\S*|\b[\w-]+\.(?:com|net|org|it|info|biz|ru|xyz|io|me|co|link|site|online|top|shop|club)\b\S*/gi;

/** Nome pulito: niente indirizzi web né simboli da HTML, massimo 50 caratteri. */
export function leggiNome(v: unknown): string {
  if (typeof v !== "string") return "";
  return v
    .replace(INDIRIZZO_WEB, " ")
    .replace(/[\u0000-\u001f\u007f<>{}[\]\\|]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 50)
    .trim();
}

/** Testo libero, con un tetto di lunghezza. */
export function leggiTesto(v: unknown, max: number): string {
  if (v === undefined || v === null) return "";
  return (Array.isArray(v) ? v.join(", ") : String(v)).trim().slice(0, max);
}

/** Corpo JSON della richiesta, oppure null se non è un oggetto valido. */
export async function leggiJson(req: NextRequest): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json();
    return body && typeof body === "object" && !Array.isArray(body) ? body : null;
  } catch {
    return null;
  }
}

/** Da usare su ogni valore scritto da un utente prima di metterlo in una mail HTML. */
export function esc(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** false solo quando il dominio dell'email non esiste davvero.
 *
 *  Prima bastava un errore DNS qualsiasi per rifiutare l'email: un attimo di
 *  rete lenta scartava indirizzi buoni. Nel dubbio si lascia passare. */
export async function dominioEsiste(email: string): Promise<boolean> {
  const dominio = email.split("@")[1];
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      dns.resolveMx(dominio),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("timeout")), 2000);
      }),
    ]);
    return true;
  } catch (e) {
    return (e as NodeJS.ErrnoException).code !== "ENOTFOUND";
  } finally {
    clearTimeout(timer);
  }
}
