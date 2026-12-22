"use client";

import { CONSENT_REOPEN_EVENT } from "@/lib/consent";

// Riapre il banner cookie per cambiare o revocare la scelta. L'informativa
// promette questo link in fondo a ogni pagina: se fai un piè di pagina nuovo,
// mettilo. Senza className prende l'aspetto dei link che ha intorno.
export default function CookiePrefsLink({
  className,
  testo = "Preferenze cookie",
}: {
  className?: string;
  testo?: string;
}) {
  return (
    <button
      type="button"
      className={className}
      style={className ? undefined : { font: "inherit", color: "inherit", background: "none", border: 0, padding: 0, cursor: "pointer" }}
      onClick={() => window.dispatchEvent(new Event(CONSENT_REOPEN_EVENT))}
    >
      {testo}
    </button>
  );
}
