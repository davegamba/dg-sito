#!/usr/bin/env node
// Controlli automatici su un articolo italiano della coda alimenti, DOPO `npx next build`.
// Se un controllo fallisce l'articolo NON si pubblica (exit code 1).
//
// Uso: node scripts/check-alimento.mjs <slug> [--bozza] [--no-hub]
//   --bozza   articolo scritto in anticipo (piano del 22/12/2026): non controlla la
//             riga nella pagina hub, che si aggiunge solo il giorno dell'uscita, né
//             `published` (per la prova la bozza è visibile solo sul Mac, poi torna
//             `published: false` prima del commit: vedi docs/scrivi-bozza.md)
//   --no-hub  articolo che non parla di un alimento (integratori, allenamento, dieta):
//             niente riga "→ Tutti gli alimenti" e niente pagina hub
//
// Usato dalla routine di pubblicazione (skill articolo-alimento) e dalla routine
// che scrive le bozze (docs/scrivi-bozza.md).
// Regole: .claude/skills/articolo-alimento/SKILL.md

import fs from "node:fs";
import path from "node:path";
import { controlliComuni } from "./controlli-comuni.mjs";

const args = process.argv.slice(2);
const slug = args.find((a) => !a.startsWith("--"));
const BOZZA = args.includes("--bozza");
const NO_HUB = args.includes("--no-hub");
if (!slug) {
  console.error("Uso: node scripts/check-alimento.mjs <slug> [--bozza] [--no-hub]");
  process.exit(2);
}

const BASE = "https://www.davegamba.com";
const HUB = "alimenti-fanno-male-o-ingrassare";
const root = process.cwd();
const mdxPath = path.join(root, "content/blog", `${slug}.mdx`);
const htmlPath = path.join(root, ".next/server/app/blog", `${slug}.html`);
const hubPath = path.join(root, "content/blog", `${HUB}.mdx`);
const errors = [];
const warnings = [];
const fail = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

if (!fs.existsSync(mdxPath)) fail(`manca il file ${mdxPath}`);
if (!fs.existsSync(htmlPath)) fail(`manca la pagina compilata ${htmlPath}: la build è stata fatta?`);
if (errors.length) report();

const mdx = fs.readFileSync(mdxPath, "utf8");
const html = fs.readFileSync(htmlPath, "utf8");
controlliComuni({ root, mdx, percorso: `/blog/${slug}` }).forEach(fail);
const hub = fs.readFileSync(hubPath, "utf8");

// --- Frontmatter ---
const fm = mdx.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
if (!fm) fail("frontmatter mancante");
const field = (k) => (fm.match(new RegExp(`^${k}:\\s*(.+)$`, "m"))?.[1] ?? "").trim().replace(/^["'](.*)["']$/, "$1");
const title = field("title");
const excerpt = field("excerpt");
if (!title) fail("title mancante");
if (title.includes("—") || title.includes(" - ")) fail(`trattino nel titolo (usa i due punti): ${title}`);
if (!excerpt) fail("excerpt mancante");
else if (excerpt.length > 155) fail(`excerpt troppo lungo (${excerpt.length} caratteri, massimo 155)`);
const image = fm.match(/^image:\s*(\S+)/m)?.[1] ?? "";
if (!image.startsWith("/images/blog/")) fail("copertina mancante o esterna");
else if (!fs.existsSync(path.join(root, "public", image))) fail(`il file della copertina non esiste: public${image}`);
if (!/^imageAi:\s*true/m.test(fm)) fail("manca imageAi: true (copertina generata con AI)");
if (!BOZZA && !/^published:\s*true/m.test(fm)) fail("published non è true");
if (!NO_HUB && !/^category:\s*Nutrizione/m.test(fm)) warn("categoria diversa da Nutrizione");

// --- Contenuto ---
for (const line of mdx.split("\n")) {
  if (/^#{1,3} /.test(line) && line.includes("—")) fail(`trattino lungo in un titolo: ${line}`);
}
if (/\bBIM\b/.test(mdx)) fail('acronimo "BIM": il metodo si scrive per esteso (Breve-Intenso-Mirato)');
if (/21 minuti/.test(mdx)) fail('"21 minuti" nel testo: per il Club si dice "meno di mezz\'ora al giorno"');
if (!/succo-box/.test(mdx)) fail('manca il box "Il Succo della Guida"');
if (!/^> /m.test(mdx) && !/^## .*Risposta Diretta/m.test(mdx)) fail("manca la risposta diretta (sezione \"Risposta Diretta\" o blockquote)");
if (!/^## Le Domande che la Gente Fa su Google/m.test(mdx)) fail('manca la sezione "## Le Domande che la Gente Fa su Google"');
if (!/Punto di Frizione/i.test(mdx)) fail('manca la sezione "Punto di Frizione"');
if (!/^## FAQ/m.test(mdx)) fail('manca la sezione "## FAQ: Domande Frequenti"');
if (!/^## Riferimenti Scientifici/m.test(mdx)) fail('manca "## Riferimenti Scientifici"');
if (!/\*\*Sali di livello,\*\*/.test(mdx) || !/\*\*Dave\.\*\*/.test(mdx)) fail('manca la firma "Sali di livello, Dave."');
if (!/<ClubCta \/>/.test(mdx)) fail("manca <ClubCta />");
if (!NO_HUB && !mdx.includes(`](/blog/${HUB})`)) fail('manca la riga "→ Tutti gli alimenti:" verso la pagina hub');
const tables = (mdx.match(/^\|.*\|\s*\n\|[-| :]+\|/gm) || []).length;
if (tables < 2) fail(`solo ${tables} tabelle (minimo 2)`);
const lists = (mdx.match(/(^|\n)\n(\s*[-*] |\d+\. )/g) || []).length;
if (lists < 3) warn(`poche liste (${lists}), il minimo è 3`);

// Link interni /blog/: devono esistere ED essere già pubblicati (mai link verso bozze)
const oggi = new Date(); oggi.setHours(0, 0, 0, 0);
for (const m of mdx.matchAll(/\]\(\/blog\/([^)#\s]+)/g)) {
  const t = path.join(root, "content/blog", `${m[1]}.mdx`);
  if (!fs.existsSync(t)) { fail(`link a /blog/${m[1]} che non esiste`); continue; }
  const tfm = fs.readFileSync(t, "utf8").match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "";
  const tdate = tfm.match(/^date:\s*["']?([0-9-]{10})/m)?.[1];
  const nascosto = /^published:\s*false/m.test(tfm) || (tdate && new Date(tdate) > oggi);
  if (nascosto && m[1] !== slug) fail(`link a /blog/${m[1]} che è ancora una bozza o ha una data futura`);
}

// --- Pagina hub aggiornata (solo il giorno dell'uscita, solo per gli alimenti) ---
if (!BOZZA && !NO_HUB) hubCheck();
function hubCheck() {
if (!hub.includes(`](/blog/${slug})`)) fail("la pagina hub non ha il link a questo articolo (tabella e risposta breve)");
const hubTitleN = Number(hub.match(/^title:.*?(\d+) Alimenti/m)?.[1] ?? 0);
const hubRows = (hub.split("## La Tabella")[1]?.split("\n---")[0].match(/^\| \[/gm) || []).length;
if (!hubTitleN) fail('titolo della pagina hub senza "N Alimenti"');
else if (hubTitleN !== hubRows) fail(`il titolo della pagina hub dice ${hubTitleN} alimenti ma la tabella ne ha ${hubRows}`);
}

// --- Pagina compilata (HTML) ---
const url = `${BASE}/blog/${slug}`;
if (!html.includes(`<link rel="canonical" href="${url}"/>`)) fail("canonical non punta alla pagina stessa");
const faqCount = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
  .map((m) => { try { return JSON.parse(m[1]); } catch { return {}; } })
  .find((d) => d["@type"] === "FAQPage")?.mainEntity?.length ?? 0;
if (faqCount < 4) fail(`solo ${faqCount} FAQ nei dati strutturati (minimo 4)`);

// --- Fonti: ogni DOI deve esistere. Il titolo va confrontato a mano con la citazione ---
const dois = [...new Set([...mdx.matchAll(/doi\.org\/([^)\s]+)/g)].map((m) => m[1]))];
if (dois.length < 3) warn(`solo ${dois.length} DOI nel testo`);
console.log("\nFonti (titolo vero da Crossref: confrontalo con la citazione nel testo):");
for (const doi of dois) {
  try {
    const r = await fetch(`https://api.crossref.org/works/${encodeURIComponent(doi)}`, {
      headers: { "User-Agent": "davegamba-check-alimento/1.0" },
    });
    if (!r.ok) { fail(`DOI inesistente: ${doi} (HTTP ${r.status})`); continue; }
    const m = (await r.json()).message;
    console.log(`  ${doi}\n    → ${m.title?.[0]} | ${m.author?.[0]?.family ?? "?"} ${m.issued?.["date-parts"]?.[0]?.[0] ?? ""}`);
  } catch {
    fail(`DOI non verificabile (rete non raggiungibile): ${doi}`);
  }
  await new Promise((r) => setTimeout(r, 400));
}

report();

function report() {
  console.log("");
  for (const w of warnings) console.log(`AVVISO  ${w}`);
  for (const e of errors) console.log(`ERRORE  ${e}`);
  console.log(errors.length ? `\n✗ ${errors.length} errori: NON pubblicare.` : "\n✓ Controlli superati.");
  process.exit(errors.length ? 1 : 0);
}
