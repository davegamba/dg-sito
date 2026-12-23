"use client";

import { useState, type FormEvent } from "react";
import type { LocaleConfig } from "@/lib/locales";

// Box "lista d'attesa" negli articoli /es e /pt: stesso aspetto della Scheda
// Start italiana (components/SchedaStartCta.tsx), ma con il modulo dentro.
// Le iscrizioni finiscono nella tabella Supabase `lista_espera` (app/api/lista-espera).
// Immagine: la stessa dell'italiano con le scritte degli schermi sfocate,
// perché sulle pagine straniere non deve leggersi niente in italiano.

type Stato = "idle" | "invio" | "ok" | "errore";

export default function LangWaitlistCta({ locale, slug }: { locale: LocaleConfig; slug: string }) {
  const t = locale.t.waitlist;
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");
  const [stato, setStato] = useState<Stato>("idle");

  async function invia(e: FormEvent) {
    e.preventDefault();
    setStato("invio");
    try {
      const res = await fetch("/api/lista-espera", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, lang: locale.code, pagina: slug, hp_riferimento: hp }),
      });
      setStato(res.ok ? "ok" : "errore");
    } catch {
      setStato("errore");
    }
  }

  // Lingua senza lista d'attesa (inglese): nessun box
  if (!t) return null;

  return (
    <div
      className="not-prose my-8 overflow-hidden rounded-[20px]"
      style={{
        background: "linear-gradient(180deg, #0c1a22 0%, #080C0F 100%)",
        border: "1px solid rgba(0,203,219,0.35)",
      }}
    >
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/scheda-start-app-sfocata.webp"
          alt={t.imageAlt}
          width={1176}
          height={602}
          loading="lazy"
          className="block w-full h-auto"
        />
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
          {t.title}
        </p>
        <p style={{ color: "#c9d1d3", fontSize: "1rem", lineHeight: 1.5, margin: "12px auto 0", maxWidth: "30rem" }}>
          {t.text}
        </p>

        {stato === "ok" ? (
          <p role="status" className="mt-6 text-base font-semibold" style={{ color: "#00CBDB" }}>
            {t.ok}
          </p>
        ) : (
          <form onSubmit={invia} className="mx-auto mt-6 flex max-w-md flex-col gap-3">
            {/* Honeypot: invisibile, lo compilano solo i bot */}
            <input
              type="text"
              name="hp_riferimento"
              value={hp}
              onChange={(e) => setHp(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              className="hidden"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.placeholder}
              aria-label={t.placeholder}
              autoComplete="email"
              className="w-full rounded-[14px] border border-white/20 bg-white/10 px-5 py-4 text-base text-white placeholder-white/50 focus:border-[#00CBDB] focus:outline-none"
            />
            <button
              type="submit"
              disabled={stato === "invio"}
              className="inline-flex items-center justify-center rounded-[14px] px-6 py-4 text-base font-bold text-white transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-60"
              style={{
                background: "linear-gradient(135deg, #00CBDB 0%, #00AECF 55%, #0077CC 100%)",
                boxShadow: "0 4px 18px rgba(0,203,219,0.25)",
                letterSpacing: "0.02em",
              }}
            >
              {t.button} →
            </button>
            {stato === "errore" && (
              <p role="alert" className="text-sm" style={{ color: "#F0C040" }}>{t.error}</p>
            )}
            <p className="text-xs leading-relaxed text-white/50">
              {t.consent}{" "}
              <a href="/privacy" lang="it" hrefLang="it" className="underline hover:text-white/70">
                {locale.t.privacy}
              </a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
