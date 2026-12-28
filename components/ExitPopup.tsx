"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X, ArrowRight } from "lucide-react";
import { isForeignPath } from "@/lib/translations";
import { schedaStart } from "@/lib/scheda-start";

const STORAGE_KEY = "dg_exit_popup_seen";
const COOLDOWN_DAYS = 7;

// Pagine dove il pop-up non deve mai comparire.
// "/quiz" copre anche "/quiz-fisico": dentro al quiz il pop-up farebbe perdere
// le risposte già date.
const ESCLUSE = [
  "/links", "/coaching", "/piani-coaching", "/regala-coaching", "/questionario-acquisto",
  "/start-coaching", "/protocollo", "/quiz",
];

// In spagnolo e portoghese no: il popup è in italiano e propone la Scheda Start italiana.
const esclusa = (path: string) => ESCLUSE.some((p) => path.startsWith(p)) || isForeignPath(path);

export default function ExitPopup() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  // Il componente vive nel layout e non si rimonta cambiando pagina: la pagina
  // va guardata nel momento in cui il popup sta per uscire, non solo all'inizio.
  const paginaAttuale = useRef(pathname);
  useEffect(() => {
    paginaAttuale.current = pathname;
  }, [pathname]);

  useEffect(() => {
    // Forza popup se ?popup=1 nell'URL
    const force = new URLSearchParams(window.location.search).get("popup") === "1";

    if (force) {
      // rAF e non setVisible() diretto: settare lo stato in modo sincrono
      // dentro l'effect fa partire un secondo render a cascata prima del paint.
      const id = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(id);
    }

    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const { ts, converted } = JSON.parse(stored);
      if (converted) return;
      if (Date.now() - ts < COOLDOWN_DAYS * 24 * 60 * 60 * 1000) return;
    }

    const isMobile = window.matchMedia("(pointer: coarse)").matches;

    if (!isMobile) {
      // Desktop: exit intent — mouse che esce dalla finestra verso l'alto
      let triggered = false;
      const handleMouseLeave = (e: MouseEvent) => {
        if (triggered || e.clientY > 10 || esclusa(paginaAttuale.current)) return;
        triggered = true;
        setVisible(true);
      };
      document.addEventListener("mouseleave", handleMouseLeave);
      return () => document.removeEventListener("mouseleave", handleMouseLeave);
    } else {
      // Mobile: timer 30s + scroll minimo 25%
      let triggered = false;
      let timerReady = false;
      let scrollReady = false;

      const tryTrigger = () => {
        if (triggered || !timerReady || !scrollReady || esclusa(paginaAttuale.current)) return;
        triggered = true;
        setVisible(true);
      };

      const timer = setTimeout(() => {
        timerReady = true;
        tryTrigger();
      }, 30000);

      const handleScroll = () => {
        const scrolled = window.scrollY / (document.body.scrollHeight - window.innerHeight);
        if (scrolled >= 0.25) {
          scrollReady = true;
          tryTrigger();
        }
      };
      window.addEventListener("scroll", handleScroll, { passive: true });

      return () => {
        clearTimeout(timer);
        window.removeEventListener("scroll", handleScroll);
      };
    }
  }, []);

  const dismiss = (converted = false) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ts: Date.now(), converted }));
    setVisible(false);
  };

  const handleSchedaStart = () => {
    dismiss(true);
    window.location.assign(schedaStart("sito-popup"));
  };

  if (!visible || esclusa(pathname)) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.75)" }}
      onClick={(e) => { if (e.target === e.currentTarget) dismiss(); }}
    >
      {/* Wrapper bordo gradiente ciano→giallo */}
      <div
        className="relative w-full max-w-2xl rounded-2xl p-px"
        style={{ background: "linear-gradient(135deg, #00BEDB 0%, #F0C040 100%)" }}
      >
      <div
        className="relative w-full rounded-2xl p-8 flex flex-col md:flex-row gap-6 md:items-center"
        style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(30,40,50,1) 0%, #080C0F 70%)" }}
      >
        {/* Chiudi */}
        <button
          onClick={() => dismiss()}
          className="absolute top-4 right-4 text-white/30 hover:text-white/70 transition-colors z-10"
          aria-label="Chiudi"
        >
          <X size={18} />
        </button>

        {/* Immagine laterale */}
        <div
          className="w-full md:w-2/5 aspect-square md:aspect-auto md:h-64 rounded-xl shrink-0 order-1 md:order-2 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://pub-7d3698aed8524dc8aa7cc9808575f501.r2.dev/atletico-sbarra-spiaggia.jpg')",
          }}
        />

        {/* Testo */}
        <div className="flex flex-col gap-5 order-2 md:order-1">
          {/* Badge */}
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F0C040] animate-pulse" />
            <span className="text-[#F0C040] text-[10px] font-semibold tracking-[0.2em] uppercase">
              Gratis · Senza carta
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="font-serif text-3xl text-white leading-tight">
              Prima di andare, prendi la tua{" "}
              <span style={{ color: "#F0C040" }}>Scheda Start.</span>
            </h2>
            <p className="text-white/60 text-sm leading-relaxed">
              Allenamenti brevi e intensi, per casa e per palestra. Cominci ad allenarti con me e provi il mio metodo Breve-Intenso-Mirato.
            </p>
          </div>

          <button
            onClick={handleSchedaStart}
            className="flex items-center justify-center gap-2.5 text-white font-bold text-base tracking-wide rounded-2xl px-7 py-4 transition-transform duration-200 hover:scale-[1.03]"
            style={{
              background: "linear-gradient(135deg, #00D6F5 0%, #00BEDB 50%, #0090b8 100%)",
              boxShadow: "0 8px 28px rgba(0,190,219,0.45), inset 0 1px 0 rgba(255,255,255,0.25)",
            }}
          >
            <span style={{ filter: "sepia(1) saturate(5) hue-rotate(5deg)" }}>⚡</span> Ricevi la Scheda
            <ArrowRight size={18} />
          </button>

          <button
            onClick={() => dismiss()}
            className="text-white/25 hover:text-white/50 text-xs text-center transition-colors"
          >
            No grazie, magari un&apos;altra volta
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}
