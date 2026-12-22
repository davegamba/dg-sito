import type { Metadata } from "next";
import CookiePrefsLink from "@/components/CookiePrefsLink";

// Pagina dopo il pagamento della Gift Card 2027 (i 3 link Stripe regalo reindirizzano qui).
// Chi ha comprato scarica il PDF: card da ritagliare con il nome da scrivere a mano + lettera di Dave.

export const metadata: Metadata = {
  title: "Grazie: ecco la tua Gift Card Coaching",
  robots: { index: false, follow: false },
};

const PDF = "/gift-card-coaching-2027.pdf";
const WHATSAPP =
  "https://wa.me/393520433445?text=Ciao%2C%20ho%20appena%20regalato%20il%20Coaching%20Personale%20con%20Dave";

const PASSI = [
  { n: "1", title: "Stampala", text: "Pagina 1 la card, pagina 2 la lettera per chi la riceve." },
  { n: "2", title: "Scrivi il nome a mano", text: "Sulla riga sotto “Per”. Più personale di qualsiasi stampa." },
  { n: "3", title: "Ritaglia e metti in busta", text: "La card lungo la linea tratteggiata, insieme alla lettera. Poi sotto l'albero." },
];

export default function GraziePage() {
  return (
    <>
      <style>{`
        .gz{font-family:'DM Sans',sans-serif;background:#0a0a0a;color:#fafaf8;min-height:100vh;padding:72px 22px 56px;--accent:#00BEDB;--gold:#F0C040;--card:#0d1a1e;--gray-4:#9a9a94;--gray-6:#8a8a84}
        .gz-in{max-width:640px;margin:0 auto;text-align:center}
        .gz-eye{display:inline-block;font-size:12px;font-weight:800;letter-spacing:0.2em;text-transform:uppercase;color:#000;background:var(--gold);border-radius:100px;padding:6px 16px;margin-bottom:18px}
        .gz-title{font-family:var(--font-dm-serif,'DM Serif Display',serif);font-size:clamp(34px,5vw,54px);font-weight:700;line-height:1.08;margin:0 0 16px}
        .gz-title em{font-style:normal;color:var(--accent)}
        .gz-lead{font-size:17px;color:rgba(255,255,255,0.85);line-height:1.65;margin:0 auto 30px}
        .gz-btn{display:inline-flex;align-items:center;gap:10px;background:linear-gradient(to bottom,#F7E27A 0%,#F0C040 100%);color:#000;font-size:16px;font-weight:800;padding:20px 40px;border-radius:14px;text-decoration:none;letter-spacing:0.03em;text-transform:uppercase}
        .gz-btn:hover{filter:brightness(1.06)}
        .gz-small{font-size:13px;color:var(--gray-4);margin-top:12px}
        .gz-steps{display:flex;flex-direction:column;gap:12px;margin:44px 0 0;text-align:left}
        .gz-step{display:flex;gap:18px;align-items:flex-start;background:var(--card);border:1px solid rgba(0,190,219,0.25);border-radius:16px;padding:20px 22px}
        .gz-n{font-family:var(--font-dm-serif,'DM Serif Display',serif);font-size:36px;font-weight:700;line-height:1;color:var(--gold);width:34px;flex-shrink:0}
        .gz-t{font-size:16px;font-weight:700;margin-bottom:3px}
        .gz-x{font-size:14px;color:var(--gray-4);line-height:1.6}
        .gz-box{margin-top:36px;font-size:15px;color:var(--gray-4);line-height:1.7}
        .gz-box strong{color:#fff}
        .gz-wa{display:inline-flex;align-items:center;gap:10px;background:#25D366;color:#000;font-size:15px;font-weight:800;padding:15px 30px;border-radius:14px;text-decoration:none;margin-top:18px}
        .gz-firma{font-size:14px;color:var(--gray-6);margin-top:26px}
      `}</style>
      <main className="gz">
        <div className="gz-in">
          <div className="gz-eye">🎁 Gift Card 2027</div>
          <h1 className="gz-title">Grazie. Il tuo regalo <em>è pronto</em>.</h1>
          <p className="gz-lead">
            Scarica la Gift Card del Coaching Personale: la card da ritagliare e la lettera
            che spiega a chi la riceve come iniziare.
          </p>
          <a href={PDF} download="Gift-Card-Coaching-2027.pdf" className="gz-btn">Scarica la Gift Card (PDF) ↓</a>
          <div className="gz-small">Salvalo: il link resta valido anche dopo.</div>

          <div className="gz-steps">
            {PASSI.map((s) => (
              <div key={s.n} className="gz-step">
                <div className="gz-n">{s.n}</div>
                <div>
                  <div className="gz-t">{s.title}</div>
                  <div className="gz-x">{s.text}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="gz-box">
            <strong>E poi?</strong> Chi riceve il regalo inquadra il QR sulla card e mi scrive su WhatsApp.
            Da lì parte tutto: questionario, chiamata, piano su misura.
            <br />
            Se hai una domanda o vuoi dirmi a chi lo regali, scrivimi qui:
            <br />
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="gz-wa">Scrivici su WhatsApp →</a>
          </div>
          <div className="gz-firma">Sali di livello, Dave</div>
          <p className="gz-small"><a href="/privacy" style={{ color: "inherit" }}>Privacy Policy</a> · <CookiePrefsLink /></p>
        </div>
      </main>
    </>
  );
}
