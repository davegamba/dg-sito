"use client";

// Contatore visite, senza cookie. Gemello di dgclub/visite.js: se cambia uno,
// cambia l'altro. SQL in dgclub-setup/sql/visite.sql
// Per non contare il proprio browser: apri una pagina con ?nocount=1
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const KEY = "sb_publishable_4WlxUEDHRnR0BGxCViP4NA_QVYLUwtg";
const URL_RPC = "https://nkojjrvndjyivsjvrqds.supabase.co/rest/v1/rpc/conta_visita";

export default function VisitCounter() {
  const pathname = usePathname();
  const ultima = useRef("");

  useEffect(() => {
    if (ultima.current === pathname) return;
    const interna = ultima.current !== "";
    ultima.current = pathname;
    try {
      const q = new URLSearchParams(window.location.search);
      if (q.get("nocount") === "1") localStorage.setItem("dg_no_count", "1");
      if (navigator.webdriver || window !== window.top || localStorage.getItem("dg_no_count")) return;
      let rif = "";
      // Dopo il primo caricamento document.referrer resta quello d'ingresso:
      // i passaggi successivi sono navigazione interna.
      if (interna) rif = window.location.hostname;
      else if (document.referrer) rif = new URL(document.referrer).hostname;
      fetch(URL_RPC, {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json", apikey: KEY },
        body: JSON.stringify({
          p_pagina: pathname,
          p_rif: rif,
          p_src: q.get("src") ?? "",
          p_medium: q.get("utm_medium") ?? "",
          p_usrc: q.get("utm_source") ?? "",
          p_ad: q.get("utm_content") ?? "",
          p_clic: q.get("gclid") ? "g" : q.get("fbclid") ? "fb" : "",
        }),
      }).catch(() => {});
    } catch {}
  }, [pathname]);

  return null;
}
