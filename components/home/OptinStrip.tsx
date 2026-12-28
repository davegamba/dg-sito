import { SchedaStartCta } from "@/components/SchedaStartCta";

export default function OptinStrip() {
  return (
    <section className="py-12 sm:py-16" style={{ background: "radial-gradient(120% 90% at 88% 100%, rgba(0,190,219,0.22) 0%, rgba(0,190,219,0.06) 38%, transparent 68%), #0b1216", borderTop: "1px solid rgba(0,190,219,0.15)" }}>
      <div className="max-w-xl mx-auto px-4 sm:px-6">
        <SchedaStartCta da="sito-home-fondo" />
      </div>
    </section>
  );
}
