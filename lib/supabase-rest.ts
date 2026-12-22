// Scritture su Supabase con la chiave di servizio. Solo lato server.
//
// Lancia sempre un errore se qualcosa non va: con fetch una risposta 400 o 500
// NON è un'eccezione, e più di una volta qui un salvataggio fallito è passato
// per riuscito.

function credenziali() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Credenziali Supabase mancanti");
  return { url, key };
}

/** Chiamata generica (REST o Storage). `percorso` parte dopo il dominio. */
export async function supabase(
  percorso: string,
  { prefer, headers, ...init }: RequestInit & { prefer?: string } = {}
): Promise<Response> {
  const { url, key } = credenziali();
  const res = await fetch(`${url}${percorso}`, {
    signal: AbortSignal.timeout(10_000),
    ...init,
    headers: {
      "Content-Type": "application/json",
      apikey: key,
      Authorization: `Bearer ${key}`,
      ...(prefer ? { Prefer: prefer } : {}),
      ...headers,
    },
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${(await res.text()).slice(0, 300)}`);
  return res;
}

/** Inserisce una o più righe. `conflitto` = colonne che rendono la riga un doppione da ignorare. */
export async function inserisci(tabella: string, righe: object | object[], conflitto?: string) {
  await supabase(`/rest/v1/${tabella}${conflitto ? `?on_conflict=${conflitto}` : ""}`, {
    method: "POST",
    prefer: conflitto ? "resolution=ignore-duplicates,return=minimal" : "return=minimal",
    body: JSON.stringify(righe),
  });
}
