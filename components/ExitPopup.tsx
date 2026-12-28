"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { isForeignPath } from "@/lib/translations";
import { SchedaStartCta } from "@/components/SchedaStartCta";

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

  if (!visible || esclusa(pathname)) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.75)" }}
      onClick={(e) => { if (e.target === e.currentTarget) dismiss(); }}
    >
      <div className="relative w-full max-w-md max-h-full overflow-y-auto">
        <button
          onClick={() => dismiss()}
          className="absolute top-10 right-3 z-10 rounded-full bg-black/50 p-2 text-white/80 hover:text-white transition-colors"
          aria-label="Chiudi"
        >
          <X size={18} />
        </button>
        <SchedaStartCta da="sito-popup" subito onClick={() => dismiss(true)} />
        <button
          onClick={() => dismiss()}
          className="block mx-auto -mt-4 text-white/50 hover:text-white/80 text-xs transition-colors"
        >
          No grazie, magari un&apos;altra volta
        </button>
      </div>
    </div>
  );
}
