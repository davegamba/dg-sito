import type { Metadata } from "next";
import Link from "next/link";
import Testimonials from "@/components/home/Testimonials";

// Pagina natalizia: il coaching come regalo (gift card).
// Copia semplificata di /coaching senza questionario: pacchetti, cosa comprende,
// come funziona il regalo. Si spegne dopo le feste.

export const metadata: Metadata = {
  title: "Gift Card 2027: regala il Coaching personale con Dave Gamba",
  description:
    "Regala il coaching personale con Dave a chi vuoi bene: card regalo con il suo nome, da stampare e mettere sotto l'albero. Percorsi da 3, 6 o 12 mesi.",
  robots: { index: false, follow: true },
};

const WHATSAPP =
  "https://wa.me/393520433445?text=Ciao%2C%20vorrei%20regalare%20un%20percorso%20di%20coaching%20con%20Dave";

const FEATURES = [
  "Consulenza personale con Dave",
  "Analisi completa: blocchi, obiettivi, stile di vita",
  "Piano Strategico su misura",
  "Piano d'Allenamento Breve-Intenso-Mirato stilato da Dave",
  "Piano Alimentare con biologa nutrizionista",
  "Video esecuzione per ogni esercizio",
  "Check settimanale con Dave",
  "Affiancamento fino all'obiettivo",
];

const PACCHETTI = [
  { dur: "3 mesi", name: "Starter", price: "420€", mese: "≈ 140€/mese", stripe: "https://buy.stripe.com/fZu3cw01gc5E1Vo6pm1Nu09" },
  { dur: "6 mesi", name: "Accelerator", price: "650€", mese: "≈ 108€/mese", stripe: "https://buy.stripe.com/3cI8wQdS6c5EarU6pm1Nu0a", best: true },
  { dur: "12 mesi", name: "Exclusive", price: "1.100€", mese: "≈ 92€/mese", stripe: "https://buy.stripe.com/14AbJ29BQedMdE62961Nu0b" },
];

const PASSI = [
  { n: "1", title: "Scegli il pacchetto", text: "3, 6 o 12 mesi. Paghi in sicurezza con Stripe." },
  { n: "2", title: "Scrivici su WhatsApp", text: "Dicci a chi lo regali. Ti mandiamo la card regalo con il suo nome, pronta da stampare." },
  { n: "3", title: "La consegni tu", text: "In una busta, sotto l'albero, o per messaggio. Quando è pronta a partire, ci pensiamo noi." },
];

export default function RegalaCoachingPage() {
  return (
    <>
      <style>{`
        .gc-body{font-family:'DM Sans',sans-serif;background:#0a0a0a;color:#fafaf8;overflow-x:hidden;min-height:100vh}
        .gc-body{--accent:#00CBDB;--gold:#F0C040;--red:#C8102E;--card:#0d1a1e;--card-ft:#0d2028;--gray-3:#c8c8c4;--gray-4:#9a9a94;--gray-6:#5a5a55;--border:#252525}
        .gc-hero{position:relative;width:100%;min-height:78vh;overflow:hidden;display:flex;align-items:flex-end;justify-content:center}
        .gc-hero img.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center top}
        .gc-hero::after{content:'';position:absolute;inset:0;background:linear-gradient(to top,#0a0a0a 0%,rgba(10,10,10,0.8) 45%,rgba(10,10,10,0.2) 100%)}
        .gc-hero-in{position:relative;z-index:2;max-width:780px;padding:0 24px 56px;text-align:center}
        .gc-eyebrow{display:inline-block;font-size:12px;font-weight:800;letter-spacing:0.2em;text-transform:uppercase;color:#000;background:var(--gold);border-radius:100px;padding:6px 16px;margin-bottom:18px}
        .gc-title{font-family:var(--font-dm-serif,'DM Serif Display',serif);font-size:clamp(38px,5.4vw,68px);font-weight:700;line-height:1.05;letter-spacing:-0.01em;margin:0 0 18px}
        .gc-title em{font-style:normal;color:var(--accent)}
        .gc-sub{font-size:clamp(15px,1.8vw,19px);color:rgba(255,255,255,0.85);line-height:1.6;margin:0 auto 28px;max-width:600px}
        .gc-btn{display:inline-flex;align-items:center;gap:10px;background:linear-gradient(to bottom,#F7E27A 0%,#F0C040 100%);color:#000;font-size:15px;font-weight:800;padding:18px 38px;border-radius:14px;text-decoration:none;letter-spacing:0.04em;text-transform:uppercase}
        .gc-btn:hover{filter:brightness(1.06)}
        .gc-section{max-width:1100px;margin:0 auto;padding:72px 24px}
        .gc-alt{background:#141414;border-top:1px solid var(--border);border-bottom:1px solid var(--border)}
        .gc-h2{font-family:var(--font-dm-serif,'DM Serif Display',serif);font-size:clamp(30px,4vw,48px);font-weight:700;line-height:1.1;text-align:center;margin:0 0 12px}
        .gc-h2 em{font-style:normal;color:var(--accent)}
        .gc-lead{font-size:16px;color:var(--gray-4);text-align:center;max-width:600px;margin:0 auto;line-height:1.7}
        .gc-quote{max-width:640px;margin:0 auto;text-align:center;font-size:clamp(18px,2.2vw,22px);line-height:1.7;color:var(--gray-3)}
        .gc-quote strong{color:#fff}
        .gc-feat{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;max-width:760px;margin:40px auto 0}
        .gc-feat div{display:flex;gap:12px;align-items:flex-start;background:var(--card);border:1px solid rgba(0,203,219,0.18);border-radius:14px;padding:16px 18px;font-size:15px;color:var(--gray-3);line-height:1.5}
        .gc-feat span{color:var(--accent);font-weight:700}
        .gc-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;max-width:960px;margin:44px auto 0;align-items:stretch}
        .gc-card{position:relative;background:var(--card);border:2px solid rgba(0,203,219,0.4);border-radius:18px;padding:34px 24px 26px;text-align:center;display:flex;flex-direction:column}
        .gc-card.best{background:var(--card-ft);border-color:var(--gold)}
        .gc-badge{position:absolute;top:-12px;left:50%;transform:translateX(-50%);font-size:10px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:#000;background:var(--gold);border-radius:100px;padding:4px 12px;white-space:nowrap}
        .gc-dur{font-size:11px;font-weight:700;letter-spacing:0.16em;text-transform:uppercase;color:var(--accent)}
        .gc-name{font-family:var(--font-dm-serif,'DM Serif Display',serif);font-size:30px;font-weight:700;margin:6px 0 16px}
        .gc-price{font-family:var(--font-dm-serif,'DM Serif Display',serif);font-size:40px;font-weight:700;line-height:1}
        .gc-mese{font-size:13px;color:var(--gray-4);margin:6px 0 0}
        .gc-div{height:1px;background:rgba(255,255,255,0.08);margin:20px 0 16px}
        .gc-list{list-style:none;padding:0;margin:0 0 22px;display:flex;flex-direction:column;gap:9px;text-align:left;flex:1}
        .gc-list li{display:flex;gap:9px;font-size:13px;color:var(--gray-3);line-height:1.45}
        .gc-list .ck{color:var(--accent);flex-shrink:0}
        .gc-list .hl{color:var(--gold);font-weight:700}
        .gc-buy{display:block;background:linear-gradient(to bottom,#4ADE80 0%,#16A34A 100%);color:#fff;font-size:14px;font-weight:800;padding:14px;border-radius:12px;text-decoration:none}
        .gc-buy:hover{filter:brightness(1.08)}
        .gc-note{text-align:center;font-size:13px;color:var(--gray-4);margin-top:24px;line-height:1.8}
        .gc-steps{display:flex;flex-direction:column;gap:14px;max-width:660px;margin:40px auto 0}
        .gc-step{display:flex;gap:20px;align-items:flex-start;background:var(--card);border:1px solid rgba(0,203,219,0.25);border-radius:18px;padding:24px}
        .gc-step-n{font-family:var(--font-dm-serif,'DM Serif Display',serif);font-size:40px;font-weight:700;line-height:1;color:var(--gold);width:40px;flex-shrink:0}
        .gc-step-t{font-size:16px;font-weight:700;margin-bottom:4px}
        .gc-step-x{font-size:14px;color:var(--gray-4);line-height:1.6}
        .gc-cta{text-align:center;max-width:640px;margin:0 auto;padding:88px 24px}
        .gc-cta p{font-size:16px;color:var(--gray-4);line-height:1.7;margin:16px 0 30px}
        .gc-wa{display:inline-flex;align-items:center;gap:10px;background:#25D366;color:#000;font-size:15px;font-weight:800;padding:16px 32px;border-radius:14px;text-decoration:none}
        .gc-firma{font-size:14px;color:var(--gray-6);margin-top:22px}
        .gc-footer{text-align:center;padding:28px 24px;border-top:1px solid var(--border);font-size:11px;color:var(--gray-6)}
        .gc-footer a{color:var(--gray-4);text-decoration:none;margin:0 8px}
        @media(max-width:900px){.gc-grid{grid-template-columns:1fr;max-width:400px}}
        @media(max-width:640px){.gc-feat{grid-template-columns:1fr}.gc-section{padding:56px 20px}.gc-hero{min-height:88vh}}
      `}</style>

      <div className="gc-body">
        <section className="gc-hero">
          <img
            className="bg"
            src="https://pub-7d3698aed8524dc8aa7cc9808575f501.r2.dev/affondo-dave-intera.jpg"
            alt="Dave Gamba"
            width={1920}
            height={1080}
            fetchPriority="high"
          />
          <div className="gc-hero-in">
            <div className="gc-eyebrow">🎁 Gift Card 2027</div>
            <h1 className="gc-title">
              Regala il <em>Coaching Personale</em> con Dave a chi vuoi tu.
            </h1>
            <p className="gc-sub">
              Un percorso su misura, seguito personalmente da Dave, in una card regalo
              con il suo nome da stampare e mettere sotto l&apos;albero. 💌
            </p>
            <a href="#pacchetti" className="gc-btn">Scegli il regalo →</a>
          </div>
        </section>

        <div className="gc-alt">
          <div className="gc-section">
            <p className="gc-quote">
              Il maglione finisce nell&apos;armadio. Il profumo finisce.<br />
              <strong>Un corpo che sta meglio, invece, resta.</strong>
            </p>
          </div>
        </div>

        <div className="gc-section">
          <h2 className="gc-h2">Cosa <em>riceve</em></h2>
          <p className="gc-lead">Lo stesso coaching che seguo ogni giorno con i miei clienti. A casa o in palestra.</p>
          <div className="gc-feat">
            {[...FEATURES, "Supporto WhatsApp per tutta la durata", "Card regalo con il suo nome, da stampare"].map((f) => (
              <div key={f}><span>✓</span>{f}</div>
            ))}
          </div>
        </div>

        <div className="gc-alt" id="pacchetti">
          <div className="gc-section">
            <h2 className="gc-h2">Scegli il <em>pacchetto</em></h2>
            <p className="gc-lead">Tre durate. Stesso coaching, cambia quanto tempo la seguo.</p>
            <div className="gc-grid">
              {PACCHETTI.map((p) => (
                <div key={p.dur} className={`gc-card${p.best ? " best" : ""}`}>
                  {p.best && <span className="gc-badge">Il più regalato</span>}
                  <div className="gc-dur">Coaching {p.dur}</div>
                  <div className="gc-name">{p.name}</div>
                  <div className="gc-price">{p.price}</div>
                  <div className="gc-mese">{p.mese}</div>
                  <div className="gc-div" />
                  <ul className="gc-list">
                    {FEATURES.map((f) => (
                      <li key={f}><span className="ck">✓</span>{f}</li>
                    ))}
                    <li><span className="ck">✓</span>Supporto WhatsApp per&nbsp;<span className="hl">{p.dur}</span></li>
                    <li><span className="ck">✓</span>Card regalo con il suo nome, da stampare</li>
                  </ul>
                  <a href={p.stripe} target="_blank" rel="noopener noreferrer" className="gc-buy">
                    Regala {p.dur} →
                  </a>
                </div>
              ))}
            </div>
            <p className="gc-note">
              🔐 Pagamento sicuro con Stripe, anche a rate.<br />
              Dopo l&apos;acquisto <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>scrivici su WhatsApp</a> il nome di chi lo riceve.
            </p>
          </div>
        </div>

        <div className="gc-section">
          <h2 className="gc-h2">Come <em>funziona</em> il regalo</h2>
          <div className="gc-steps">
            {PASSI.map((s) => (
              <div key={s.n} className="gc-step">
                <div className="gc-step-n">{s.n}</div>
                <div>
                  <div className="gc-step-t">{s.title}</div>
                  <div className="gc-step-x">{s.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Testimonials variant="dark" />

        <div className="gc-cta">
          <h2 className="gc-h2">Hai una domanda <em>sul regalo</em>?</h2>
          <p>Scrivici su WhatsApp: ti aiutiamo a scegliere il pacchetto giusto per la persona a cui lo regali. E se il regalo vuoi farlo a te, vale anche quello.</p>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="gc-wa">Scrivici su WhatsApp →</a>
          <div className="gc-firma">Sali di livello, Dave</div>
        </div>

        <div className="gc-footer">
          © Dave Gamba &nbsp;·&nbsp;
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/termini">Termini e Condizioni</Link>
        </div>
      </div>
    </>
  );
}
