import { esc } from "@/lib/validazione";

// Il questionario coaching, diviso come nella pagina. Lo usano la mail (solo se
// il salvataggio fallisce) e la pagina protetta dove Dave lo legge.

type Campo = { chiave: string; nome: string; unita?: string };

export const SEZIONI: { titolo: string; campi: Campo[] }[] = [
  {
    titolo: "Dati",
    campi: [
      { chiave: "nome", nome: "Nome" },
      { chiave: "email", nome: "Email" },
      { chiave: "whatsapp", nome: "WhatsApp" },
      { chiave: "data_nascita", nome: "Data di nascita" },
    ],
  },
  {
    titolo: "Misure",
    campi: [
      { chiave: "peso", nome: "Peso", unita: "kg" },
      { chiave: "altezza", nome: "Altezza", unita: "cm" },
      { chiave: "bia", nome: "BIA" },
      { chiave: "braccio", nome: "Braccio", unita: "cm" },
      { chiave: "vita", nome: "Vita", unita: "cm" },
      { chiave: "coscia", nome: "Coscia", unita: "cm" },
    ],
  },
  {
    titolo: "Obiettivo e allenamento",
    campi: [
      { chiave: "obiettivo", nome: "Obiettivo" },
      { chiave: "frequenza", nome: "Frequenza" },
      { chiave: "luogo", nome: "Luogo" },
      { chiave: "allenamento_attuale", nome: "Allenamento attuale" },
    ],
  },
  {
    titolo: "Alimentazione",
    campi: [
      { chiave: "alimentazione", nome: "Giornata tipo" },
      { chiave: "cibi_preferiti", nome: "Cibi preferiti" },
    ],
  },
  { titolo: "Altro", campi: [{ chiave: "altro", nome: "Note" }] },
];

export type Questionario = Record<string, string | null | undefined>;

/** Le tabelle con le risposte. Ogni valore passa da esc(): li scrive il cliente. */
export function tabelleHtml(q: Questionario): string {
  return SEZIONI.map(({ titolo, campi }) => {
    const righe = campi
      .map(({ chiave, nome, unita }, i) => {
        const valore = q[chiave]?.trim();
        const testo = valore ? esc(valore).replace(/\r?\n/g, "<br>") + (unita ? ` ${unita}` : "") : "—";
        return `<tr style="${i % 2 ? "background:#1c1c1c;" : ""}"><td style="padding:8px 12px;color:#9a9a94;font-size:13px;white-space:nowrap;vertical-align:top">${nome}</td><td style="padding:8px 12px;color:#fafaf8;font-size:14px;line-height:1.5">${testo}</td></tr>`;
      })
      .join("");
    return `<table style="width:100%;border-collapse:collapse;background:#161616;border-radius:12px;overflow:hidden;margin-bottom:16px"><tr><td colspan="2" style="padding:10px 12px;background:#00BEDB;color:#000;font-size:11px;font-weight:700;letter-spacing:0.1em;text-transform:uppercase">${titolo}</td></tr>${righe}</table>`;
  }).join("");
}

/** Contenitore scuro comune alla mail e alla pagina. */
export const cornice = (contenuto: string) =>
  `<div style="background:#0a0a0a;padding:40px 24px;font-family:sans-serif;max-width:640px;margin:0 auto">${contenuto}<p style="color:#8a8a84;font-size:12px;margin-top:24px">© DaveGamba.com</p></div>`;

export const avviso = (testo: string) =>
  `<p style="color:#ff8a80;font-size:14px;line-height:1.6;margin:0 0 16px">⚠️ ${testo}</p>`;
