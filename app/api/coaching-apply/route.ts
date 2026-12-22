import { NextRequest, NextResponse } from "next/server";
import { rateLimit, DIECI_MINUTI } from "@/lib/rate-limit";
import { notificaDave } from "@/lib/notify";
import { inserisci } from "@/lib/supabase-rest";
import { aggiungiASysteme } from "@/lib/systeme";
import { esc, leggiEmail, leggiJson, leggiNome, leggiTesto } from "@/lib/validazione";

// Solo i campi del form di /coaching/candidati, con un'etichetta leggibile per
// la mail. Senza questo elenco si potrebbe scrivere un JSON arbitrariamente
// grande dentro la tabella.
const CAMPI: Record<string, string> = {
  data_nascita: "Data di nascita",
  telefono: "Telefono",
  canale_call: "Canale per la call",
  obiettivo: "Obiettivo",
  situazione_frustrazione: "Situazione attuale e frustrazione",
  perche_no: "Perché non ha funzionato finora",
  vita_con_fisico: "Come cambierebbe la sua vita",
  impegno: "Impegno (1-5)",
};
const MAX_LEN = 4000;

const riga = (nome: string, valoreHtml: string) =>
  `<tr><td style="padding:8px 12px;color:#9a9a94;font-size:13px;white-space:nowrap;vertical-align:top">${nome}</td><td style="padding:8px 12px;color:#fafaf8;font-size:13px">${valoreHtml}</td></tr>`;

export async function POST(req: NextRequest) {
  const limite = rateLimit(req, "coaching-apply", 5, DIECI_MINUTI);
  if (limite) return limite;

  const body = await leggiJson(req);
  if (!body) return NextResponse.json({ ok: false, error: "Richiesta non valida" }, { status: 400 });

  // Honeypot: campo invisibile, compilato solo dai bot. Il nome NON deve
  // somigliare a un campo reale (prima era `website` e l'autofill del browser
  // poteva riempirlo da solo, scartando candidature vere in silenzio).
  if (body.hp_riferimento) return NextResponse.json({ ok: true });

  const nome = leggiNome(body.nome);
  const email = leggiEmail(body.email);
  if (!nome || !email) {
    return NextResponse.json({ ok: false, error: "Controlla nome ed email: servono per ricontattarti." }, { status: 400 });
  }
  if (!body.consenso) {
    return NextResponse.json({ ok: false, error: "Serve il consenso alla privacy per inviare la candidatura." }, { status: 400 });
  }
  // La candidatura serve a farsi ricontattare. Le mail di Dave sono un'altra
  // cosa: partono solo per chi spunta la casella facoltativa.
  const vuoleMail = Boolean(body.consenso_mail);

  const risposte: Record<string, string> = {};
  for (const chiave of Object.keys(CAMPI)) {
    const v = leggiTesto(body[chiave], MAX_LEN);
    if (v) risposte[chiave] = v;
  }

  // Tabella dedicata e append-only: `leads` ha l'email UNIQUE, quindi chi si
  // ricandidava faceva fallire l'insert.
  let salvata = true;
  try {
    await inserisci("coaching_candidature", {
      nome,
      email,
      ...risposte,
      consenso: `privacy: sì, mail: ${vuoleMail ? "sì" : "no"}`,
      created_at: new Date().toISOString(),
    });
  } catch (e) {
    salvata = false;
    console.error("[coaching-apply] salvataggio candidatura fallito:", e);
  }

  let notaMail = "no";
  if (vuoleMail) {
    try {
      await inserisci("leads", { name: nome, email, source: "coaching-application" }, "email");
    } catch (e) {
      console.error("[coaching-apply] inserimento in leads fallito:", e);
    }
    // Nessun tag: quello dei candidati è stato tolto il 30/10/2026 (Systeme è al
    // limite di 10) e `nurture-attivo` lo infilerebbe nella SOS che vende il Club.
    const systeme = await aggiungiASysteme(email, nome, []);
    notaMail = systeme.ok ? "sì" : "sì, ma non sono riuscito ad aggiungerlo su Systeme: fallo a mano";
  }

  const { inviata } = await notificaDave(`🎯 Nuova candidatura coaching: ${nome}`, {
    html: `<div style="background:#0a0a0a;padding:40px 24px;font-family:sans-serif;max-width:600px;margin:0 auto">
      <h2 style="color:#fafaf8;font-size:22px;margin-bottom:4px">Nuova candidatura coaching</h2>
      <p style="color:#9a9a94;font-size:14px;margin-bottom:24px">Ricevuta da davegamba.com/coaching</p>
      <table style="width:100%;border-collapse:collapse;background:#161616;border-radius:12px;overflow:hidden">
        ${riga("Nome", `<strong>${esc(nome)}</strong>`)}
        ${riga("Email", `<a href="mailto:${esc(email)}" style="color:#00BEDB">${esc(email)}</a>`)}
        ${Object.entries(risposte).map(([k, v]) => riga(CAMPI[k], esc(v))).join("")}
        ${riga("Vuole le tue mail", notaMail)}
      </table>
      ${salvata ? "" : `<p style="color:#ff8a80;font-size:13px;margin-top:16px">⚠️ Questa candidatura NON è stata salvata sul database: conservala da questa mail.</p>`}
      <p style="color:#8a8a84;font-size:12px;margin-top:24px">© DaveGamba.com</p>
    </div>`,
  });

  // Se nessuno dei due canali ha funzionato la candidatura è persa: meglio
  // dirlo a chi l'ha compilata che mostrare "ricevuta" e buttarla via.
  if (!salvata && !inviata) {
    console.error("[coaching-apply] candidatura PERSA: né salvata né notificata");
    return NextResponse.json(
      { ok: false, error: "Non siamo riusciti a registrare la candidatura. Riprova o scrivimi su Instagram." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
