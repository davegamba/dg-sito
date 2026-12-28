"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { schedaStart } from "@/lib/scheda-start";

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(ease * target).toLocaleString("it-IT"));
      if (progress < 1) requestAnimationFrame(tick);
      else setDisplay(target.toLocaleString("it-IT"));
    };
    requestAnimationFrame(tick);
  }, [inView, target]);

  return <span ref={ref}>{display}{suffix}</span>;
}

export default function Hero() {
  return (
    <section className="relative flex flex-col overflow-hidden" style={{ background: "#080C0F" }}>

      <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center lg:min-h-[760px] pt-28 sm:pt-32 lg:pt-24">

        {/* TESTO */}
        <div className="relative z-10 flex flex-col items-start text-left lg:w-[56%] lg:pb-28">
          <div className="flex items-center gap-3 mb-6">
            <span className="block w-1 h-5 rounded-sm bg-[#00BEDB]" />
            <span className="text-white/80 text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase">
              Dave Gamba · Coach fitness da oltre 15 anni
            </span>
          </div>

          <h1 className="font-serif text-white" style={{ fontSize: "clamp(2.1rem, 4.4vw, 3.7rem)", lineHeight: 1.08, fontWeight: 600 }}>
            Un fisico atletico, asciutto e scolpito.{" "}
            <span style={{ color: "#00BEDB" }}>In meno di mezz&apos;ora al giorno.</span>
          </h1>

          <p className="text-[#cccccc] text-lg sm:text-xl leading-snug max-w-xl font-light mt-6">
            Il metodo Breve-Intenso-Mirato, per allenarti in modo semplice e costante.
          </p>

          {/* CTA Quiz */}
          <style>{`
            @keyframes shimmer-sweep {
              0% { transform: translateX(-150%) skewX(-15deg); }
              100% { transform: translateX(350%) skewX(-15deg); }
            }
            .btn-quiz-hero {
              position: relative;
              overflow: hidden;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              gap: 8px;
              background: linear-gradient(135deg, #00BEDB 0%, #00A3CF 55%, #0077CC 100%);
              color: #fff;
              font-weight: 700;
              font-size: 1rem;
              letter-spacing: 0.04em;
              border-radius: 14px;
              padding: 18px 40px;
              text-decoration: none;
              transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease;
              box-shadow: 0 4px 18px rgba(0,190,219,0.25);
            }
            .btn-quiz-hero:hover {
              transform: translateY(-4px) scale(1.03);
              box-shadow: 0 16px 40px rgba(0,119,204,0.45), 0 6px 16px rgba(0,190,219,0.35);
            }
            .btn-quiz-hero:active {
              transform: translateY(-1px) scale(0.98);
              box-shadow: 0 4px 12px rgba(0,190,219,0.3);
            }
            .btn-quiz-hero::after {
              content: '';
              position: absolute;
              top: 0; left: 0;
              width: 35%;
              height: 100%;
              background: linear-gradient(90deg, transparent, rgba(255,255,255,0.28), transparent);
              transform: translateX(-150%) skewX(-15deg);
            }
            .btn-quiz-hero:hover::after {
              animation: shimmer-sweep 0.65s ease forwards;
            }
            .hero-link-secondario {
              color: #fff;
              font-weight: 600;
              font-size: 0.95rem;
              text-decoration: none;
              padding-bottom: 3px;
              border-bottom: 2px solid #00BEDB;
              transition: color 0.2s ease;
            }
            .hero-link-secondario:hover { color: #00BEDB; }
          `}</style>
          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8 w-full sm:w-auto">
            <a href={schedaStart("sito-home-alto")} className="btn-quiz-hero">
              Ricevi la Scheda Start <ArrowRight size={18} />
            </a>
            <a href="https://club.davegamba.com/entra-nel-club" className="hero-link-secondario self-start sm:self-auto">
              Entra nel DG Athletic Club
            </a>
          </div>
          <p className="text-white/40 text-xs tracking-wide mt-4">Scheda Start: gratis, senza carta</p>
        </div>

      </div>

      {/* FOTO: intera, non ritagliata. Su desktop occupa la destra e il lato sinistro sfuma dal nero */}
      <div className="relative lg:absolute lg:inset-y-0 lg:right-0 lg:w-[64%] h-[480px] sm:h-[560px] lg:h-auto pointer-events-none -mt-6 lg:mt-0">
        <Image
          src="https://pub-7d3698aed8524dc8aa7cc9808575f501.r2.dev/affondo-dave-intera.jpg"
          alt="Dave Gamba, coach fitness, in affondo"
          fill
          sizes="(max-width: 1024px) 100vw, 64vw"
          className="object-cover"
          style={{ objectPosition: "50% 18%" }}
          loading="eager"
          fetchPriority="high"
        />
        {/* Sfumatura da nero a immagine: a sinistra (desktop) e in alto (telefono) */}
        <div
          aria-hidden
          className="absolute inset-0 hidden lg:block"
          style={{ background: "linear-gradient(to right, #080C0F 0%, rgba(8,12,15,0.92) 14%, rgba(8,12,15,0.6) 32%, rgba(8,12,15,0.25) 52%, transparent 72%)" }}
        />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-32 lg:hidden"
          style={{ background: "linear-gradient(to bottom, #080C0F 0%, transparent 100%)" }}
        />
      </div>

      {/* Sfumatura che porta la foto nella striscia dei numeri */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 pointer-events-none"
        style={{ background: "linear-gradient(to top, #080C0F 0%, rgba(8,12,15,0.85) 45%, transparent 100%)" }}
      />

      {/* STRISCIA NUMERI */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 pb-8 lg:absolute lg:inset-x-0 lg:bottom-0 lg:left-1/2 lg:-translate-x-1/2">
        <div className="flex items-center gap-5 sm:gap-8">
          <span className="hidden sm:block h-px w-12 bg-white/25" />
          {[
            { target: 15, suffix: "+", label: "Anni di Esperienza" },
            { target: 3000, suffix: "+", label: "Clienti Trasformati" },
          ].map(({ target, suffix, label }, i) => (
            <div key={label} className="flex items-center gap-5 sm:gap-8">
              {i > 0 && <span className="h-10 w-px bg-white/25" />}
              <div>
                <div className="font-serif text-3xl sm:text-4xl text-[#00BEDB] leading-none">
                  <AnimatedNumber target={target} suffix={suffix} />
                </div>
                <div className="text-white/60 text-[10px] sm:text-[11px] uppercase tracking-[0.2em] mt-2">{label}</div>
              </div>
            </div>
          ))}
          <span className="hidden sm:block h-px flex-1 bg-white/25" />
        </div>
      </div>

    </section>
  );
}
