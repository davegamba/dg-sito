#!/usr/bin/env node
// Controlli automatici su un articolo inglese, DOPO `npx next build`.
// Se un controllo fallisce l'articolo NON si pubblica (exit code 1).
//
// Uso: node scripts/check-en.mjs <slug-inglese>
//
// Gli articoli esistono già come bozze: si lancia il giorno dell'uscita.
// Regole: .claude/skills/articolo-en/SKILL.md

import fs from "node:fs";
import path from "node:path";
import { controlliComuni } from "./controlli-comuni.mjs";

const slug = process.argv[2];
if (!slug) {
  console.error("Uso: node scripts/check-en.mjs <slug-inglese>");
  process.exit(2);
}

const BASE = "https://www.davegamba.com";
const root = process.cwd();
const mdxPath = path.join(root, "content/en", `${slug}.mdx`);
const htmlPath = path.join(root, ".next/server/app/en", `${slug}.html`);
const errors = [];
const warnings = [];
const fail = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

if (!fs.existsSync(mdxPath)) fail(`manca il file ${mdxPath}`);
if (!fs.existsSync(htmlPath)) fail(`manca la pagina compilata ${htmlPath}: la build è stata fatta?`);
if (errors.length) report();

const mdx = fs.readFileSync(mdxPath, "utf8");
const html = fs.readFileSync(htmlPath, "utf8");
controlliComuni({ root, mdx, percorso: `/en/${slug}` }).forEach(fail);

// --- Contenuto (file .mdx) ---
const fm = mdx.match(/^---\n([\s\S]*?)\n---/);
if (!fm) fail("frontmatter mancante");
const excerpt = fm?.[1].match(/^excerpt:\s*["'](.*)["']\s*$/m)?.[1] ?? "";
if (!excerpt) fail("excerpt mancante");
else if (excerpt.length > 160) fail(`excerpt troppo lungo (${excerpt.length} caratteri, massimo 160)`);
if (!/^image:\s*\/images\//m.test(fm?.[1] ?? "")) warn("copertina non impostata o esterna: controlla che non abbia scritte in italiano");

for (const line of mdx.split("\n")) {
  if (/^#{1,3} /.test(line) && line.includes("—")) fail(`trattino lungo in un titolo: ${line}`);
}
if (/\bBIM\b/.test(mdx)) fail('acronimo "BIM" nel testo: il metodo si scrive per esteso');
if (/Breve-Intenso/.test(mdx)) fail('nome del metodo non in inglese: è "Brief-Intense-Targeted"');
if (/\b21[- ]minutes?\b/i.test(mdx)) fail('"21 minutes" nel testo: si scrive "less than 30 minutes a day"');
if (/<(ClubCta|QuizCta|QuizCtaMid|ClubCtaMid|CalcCtaMid|ArticleCta)\b/.test(mdx)) fail("CTA italiana nel testo inglese");
if (/\]\(\/blog\//.test(mdx) || /davegamba\.com\/blog\//.test(mdx)) fail("link verso una pagina italiana (/blog/): i link interni vanno solo verso /en/");
if (!/^## Frequently Asked Questions/m.test(mdx)) fail('manca la sezione "## Frequently Asked Questions"');
if (!/\*\*Level up, Dave\.\*\*/.test(mdx)) fail('manca la firma "Level up, Dave."');
if (!/^## References/m.test(mdx)) fail('manca la sezione "## References"');
const tables = (mdx.match(/^\|.*\|\s*\n\|[-| :]+\|/gm) || []).length;
if (tables < 2) fail(`solo ${tables} tabelle (minimo 2)`);

// Link interni /en/ esistenti
for (const m of mdx.matchAll(/\]\(\/en\/([^)#\s]+)\)/g)) {
  if (!fs.existsSync(path.join(root, "content/en", `${m[1]}.mdx`))) fail(`link a /en/${m[1]} che non esiste`);
}

// Parole italiane tipiche finite nel testo inglese
const ITALIAN = /\b(perché|anche|quindi|allenamento|proteine|grassi|cioè|però|dell'|nella|degli|sono|questo|quello)\b/i;
mdx.split("\n").forEach((l, i) => {
  if (ITALIAN.test(l) && !/^\* \[|doi\.org|fdc\.nal|who\.int/.test(l)) warn(`riga ${i + 1} con parole che sembrano italiane: ${l.slice(0, 90)}`);
});

// --- Pagina compilata (HTML) ---
const url = `${BASE}/en/${slug}`;
if (!html.includes(`<link rel="canonical" href="${url}"/>`)) fail("canonical non punta alla pagina stessa");
if (!html.includes(`hrefLang="en" href="${url}"`)) fail("manca l'hreflang en verso se stessa");
const itHref = html.match(/hrefLang="it" href="([^"]+)"/)?.[1];
if (!itHref) fail("manca l'hreflang it: o la gemella italiana non è ancora uscita, o manca la coppia in lib/gruppi.ts");
if (!/hrefLang="x-default"/.test(html)) fail("manca l'hreflang x-default");
if (!html.includes('<meta property="og:locale" content="en_US"/>')) fail("og:locale non è en_US");
const faqCount = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
  .map((m) => { try { return JSON.parse(m[1]); } catch { return {}; } })
  .find((d) => d["@type"] === "FAQPage")?.mainEntity?.length ?? 0;
if (faqCount < 5) fail(`solo ${faqCount} FAQ nei dati strutturati (minimo 5)`);
const body = html.split("<body")[1] ?? "";
const visible = body.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ");
for (const w of ["Condividi", "Indice", "Scopri", "Fai il quiz", "Potrebbe interessarti", "min di lettura", "Sali di livello"]) {
  if (visible.includes(w)) fail(`testo italiano nella pagina: "${w}"`);
}
if (/href="\/blog[/"]/.test(body)) fail("la pagina contiene link verso /blog");

// I link a bozze ancora nascoste devono essere diventati testo semplice
for (const m of body.matchAll(/href="\/en\/([^"#]+)/g)) {
  if (!fs.existsSync(path.join(root, ".next/server/app/en", `${m[1]}.html`))) fail(`link a una pagina non online: /en/${m[1]}`);
}

// L'italiano gemello deve puntare a questa pagina (hreflang reciproco)
if (itHref) {
  const itSlug = itHref.split("/blog/")[1];
  const itHtml = path.join(root, ".next/server/app/blog", `${itSlug}.html`);
  if (!fs.existsSync(itHtml)) fail(`la gemella italiana ${itSlug} non esiste nella build`);
  else if (!fs.readFileSync(itHtml, "utf8").includes(`hrefLang="en" href="${url}"`)) fail("la gemella italiana non ha l'hreflang di ritorno");
}

// --- Fonti: ogni DOI deve esistere. Il titolo va confrontato a mano con la citazione ---
const dois = [...new Set([...mdx.matchAll(/doi\.org\/([^)\s]+)/g)].map((m) => decodeURIComponent(m[1])))];
if (dois.length === 0) warn("nessun DOI nel testo");
console.log("\nFonti (titolo vero da Crossref: confrontalo con la citazione nel testo):");
for (const doi of dois) {
  try {
    const r = await fetch(`https://api.crossref.org/works/${encodeURIComponent(doi)}`, {
      headers: { "User-Agent": "check-en/1.0" },
    });
    if (!r.ok) { fail(`DOI inesistente: ${doi} (HTTP ${r.status})`); continue; }
    const m = (await r.json()).message;
    console.log(`  ${doi}\n    → ${m.title?.[0]} | ${m.author?.[0]?.family ?? "?"} ${m.issued?.["date-parts"]?.[0]?.[0] ?? ""}`);
  } catch {
    // Senza verifica delle fonti non si pubblica: era un avviso, ma nel cloud
    // la rete bloccata faceva passare l'articolo con zero DOI controllati.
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
