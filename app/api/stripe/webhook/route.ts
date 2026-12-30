import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { notificaDave } from "@/lib/notify";
import { inserisci, supabase } from "@/lib/supabase-rest";
import { aggiungiASysteme, TAG_COACHING_ACQUIRENTE } from "@/lib/systeme";

// Webhook Stripe del sito (riscritto il 22/12/2026).
//
// Il sito non vende più niente da solo: Club, coaching e Restart passano dal
// webhook del Club (dgclub/netlify/functions/stripe-webhook.js), che riceve gli
// stessi eventi. Qui resta solo quello che di là non c'è:
//   1. un acquisto arrivato da un vecchio Payment Link di un prodotto ritirato
//      (Addominali, Sfida Estiva): si registra e si avvisa Dave;
//   2. un pagamento che nessuno dei due webhook sa abbinare a un prodotto;
//   3. il coaching ai prezzi attuali (vedi IMPORTI_COACHING);
//   4. rimborsi e contestazioni, che da soli NON tolgono accesso né rinnovo.
//
// Eventi da attivare sull'endpoint in Stripe (indirizzo CON www: senza, il sito
// risponde 308 e Stripe non segue i redirect):
//   https://www.davegamba.com/api/stripe/webhook
//   checkout.session.completed, checkout.session.async_payment_succeeded,
//   charge.refunded, charge.dispute.created
//
// Regola: se qualcosa fallisce si risponde 500, così Stripe riprova da solo.

// Prodotti ritirati, venduti in passato con un Payment Link.
const PREZZI_RITIRATI: Record<string, string[]> = {
  price_1TbEFWIyNONJea71jucLKRSE: ["sfida"],
  price_1TjOmSIyNONJea71Fi7KSrBl: ["sfida", "addominali"],
  price_1TjOl3IyNONJea717l3NmgVG: ["addominali"],
};

// Importi (in centesimi) che il webhook del Club sa già abbinare a un prodotto.
// Copia di AMOUNT_TO_PRODUCT in dgclub/netlify/functions/stripe-webhook.js: se
// là cambia un prezzo, aggiornalo anche qui o arriva un avviso di troppo.
const IMPORTI_GESTITI_DAL_CLUB = new Set([
  1700, 1900, 17900, 2800, 3300, 3700, 4700, 29000, 53000, 96000, 106000,
]);

// Coaching ai prezzi di /coaching, /piani-coaching e /regala-coaching (420, 650,
// 1.100 €). Il webhook del Club conosce solo i vecchi importi (290, 530, 960,
// 1.060 €): senza questo elenco la vendita non risulterebbe da nessuna parte.
// Se cambi i prezzi in quelle pagine, cambiali anche qui.
const IMPORTI_COACHING = new Set([42000, 65000, 110000]);
// Le stesse vendite a rate (3 da 140 €, 5 da 130 €, 10 da 110 €): se Stripe le
// incassa come abbonamento, qui arriva solo la prima rata.
const RATE_COACHING = new Set([14000, 13000, 11000]);
// Payment Link di /regala-coaching (3, 6 e 12 mesi). Chi regala non è il cliente:
// niente tag coaching a lui. A chi riceve il regalo lo mette Dave (avviso del questionario).
const LINK_GIFT_CARD = new Set([
  "plink_1Uke8RIyNONJea71tvDoPZ3F",
  "plink_1Uke9OIyNONJea71ShAdWTJo",
  "plink_1UkeADIyNONJea712eNIOjqf",
]);

const euro = (centesimi: number | null | undefined) =>
  `${((centesimi ?? 0) / 100).toFixed(2).replace(".", ",")} €`;

const idDi = (x: string | { id: string } | null | undefined): string | null =>
  !x ? null : typeof x === "string" ? x : x.id;

/** Qui l'avviso a Dave È il lavoro: se non parte si lancia, e Stripe riprova. */
async function avvisa(evento: Stripe.Event, oggetto: string, text: string) {
  // Stessa chiave = stessa mail: se Stripe rimanda l'evento, Dave non la riceve due volte.
  const { inviata, errore } = await notificaDave(oggetto, { text }, { idempotencyKey: `stripe-${evento.id}` });
  if (!inviata) throw new Error(`avviso non inviato: ${errore}`);
}

// `on_conflict` esplicito: senza, PostgREST ignora i doppioni solo sulla PRIMARY
// KEY e un secondo invio dello stesso evento esplode con un 23505.
const registraAcquisto = (email: string, prodotti: string[]) =>
  inserisci("purchases", prodotti.map((product) => ({ email, product })), "email,product");

async function togliAcquisto(email: string, prodotti: string[]) {
  for (const product of prodotti) {
    await supabase(
      `/rest/v1/purchases?email=eq.${encodeURIComponent(email)}&product=eq.${encodeURIComponent(product)}`,
      { method: "DELETE" }
    );
  }
}

async function prodottiRitirati(stripe: Stripe, sessionId: string): Promise<string[]> {
  const righe = await stripe.checkout.sessions.listLineItems(sessionId, { limit: 20 });
  return [...new Set(righe.data.flatMap((r) => PREZZI_RITIRATI[r.price?.id ?? ""] ?? []))];
}

async function acquistoCompletato(stripe: Stripe, evento: Stripe.Event, session: Stripe.Checkout.Session) {
  // Metodi ad addebito differito (es. SEPA): la sessione è completa ma i soldi
  // non sono ancora arrivati. Se arrivano, Stripe manda async_payment_succeeded.
  if (session.payment_status === "unpaid") return;
  // Gli abbonamenti li gestisce tutti il webhook del Club, tranne il coaching a rate.
  const aRate = session.mode === "subscription" && RATE_COACHING.has(session.amount_total ?? 0);
  if (session.mode === "subscription" && !aRate) return;

  const email = (session.customer_details?.email ?? session.customer_email ?? "").trim().toLowerCase();
  const prodotti = aRate ? [] : await prodottiRitirati(stripe, session.id);

  if (prodotti.length === 0 && (aRate || IMPORTI_COACHING.has(session.amount_total ?? 0))) {
    // La riga in `purchases` è quella che permette al questionario coaching di
    // riconoscere chi ha pagato.
    if (email) await registraAcquisto(email, ["coaching"]);
    // Il tag parte al pagamento e non dal questionario: su Systeme toglie subito
    // il cliente dalle mail che vendono il Club (regola 2616197). Se non riesce
    // non si risponde 500: lo si scrive a Dave, e il questionario ci riprova.
    const regalo = LINK_GIFT_CARD.has(idDi(session.payment_link) ?? "");
    let notaTag = "";
    if (email && !regalo) {
      const nome = (session.customer_details?.name ?? "").trim();
      const systeme = await aggiungiASysteme(email, nome, [TAG_COACHING_ACQUIRENTE]);
      if (!systeme.ok) {
        notaTag = "\n\n⚠️ Su Systeme non sono riuscito a mettere il tag coaching-acquirente: aggiungilo a mano, altrimenti continua a ricevere le mail che vendono il Club.";
      }
    }
    await avvisa(
      evento,
      `🎯 ${regalo ? "Gift Card coaching pagata" : "Coaching pagato"}: ${euro(session.amount_total)}${aRate ? " (prima rata)" : ""}`,
      `${email || "Un cliente senza email"} ha pagato ${euro(session.amount_total)} di coaching.\n\nSe è per sé: aspetta il suo questionario.\nSe è una Gift Card: il questionario arriverà da un'altra persona, con un'altra email.${notaTag}\n\nSessione: ${session.id}`
    );
    return;
  }

  if (prodotti.length === 0) {
    const gestitoAltrove =
      Boolean(session.metadata?.product) || IMPORTI_GESTITI_DAL_CLUB.has(session.amount_total ?? 0);
    if (gestitoAltrove || !session.amount_total) return;
    await avvisa(
      evento,
      `⚠️ Pagamento da controllare: ${euro(session.amount_total)}`,
      `Stripe ha incassato ${euro(session.amount_total)} da ${email || "(email mancante)"}, ma questo importo non corrisponde a nessun prodotto conosciuto.\n\nNessun accesso è stato attivato in automatico: controlla in Stripe cosa ha comprato.\n\nSessione: ${session.id}`
    );
    return;
  }

  if (email) await registraAcquisto(email, prodotti);

  await avvisa(
    evento,
    `⚠️ Venduto un prodotto ritirato: ${prodotti.join(" + ")}`,
    `${email || "Un cliente senza email"} ha pagato ${euro(session.amount_total)} per "${prodotti.join(" + ")}" da un vecchio link di pagamento.\n\nIl prodotto non si vende più da solo, quindi al cliente NON è partita nessuna mail di accesso.\n\nCosa fare:\n1. rimborsa su Stripe, oppure attiva a mano l'accesso al Club;\n2. disattiva il link di pagamento su Stripe, così non succede più.\n\nSessione: ${session.id}`
  );
}

/** Abbonamento pagato con questo addebito, se ce n'è uno. */
async function abbonamentoDi(stripe: Stripe, charge: Stripe.Charge): Promise<Stripe.Subscription | null> {
  const paymentIntent = idDi(charge.payment_intent);
  if (!paymentIntent) return null;
  const pagamenti = await stripe.invoicePayments.list({
    payment: { type: "payment_intent", payment_intent: paymentIntent },
    limit: 1,
  });
  const invoiceId = idDi(pagamenti.data[0]?.invoice as string | { id: string } | undefined);
  if (!invoiceId) return null;
  const invoice = await stripe.invoices.retrieve(invoiceId);
  const subId = idDi(invoice.parent?.subscription_details?.subscription);
  return subId ? stripe.subscriptions.retrieve(subId) : null;
}

const emailDi = (charge: Stripe.Charge) =>
  (charge.billing_details?.email ?? charge.receipt_email ?? "").trim().toLowerCase();

const siRinnova = (sub: Stripe.Subscription) =>
  ["active", "trialing", "past_due", "unpaid", "paused"].includes(sub.status) &&
  !sub.cancel_at_period_end &&
  !sub.cancel_at;

async function rimborso(stripe: Stripe, evento: Stripe.Event, charge: Stripe.Charge) {
  // `refunded` è true solo quando il rimborso copre tutto l'importo.
  if (!charge.refunded) return;
  const email = emailDi(charge);

  const sub = await abbonamentoDi(stripe, charge);
  if (sub) {
    if (!siRinnova(sub)) return;
    // Solo un avviso: disdire resta una scelta di Dave (può aver rimborsato una
    // rata per cortesia lasciando il socio dentro).
    await avvisa(
      evento,
      `⚠️ Rimborsato ma ancora abbonato: ${email || sub.id}`,
      `Hai rimborsato ${euro(charge.amount_refunded)} a ${email || "un cliente"}, ma il suo abbonamento è ancora attivo: tiene l'accesso e verrà addebitato di nuovo.\n\nSe doveva uscire, annulla l'abbonamento su Stripe:\nhttps://dashboard.stripe.com/subscriptions/${sub.id}`
    );
    return;
  }

  // Acquisto singolo: si toglie l'accesso solo per i prodotti di questo sito.
  const paymentIntent = idDi(charge.payment_intent);
  if (!paymentIntent || !email) return;
  const sessioni = await stripe.checkout.sessions.list({ payment_intent: paymentIntent, limit: 1 });
  const prodotti = sessioni.data[0] ? await prodottiRitirati(stripe, sessioni.data[0].id) : [];
  if (prodotti.length === 0) return;
  await togliAcquisto(email, prodotti);
  await avvisa(
    evento,
    `ℹ️ Rimborso: accesso tolto a ${email}`,
    `Rimborso completo di ${euro(charge.amount_refunded)} per "${prodotti.join(" + ")}". L'accesso è stato tolto in automatico.`
  );
}

async function contestazione(stripe: Stripe, evento: Stripe.Event, dispute: Stripe.Dispute) {
  const chargeId = idDi(dispute.charge);
  const charge = chargeId ? await stripe.charges.retrieve(chargeId) : null;
  const email = charge ? emailDi(charge) : "";
  const sub = charge ? await abbonamentoDi(stripe, charge) : null;
  const scadenza = dispute.evidence_details?.due_by
    ? new Date(dispute.evidence_details.due_by * 1000).toLocaleDateString("it-IT", { timeZone: "Europe/Rome" })
    : "vedi Stripe";
  await avvisa(
    evento,
    `🚨 Pagamento contestato: ${euro(dispute.amount)}`,
    `${email || "Un cliente"} ha contestato con la banca un pagamento di ${euro(dispute.amount)} (motivo: ${dispute.reason}).\n\nHai tempo fino al ${scadenza} per rispondere: se non rispondi, i soldi tornano al cliente.\nhttps://dashboard.stripe.com/disputes/${dispute.id}\n\n${sub && siRinnova(sub) ? `Il suo abbonamento è ancora attivo e si rinnoverà: valuta se annullarlo.\nhttps://dashboard.stripe.com/subscriptions/${sub.id}` : "Non risulta un abbonamento attivo collegato a questo pagamento."}`
  );
}

export async function POST(req: NextRequest) {
  const sig = req.headers.get("stripe-signature");
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const apiKey = process.env.STRIPE_SECRET_KEY;
  if (!sig) return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  if (!secret || !apiKey) {
    console.error("[stripe] STRIPE_WEBHOOK_SECRET o STRIPE_SECRET_KEY mancante");
    return NextResponse.json({ error: "Not configured" }, { status: 500 });
  }

  const stripe = new Stripe(apiKey, { apiVersion: "2026-04-22.dahlia" });
  let evento: Stripe.Event;
  try {
    evento = stripe.webhooks.constructEvent(await req.text(), sig, secret);
  } catch (err) {
    console.error("[stripe] firma non valida:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  try {
    switch (evento.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded":
        await acquistoCompletato(stripe, evento, evento.data.object);
        break;
      case "charge.refunded":
        await rimborso(stripe, evento, evento.data.object);
        break;
      case "charge.dispute.created":
        await contestazione(stripe, evento, evento.data.object);
        break;
    }
  } catch (err) {
    // 500 e non 200: Stripe ritenta l'evento per qualche giorno.
    console.error(`[stripe] ${evento.type} ${evento.id} fallito:`, err);
    return NextResponse.json({ error: "Handler failed" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
