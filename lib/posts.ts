import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { slugifyHeading } from "@/lib/locales";

const POSTS_DIR = path.join(process.cwd(), "content/blog");

// Articoli in spagnolo: cartella separata, così non entrano mai nell'elenco
// del blog italiano, nei correlati né nella sua sitemap. Vedi
// references/regole_sito_multilingua.md (regola 11).
export const ES_POSTS_DIR = path.join(process.cwd(), "content/es");
export const PT_POSTS_DIR = path.join(process.cwd(), "content/pt");
export const EN_POSTS_DIR = path.join(process.cwd(), "content/en");

/** Cartella dei .mdx di una lingua straniera (vedi lib/locales.ts) */
// Mappa fissa e non path.join(process.cwd(), variabile): un percorso dinamico
// fa tracciare alla build l'intero progetto (avviso "NFT list").
const FOREIGN_DIRS: Record<string, string> = {
  "content/es": ES_POSTS_DIR, "content/pt": PT_POSTS_DIR, "content/en": EN_POSTS_DIR,
};
export const postsDirFor = (locale: { contentDir: string }) => FOREIGN_DIRS[locale.contentDir];

export type FaqItem = { question: string; answer: string };

export type Post = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image: string | null;
  /** true se la copertina è generata con AI: sotto l'autore compare la dicitura (AI Act art. 50) */
  imageAi?: boolean;
  published: boolean;
  content: string;
  readingTime: number;
  toc: { id: string; text: string }[];
  faq: FaqItem[];
  /** Solo articoli in lingua straniera: il layout radice ha keywords in italiano */
  keywords?: string[];
};

export type PostMeta = Omit<Post, "content" | "toc" | "faq">;

function getFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));
}

type File = { data: Record<string, unknown>; content: string };

/** Legge un .mdx. Se l'intestazione è rotta, o manca il titolo o la data, l'articolo
 *  si salta con un avviso: prima faceva fallire tutta la build, e il sito restava
 *  fermo alla versione vecchia finché qualcuno non se ne accorgeva. */
function leggiFile(filePath: string): File | null {
  const nome = path.basename(filePath);
  try {
    // Le opzioni {} spengono la cache di gray-matter, che dopo un errore
    // restituirebbe lo stesso file come se fosse vuoto ma valido.
    const { data, content } = matter(fs.readFileSync(filePath, "utf-8"), {});
    if (!data.title) throw new Error("manca il titolo");
    if (!data.date || Number.isNaN(new Date(String(data.date)).getTime())) throw new Error("manca la data, o non è una data");
    return { data, content };
  } catch (e) {
    console.warn(`⚠️ ARTICOLO SALTATO: ${nome} — ${e instanceof Error ? e.message.split("\n")[0] : e}`);
    return null;
  }
}

function isPublished(data: Record<string, unknown>): boolean {
  if (data.published === false) return false;
  if (data.date) {
    const postDate = new Date(String(data.date));
    const today = new Date();
    // Compare dates only (strip time) so UTC offset doesn't block same-day articles
    postDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    if (postDate > today) return false;
  }
  return true;
}

/** Calcola minuti di lettura (200 parole/min) */
export function calcReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

/** Estrae H2 dal contenuto MDX per il sommario.
 *  Esclude gli H2 dentro <div className="succo-box"> (non vanno nel TOC). */
export function extractToc(content: string): { id: string; text: string }[] {
  // Rimuove i blocchi succo-box prima di cercare gli H2
  const stripped = content.replace(/<div[^>]*className="succo-box"[^>]*>[\s\S]*?<\/div>/g, "");
  const matches = stripped.matchAll(/^## (.+)$/gm);
  return Array.from(matches).map((m) => {
    const text = m[1].replace(/\*\*/g, "").replace(/[_`]/g, "").trim();
    return { id: slugifyHeading(text), text };
  });
}

const testo = (v: unknown) => (v === undefined || v === null ? "" : String(v));

function metaDi(slug: string, { data, content }: File): PostMeta {
  return {
    slug,
    title: testo(data.title),
    date: testo(data.date),
    category: testo(data.category),
    excerpt: testo(data.excerpt),
    image: testo(data.image) || null,
    imageAi: data.imageAi === true,
    published: isPublished(data),
    readingTime: calcReadingTime(content),
  };
}

export function getAllPosts(dir: string = POSTS_DIR): PostMeta[] {
  return getFiles(dir)
    .flatMap((nome) => {
      // Senza turbopackIgnore la build impacchetta tutto il progetto (public
      // compresa) con ogni pagina. Gli articoli entrano da next.config.ts.
      const file = leggiFile(path.join(/*turbopackIgnore: true*/ dir, nome));
      return file ? [metaDi(nome.replace(/\.mdx$/, ""), file)] : [];
    })
    .filter((p) => p.published)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getAllSlugs(dir: string = POSTS_DIR): string[] {
  return getAllPosts(dir).map((p) => p.slug);
}

export function getPostBySlug(slug: string, dir: string = POSTS_DIR): Post | null {
  const filePath = path.join(/*turbopackIgnore: true*/ dir, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const file = leggiFile(filePath);
  if (!file || !isPublished(file.data)) return null;
  const { data, content } = file;
  return {
    ...metaDi(slug, file),
    content,
    toc: extractToc(content),
    faq: extractFaq(content),
    ...(Array.isArray(data.keywords) ? { keywords: data.keywords.map(String) } : {}),
  };
}

/** Estrae coppie domanda/risposta dalla sezione FAQ dell'articolo.
 *  Cerca un H2 contenente "FAQ", "Domande Frequenti" o (articoli spagnoli)
 *  "Preguntas frecuentes" / "Perguntas frequentes" / "Frequently Asked Questions", poi raccoglie ### titolo + paragrafo. */
export function extractFaq(content: string): FaqItem[] {
  const faqMatch =
    content.match(/^## .*(FAQ|Domande Frequenti|Preguntas frecuentes|Perguntas frequentes|Frequently Asked Questions).*/im) ??
    // Articoli vecchi senza una sezione FAQ vera e propria
    content.match(/^## .*Domande che la Gente Fa.*/im);
  if (!faqMatch || faqMatch.index === undefined) return [];
  const faqSection = content.slice(faqMatch.index);
  const items: FaqItem[] = [];
  const regex = /^### (.+)\n+([\s\S]+?)(?=\n###|\n##|$)/gm;
  let match;
  while ((match = regex.exec(faqSection)) !== null) {
    const question = match[1].trim();
    // Testo semplice: Google legge questa risposta, non il markdown.
    const answer = match[2]
      .trim()
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/\*\*|`/g, "")
      .replace(/(^|\s)[*_](\S(?:[^*_\n]*\S)?)[*_](?=[\s.,;:!?)]|$)/g, "$1$2")
      .replace(/\n+/g, " ");
    if (question && answer) items.push({ question, answer });
  }
  return items;
}

/** Divide il contenuto in succo (prima parte) e corpo (resto).
 *  Il succo è il blocco <div className="succo-box">...</div> iniziale. */
export function splitContent(content: string): { succo: string; body: string } {
  if (!content.trimStart().startsWith("<div")) {
    return { succo: "", body: content };
  }
  // Trova la chiusura del div esterno tenendo conto dei div annidati
  let depth = 0;
  let i = 0;
  while (i < content.length) {
    if (content.startsWith("<div", i)) {
      depth++;
      i += 4;
    } else if (content.startsWith("</div>", i)) {
      depth--;
      if (depth === 0) {
        const succo = content.slice(0, i + 6).trim();
        const body = content.slice(i + 6).trim();
        return { succo, body };
      }
      i += 6;
    } else {
      i++;
    }
  }
  return { succo: "", body: content };
}

/** Articoli correlati: stessa categoria, escluso quello corrente */
export function getRelatedPosts(slug: string, category: string, limit = 3): PostMeta[] {
  return getAllPosts()
    .filter((p) => p.slug !== slug && p.category === category)
    .slice(0, limit);
}
