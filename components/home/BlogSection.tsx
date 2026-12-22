import Image from "next/image";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

const categoryColors: Record<string, string> = {
  Dimagrimento:  "#00BEDB",
  Testosterone:  "#F0C040",
  Allenamento:   "#00BEDB",
  Nutrizione:    "#F0C040",
  Longevità:     "#00BEDB",
  Salute:        "#F0C040",
  Benessere:     "#00BEDB",
};

export default function BlogSection() {
  const articles = getAllPosts()
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 4);

  return (
    <section className="py-12 sm:py-16 gsap-fade" style={{ background: "#101013", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-[#00BEDB] text-xs font-semibold tracking-widest uppercase mb-3 block">
              Approfondisci
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white">
              Tutto quello che devi sapere
            </h2>
          </div>
          <Link
            href="/blog"
            className="text-[#00BEDB] text-sm font-semibold shrink-0 px-4 py-2 rounded-full border border-[#00BEDB] transition-all duration-200 hover:bg-[rgba(0,190,219,0.12)]"
            style={{ background: "rgba(0,190,219,0.07)" }}
          >
            Tutti gli articoli →
          </Link>
        </div>


        {/* Lista articoli reali */}
        <div className="flex flex-col">
          {articles.map((a, i) => (
            <Link
              key={a.slug}
              href={`/blog/${a.slug}`}
              className="flex items-center gap-5 py-3 sm:py-5 border-t border-white/10 hover:border-[#00BEDB] group transition-colors last:border-b"
            >
              {/* Thumbnail */}
              <div className="flex-none w-[60px] h-[60px] sm:w-[80px] sm:h-[80px] rounded-[10px] overflow-hidden bg-[#111] relative shrink-0">
                {a.image ? (
                  <Image src={a.image} alt="" fill sizes="80px" className="object-cover" />
                ) : (
                  <div
                    className="w-full h-full flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg, #1a1a1a 0%, #111 100%)" }}
                  >
                    <span className="font-serif text-2xl text-white/30">{i + 1}</span>
                  </div>
                )}
              </div>

              {/* Testo */}
              <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                <span
                  className="text-[10px] font-bold tracking-widest uppercase"
                  style={{ color: categoryColors[a.category] ?? "#00BEDB" }}
                >
                  {a.category}
                </span>
                <h3 className="font-serif text-lg sm:text-xl text-white leading-snug group-hover:text-[#00BEDB] transition-colors duration-200 line-clamp-2" style={{ fontWeight: 600 }}>
                  {a.title}
                </h3>
              </div>

              {/* Freccia */}
              <span className="text-white/40 group-hover:text-[#00BEDB] transition-colors shrink-0 text-lg">→</span>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
