import { createHmac, timingSafeEqual } from "crypto";

// Link personali firmati: chi non ha il link giusto non apre la pagina, e il
// link smette di funzionare alla data scritta dentro. Serve per far leggere a
// Dave il questionario coaching senza spedire i dati sulla salute via email.

function firma(contenuto: string): string {
  const segreto = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!segreto) throw new Error("SUPABASE_SERVICE_ROLE_KEY mancante");
  return createHmac("sha256", segreto).update(`link-firmato:${contenuto}`).digest("base64url");
}

/** Query string da attaccare all'indirizzo: scadenza e firma. */
export function firmaLink(id: string, giorni: number): string {
  const scade = Math.floor(Date.now() / 1000) + giorni * 24 * 60 * 60;
  return `scade=${scade}&firma=${firma(`${id}:${scade}`)}`;
}

export function linkValido(id: string, scade: string | null, firmaRicevuta: string | null): boolean {
  if (!scade || !firmaRicevuta || !/^\d{1,12}$/.test(scade)) return false;
  if (Number(scade) * 1000 < Date.now()) return false;
  const attesa = Buffer.from(firma(`${id}:${scade}`));
  const ricevuta = Buffer.from(firmaRicevuta);
  return attesa.length === ricevuta.length && timingSafeEqual(attesa, ricevuta);
}
