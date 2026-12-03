// Freebie in cima a ogni articolo del blog: la Scheda Start gratuita.
// Sostituisce il vecchio banner quiz (QuizCtaTop, ancora nel repo ma non piu' usato).
// Il titolo e' un <p> e non un <h1>/<h2> per non toccare la gerarchia dei titoli dell'articolo.
// Per aggiornare il messaggio ovunque, modifica solo questo file.
export function SchedaStartCta() {
  return (
    <a
      href="https://club.davegamba.com/scheda-start"
      className="scheda-start-cta not-prose group my-8 block overflow-hidden rounded-[20px] no-underline"
      style={{
        background: "linear-gradient(180deg, #0c1a22 0%, #080C0F 100%)",
        border: "1px solid rgba(0,203,219,0.35)",
      }}
    >
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/scheda-start-app.webp"
          alt="La Scheda Start di Dave Gamba sul telefono"
          width={1176}
          height={602}
          loading="lazy"
          className="block w-full h-auto"
        />
        {/* Sfumatura: il telefono scivola nel fondo del riquadro */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1/2"
          style={{ background: "linear-gradient(to bottom, rgba(8,12,15,0) 0%, #080C0F 100%)" }}
        />
      </div>

      <div className="relative -mt-4 px-6 pb-8 text-center sm:-mt-8">
        <p
          className="font-serif"
          style={{
            fontSize: "clamp(1.5rem, 4.6vw, 2rem)",
            fontWeight: 600,
            lineHeight: 1.15,
            margin: 0,
            background: "linear-gradient(90deg, #FFE27A 0%, #F0C040 50%, #E8963A 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            color: "#F0C040",
          }}
        >
          Scarica la tua Scheda Start
        </p>
        <p style={{ color: "#c9d1d3", fontSize: "1rem", lineHeight: 1.5, margin: "12px auto 0", maxWidth: "30rem" }}>
          Comincia ad allenarti con me e ad applicare il mio metodo Breve-Intenso-Mirato. È gratis.
        </p>
        <span
          className="mt-6 inline-flex items-center justify-center rounded-[14px] px-9 py-4 text-base font-bold text-white transition-transform duration-200 group-hover:-translate-y-0.5"
          style={{
            background: "linear-gradient(135deg, #00CBDB 0%, #00AECF 55%, #0077CC 100%)",
            boxShadow: "0 4px 18px rgba(0,203,219,0.25)",
            letterSpacing: "0.02em",
          }}
        >
          Ricevi Scheda →
        </span>
      </div>
    </a>
  );
}
