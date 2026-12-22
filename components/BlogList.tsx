"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import Fuse from "fuse.js";
import type { PostMeta } from "@/lib/posts";
import piuLetti from "@/lib/piu-letti.json";

// "Più letti": classifica da Search Console (clic, poi impressioni), aggiornata ogni lunedì
// da strumenti/aggiorna_piu_letti.py nella cartella DAVE CLAUDE.
const PIU_LETTI = "Più letti";
const CATEGORIE = [PIU_LETTI, "Tutti", "Allenamento", "Nutrizione", "Dimagrimento", "Longevità", "Testosterone"];

export default function BlogList({ posts }: { posts: PostMeta[] }) {
  const [cat, setCat] = useState(PIU_LETTI);
  const [query, setQuery] = useState("");

  const fuse = useMemo(
    () => new Fuse(posts, { keys: ["title", "excerpt", "category"], threshold: 0.35 }),
    [posts]
  );

  const bySearch = query.trim()
    ? fuse.search(query.trim()).map((r) => r.item)
    : posts;

  const searching = query.trim() !== "";
  // Google vedeva solo i 12 "Più letti": gli altri articoli comparivano dopo un
  // clic, che lui non fa. L'elenco completo sta sotto, sempre nell'HTML.
  const perCategoria = useMemo(() => {
    const gruppi = new Map<string, PostMeta[]>();
    for (const p of posts) {
      const nome = p.category || "Altri articoli";
      gruppi.set(nome, [...(gruppi.get(nome) ?? []), p]);
    }
    return [...gruppi];
  }, [posts]);

  const filtered =
    cat === PIU_LETTI
      ? searching
        ? bySearch
        : piuLetti.slugs
            .map((slug) => posts.find((p) => p.slug === slug))
            .filter((p): p is PostMeta => Boolean(p))
      : cat === "Tutti"
        ? bySearch
        : bySearch.filter((p) => p.category === cat);

  return (
    <>
      {/* Search bar */}
      <div className="mb-6">
        <input
          type="search"
          aria-label="Cerca nel blog"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cerca nel blog..."
          className="w-full bg-[#0a0a12] text-white placeholder-[#777] border-2 border-[#00BEDB99] focus:border-[#00BEDB] focus:outline-none rounded-xl px-5 py-3 text-sm transition-colors duration-200"
        />
      </div>

      {/* Filtri categoria */}
      <div className="flex flex-wrap gap-2 mb-4 pt-2">
        {CATEGORIE.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`text-[11px] font-semibold tracking-wider uppercase px-4 py-2 rounded-full transition-all duration-200 ${
              cat === c
                ? "bg-[#00BEDB] text-black"
                : "bg-[#00BEDB0D] text-[#00BEDB] border border-[#00BEDB55] hover:bg-[#00BEDB22] hover:border-[#00BEDB]"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Griglia articoli */}
      {filtered.length === 0 ? (
        <p className="text-[#a0a0a0] text-center py-16">Nessun articolo trovato.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col bg-[#F5F1EB] border border-[#e0dbd3] rounded-[20px] overflow-hidden hover:border-[#00BEDB] hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative w-full aspect-[2/1] sm:aspect-[16/9] bg-[#111] overflow-hidden">
                {post.image ? (
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#111] to-[#0a0a0a] flex items-center justify-center">
                    <span className="font-serif text-4xl text-[#222]">DG</span>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-2 p-3 sm:p-5 flex-1">
                {post.category && (
                  <span className="text-[9px] font-semibold tracking-wider uppercase text-[#00BEDB] bg-[#00BEDB0f] border border-[#00BEDB22] px-2 py-0.5 rounded-full w-fit">
                    {post.category}
                  </span>
                )}
                <h2 className="font-serif font-semibold text-lg text-[#0a0a12] leading-snug group-hover:text-[#00BEDB] transition-colors duration-200 flex-1">
                  {post.title}
                </h2>
                {post.excerpt && (
                  <p className="text-[#5a5a5a] text-sm leading-relaxed line-clamp-2">{post.excerpt}</p>
                )}
                <div className="flex items-center gap-2 text-[#6b6b6b] text-xs">
                  <time>{new Date(post.date).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" })}</time>
                  <span>·</span>
                  <span>{post.readingTime} min</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      <details className="mt-14 border-t border-[#1f1f1f] pt-8">
        <summary className="cursor-pointer font-serif text-xl text-white">
          Tutti gli articoli, dalla A alla Z ({posts.length})
        </summary>
        <div className="mt-6 grid gap-8 sm:grid-cols-2">
          {perCategoria.map(([nome, articoli]) => (
            <div key={nome}>
              <h2 className="text-xs font-semibold tracking-wider uppercase text-[#00BEDB] mb-3">{nome}</h2>
              <ul className="space-y-2">
                {[...articoli]
                  .sort((a, b) => a.title.localeCompare(b.title, "it"))
                  .map((p) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}`} prefetch={false} className="text-sm text-[#d0d0d0] hover:text-[#00BEDB]">
                        {p.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </details>
    </>
  );
}
