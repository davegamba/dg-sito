"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isForeignPath, langOfPath } from "@/lib/locales";
import { CONSENT_KEY, CONSENT_AT_KEY, CONSENT_EVENT, CONSENT_REOPEN_EVENT, GA_ID, PIXEL_ID, cancellaCookieTracciamento, readConsent } from "@/lib/consent";

let caricato = false;

function loadTracking() {
  // Guardia: il banner puo' montarsi piu' volte durante la navigazione
  // client-side, e caricare il Pixel due volte raddoppia i PageView.
  if (caricato) return;
  caricato = true;

  // Google Analytics
  const gaScript = document.createElement("script");
  gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  gaScript.async = true;
  document.head.appendChild(gaScript);

  const gaInit = document.createElement("script");
  gaInit.innerHTML = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA_ID}');
  `;
  document.head.appendChild(gaInit);

  // Meta Pixel
  const pixelScript = document.createElement("script");
  pixelScript.innerHTML = `
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '${PIXEL_ID}');
    fbq('track', 'PageView');
  `;
  document.head.appendChild(pixelScript);

  // Sveglia le pagine che aspettano il consenso per mandare i loro eventi
  // (ViewContent su /coaching, ecc.)
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

const STANDALONE_PAGES = ["/links"];

const TESTI = {
  it: {
    testo: "Questo sito usa cookie tecnici e di profilazione (Meta Pixel, Google Analytics) per migliorare l'esperienza e mostrare contenuti pertinenti.",
    privacy: "Privacy policy",
    rifiuta: "Solo essenziali",
    accetta: "Accetta tutti",
  },
  es: {
    testo: "Este sitio usa cookies técnicas y de perfilado (Meta Pixel, Google Analytics) para mejorar la experiencia y mostrar contenidos relevantes.",
    privacy: "Política de privacidad (en italiano)",
    rifiuta: "Solo las esenciales",
    accetta: "Aceptar todas",
  },
  pt: {
    testo: "Este site usa cookies técnicos e de perfil (Meta Pixel, Google Analytics) para melhorar a experiência e mostrar conteúdos relevantes.",
    privacy: "Política de privacidade (em italiano)",
    rifiuta: "Só os essenciais",
    accetta: "Aceitar todos",
  },
  en: {
    testo: "This site uses technical and profiling cookies (Meta Pixel, Google Analytics) to improve your experience and show relevant content.",
    privacy: "Privacy policy (in Italian)",
    rifiuta: "Essential only",
    accetta: "Accept all",
  },
};

// Il consenso vive in localStorage, che sul server non esiste. useSyncExternalStore
// legge il valore reale al primo render client e "" durante l'SSR, senza il
// setState-dentro-effect che causava un render a cascata (e il lampo del banner).
function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(CONSENT_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(CONSENT_EVENT, cb);
  };
}

export default function CookieBanner() {
  const pathname = usePathname();
  const [scelto, setScelto] = useState(false);
  // Riaperto dal link "Preferenze cookie" nel footer
  const [riaperto, setRiaperto] = useState(false);

  useEffect(() => {
    const open = () => setRiaperto(true);
    window.addEventListener(CONSENT_REOPEN_EVENT, open);
    return () => window.removeEventListener(CONSENT_REOPEN_EVENT, open);
  }, []);

  const consent = useSyncExternalStore(
    subscribe,
    () => readConsent(),
    () => "" // snapshot server: nessun consenso noto
  );

  useEffect(() => {
    if (consent === "accepted") loadTracking();
  }, [consent]);

  function accept() {
    localStorage.setItem(CONSENT_KEY, "accepted");
    localStorage.setItem(CONSENT_AT_KEY, String(Date.now()));
    setScelto(true);
    setRiaperto(false);
    loadTracking();
  }

  function reject() {
    const eraAccettato = consent === "accepted";
    localStorage.setItem(CONSENT_KEY, "rejected");
    localStorage.setItem(CONSENT_AT_KEY, String(Date.now()));
    setScelto(true);
    setRiaperto(false);
    cancellaCookieTracciamento();
    // Gli script già caricati restano in memoria finché la pagina non si ricarica
    if (eraAccettato) window.location.reload();
  }

  // Il banner si vede solo se non c'è ancora una scelta e non siamo su una
  // pagina standalone (/links, che è un funnel a sé e non traccia).
  const visible =
    riaperto ||
    (!scelto &&
      consent === "" &&
      !STANDALONE_PAGES.includes(pathname) &&
      // Pagine in spagnolo: il banner e la privacy sono in italiano, e un
      // visitatore deve capire cosa accetta. Senza banner non c'è consenso,
      // quindi lì non parte nessun tracciamento (salvo chi aveva già
      // accettato sul sito italiano).
      !isForeignPath(pathname));

  if (!visible) return null;

  const t = TESTI[langOfPath(pathname) ?? "it"];

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        background: "rgba(8,12,15,0.97)",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        padding: "14px 20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        flexWrap: "wrap",
        backdropFilter: "blur(8px)",
      }}
    >
      <p style={{ color: "#aaa", fontSize: "13px", margin: 0, lineHeight: 1.5, flex: "1 1 280px", maxWidth: 600 }}>
        {t.testo}{" "}
        <Link href="/privacy" style={{ color: "#00BEDB", textDecoration: "underline" }}>
          {t.privacy}
        </Link>
      </p>
      <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
        <button
          onClick={reject}
          style={{
            background: "#00BEDB",
            border: "none",
            color: "#000",
            fontWeight: 700,
            fontSize: "12px",
            padding: "7px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          {t.rifiuta}
        </button>
        <button
          onClick={accept}
          style={{
            background: "#00BEDB",
            border: "none",
            color: "#000",
            fontWeight: 700,
            fontSize: "12px",
            padding: "7px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          {t.accetta}
        </button>
      </div>
    </div>
  );
}
