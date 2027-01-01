"use client";

import { useRef, useState } from "react";

// Stessa striscia della landing del Club (dgclub/entra-nel-club.html, array FOTO):
// se là cambia una testimonianza, aggiornala anche qui.
const R2 = "https://pub-7d3698aed8524dc8aa7cc9808575f501.r2.dev/";
const FOTO = [
  {src:'marco-iacovalessandra-pilo-testimonianze-davegamba.jpeg', alt:'Marco I.', testi:{
    title:'"Quella pancetta che non andava via da anni? Sparita."',
    quote:'"Ero già apparentemente magro, ma avevo quella maledetta pancetta che non andava mai via da anni. Mai avrei pensato di tirare fuori gli addominali in questo modo e in così pochi mesi."',
    name:'Marco I.'
  }},
  {src:'ilenia-zelin-prima-dopo.jpeg', alt:'Ilenia Z.', testi:{
    title:'"Ci avevo provato mille volte. Stavolta non ho mollato."',
    quote:'"Non è solo per i kg che ho perso seguendo il suo programma e il suo metodo, ma per come mi sono sentita nel percorso. Ci avevo provato mille volte in passato, ma avevo sempre mollato: stavolta, con un programma così semplice e veloce, non ho mollato più. Qualcosa di indescrivibile. Consigliato a tutti."',
    name:'Ilenia Z.'
  }},
  {src:'emiliano-testimonianze-dave-gamba.jpeg', alt:'Emiliano L.', testi:{
    title:'"Viaggio sempre per lavoro, pensavo fosse impossibile."',
    quote:'"Sono un manager e sono sempre in giro. Prima spendevo soldi in abbonamenti che non usavo mai. Ora apro il programma di Dave in hotel, faccio i miei 25 minuti di allenamento mirato e ho finito. È la prima volta in vita mia che riesco a mantenere una costanza reale anche fuori casa."',
    name:'Emiliano L.'
  }},
  {src:'img_09.jpeg', alt:'Omar M.', testi:{
    title:'"Avevo pochissimo tempo. Ora è diventato tutto possibile."',
    quote:'"Tornavo a casa tardi ogni sera e pensavo di non avere il tempo per allenarmi seriamente. Con il metodo Breve-Intenso-Mirato di Dave invece tutto è diventato possibile: bastano pochi minuti mirati e i risultati arrivano lo stesso. Ha rivoluzionato la mia vita."',
    name:'Omar M.'
  }},
  {src:'alessandra-pilo-testimonianze-davegamba.jpg', alt:'Alessandra P.', testi:{
    title:'"Ha cambiato tutta la mia vita. Al di sopra di ogni aspettativa."',
    quote:'"Il cambiamento che ho fatto con Dave ha cambiato tutta la mia vita, al di sopra e oltre ogni aspettativa. Io ci ho messo grande determinazione, ma lui ci ha messo grande piano e strategia, oltre che affidamento passo dopo passo. Posso dire solo un grande, gigantesco GRAZIE!"',
    name:'Alessandra P.'
  }},
  {src:'gus-recensioni-davegamba.jpg', alt:'Gus', testi:{
    title:'"Con me non funzionerà." Pensavo così prima di cominciare.',
    quote:'"Ero stato in sovrappeso praticamente per tutta la vita, e avevo già provato tutte le diete possibili. Quando ho conosciuto Dave ero ormai rassegnato: gli ho detto solo \'non ho aspettative, seguo alla lettera quello che mi dai.\' Ogni mattina piano, colazione, 20 minuti di allenamento e via al lavoro. Tutti i giorni così, senza sforzi particolari. Il risultato: meno 32 kg. Ho cambiato la mia vita per davvero."',
    name:'Gus'
  }},
  {src:'marta-marranzano.png', alt:'Marta M.', testi:{
    title:'"Quanti anni ho perso prima di trovare il metodo giusto."',
    quote:'"Il mio obiettivo era asciugarmi nei punti giusti, forse il più difficile. Perché erano anni che mi allenavo in palestra con costanza, ma gli ultimi dettagli non riuscivo mai a sistemarli. Fino a quando non ho iniziato il programma di Dave. Mi sono resa conto di quanti anni ho perso, e quanto tempo ho risparmiato quando ho cominciato con il suo metodo."',
    name:'Marta M.'
  }},
  {src:'veronica-gonz-testimonianze-dave-gamba.jpeg', alt:'Veronica G.', testi:{
    title:'"Non riuscivo mai a seguire nessuna dieta."',
    quote:'"Perché mi chiedevano ricette lunghe da cucinare. Qui i pasti di Dave si adattano in due click. Rapide e immediate da fare. Zero stress. Ho ricominciato dal mio livello e ora è diventata un\'abitudine naturale."',
    name:'Veronica G.'
  }},
  {src:'img_07.jpeg', alt:'Francesco P.', testi:{
    title:'"Il potere del cambiamento è dentro di te."',
    quote:'"Dave è una di quelle persone che vorresti sempre affianco nella tua vita, per ricordare a te stesso che il potere del cambiamento è dentro di te. Ci sono stati intoppi e pause forzate lunghe, ma se sono ancora pienamente motivato è grazie a lui."',
    name:'Francesco P.'
  }},
  {src:'riccardo-luk-testim.jpg', alt:'Riccardo L.', testi:{
    title:'"Un metodo sostenibile."',
    quote:'"Seguire il programma di Dave mi ha permesso di raggiungere risultati mai visti prima — e insperati, visto che non sono più un ragazzino — ma soprattutto mi ha insegnato un metodo sostenibile che ho fatto mio. Di questo non finirò mai di ringraziarti."',
    name:'Riccardo L.'
  }}
];

export default function ResultsStrip() {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [swipe, setSwipe] = useState(false);

  // Al primo tocco la striscia si ferma dov'è e diventa scorribile col dito.
  const onTouchStart = () => {
    const o = outer.current;
    const t = track.current;
    if (swipe || !o || !t) return;
    const x = new DOMMatrixReadOnly(getComputedStyle(t).transform).m41;
    o.classList.add("is-swipe");
    t.style.animation = "none";
    o.scrollLeft = -x;
    setSwipe(true);
  };

  return (
    <section className="rs ch-light">
      <style>{`
        .rs{padding:64px 0;overflow:hidden}
        .rs h2{margin-bottom:32px}
        .rs-outer{overflow:hidden;width:100%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)}
        .rs-outer.is-swipe{overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none}
        .rs-outer.is-swipe::-webkit-scrollbar{display:none}
        .rs-track{display:flex;gap:16px;width:max-content;animation:rsMarq 48s linear infinite}
        .rs-track:hover{animation-play-state:paused}
        .rs-item{display:flex;flex-direction:column;gap:10px;flex-shrink:0}
        .rs-img{width:374px;height:396px;object-fit:cover;border-radius:20px;display:block;background:rgba(255,255,255,0.05)}
        .rs-cap{max-width:374px;font-size:14px;line-height:1.6;padding:18px 20px;border-radius:16px;background:rgba(0,190,219,0.10);border:1px solid rgba(0,190,219,0.35);color:rgba(255,255,255,0.85);flex:1}
        .rs-cap b{color:var(--accent)}
        .rs-stars{color:var(--accent);letter-spacing:2px}
        @keyframes rsMarq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @media(max-width:768px){.rs{padding:48px 0}.rs-img{width:253px;height:264px}.rs-cap{max-width:253px;font-size:13px;padding:14px 16px}}
        @media(prefers-reduced-motion:reduce){.rs-track{animation:none}.rs-outer{overflow-x:auto}}
      `}</style>
      <h2 className="ch-section-title">Cosa dicono <em>i clienti</em></h2>
      <div className="rs-outer" ref={outer} onTouchStart={onTouchStart}>
        <div className="rs-track" ref={track}>
          {[...FOTO, ...FOTO].map((f, i) => (
            // La seconda metà ripete la prima per far girare la striscia.
            <div className="rs-item" key={i} aria-hidden={i >= FOTO.length}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="rs-img" src={R2 + f.src} alt={f.alt} loading="lazy" width={374} height={396} />
              <p className="rs-cap">
                <span className="rs-stars">★★★★★</span>
                <br />
                <b>{f.testi.title}</b>
                <br /><br />
                {f.testi.quote}
                <br /><br />
                <b>{f.testi.name}</b>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
