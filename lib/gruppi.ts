import { LOCALES, type LangCode } from "@/lib/locales";
import { getAllPosts, getPostBySlug, postsDirFor } from "@/lib/posts";
import { groupFor, type TranslationGroup } from "@/lib/translations";

// Versioni di un articolo davvero online. Solo lato server (legge i file):
// per questo sta fuori da translations.ts, che finisce anche nel browser.
//
// Le 96 bozze inglesi sono già abbinate qui sotto (slug italiano → inglese).
// L'abbinamento vale solo quando l'articolo inglese è pubblicato: far uscire
// una bozza = published: true e data di oggi nel suo .mdx, nient'altro.
const EN: Record<string, string> = {
  "recupero-tra-le-serie": "how-long-to-rest-between-sets",
  "colazione-proteica-cosa-mangiare": "high-protein-breakfast-30-grams",
  "quante-volte-allenarsi-a-settimana": "how-many-days-a-week-to-work-out",
  "quanti-passi-al-giorno": "how-many-steps-a-day-to-lose-weight",
  "testosterone-allenamento-forza": "does-leg-day-increase-testosterone",
  "allenarsi-20-minuti": "is-a-20-minute-workout-enough",
  "porridge-proteico-overnight-oats": "high-protein-overnight-oats",
  "plumcake-proteico": "protein-loaf-cake",
  "sgarro-abbuffata": "cheat-meal-or-binge",
  "camminata-giapponese": "japanese-walking",
  "camminare-per-dimagrire": "walking-for-weight-loss",
  "proteine-fanno-male-ai-reni": "is-protein-bad-for-your-kidneys",
  "creatina-donne": "creatine-for-women",
  "allenarsi-a-digiuno": "fasted-workouts",
  "cosa-mangiare-dopo-allenamento": "what-to-eat-after-a-workout",
  "cardio-o-pesi-per-dimagrire": "cardio-or-weights-for-fat-loss",
  "barrette-proteiche-fatte-in-casa": "homemade-protein-bars",
  "pancake-proteici": "protein-pancakes",
  "allenamento-ansia-depressione": "exercise-for-anxiety-and-depression",
  "stare-seduti-fa-male": "is-sitting-all-day-bad-for-you",
  "ricotta-fa-ingrassare": "is-ricotta-cheese-fattening",
  "parmigiano-colesterolo": "parmesan-cheese-cholesterol",
  "bresaola-fa-ingrassare": "is-bresaola-healthy",
  "mozzarella-fa-ingrassare": "is-mozzarella-fattening",
  "prosciutto-crudo-fa-ingrassare": "is-prosciutto-healthy",
  "pasta-fa-ingrassare": "does-pasta-make-you-gain-weight",
  "pizza-a-dieta": "pizza-on-a-diet",
  "olio-extravergine-fa-ingrassare": "does-olive-oil-make-you-gain-weight",
  "gelato-fa-ingrassare": "gelato-vs-ice-cream-calories",
  "pane-fa-ingrassare": "does-bread-make-you-gain-weight",
  "vino-fa-ingrassare": "does-wine-make-you-gain-weight",
  "yogurt-greco-proprieta-valori": "greek-yogurt-benefits-side-effects",
  "skyr-cos-e": "skyr-vs-greek-yogurt",
  "kefir-benefici-controindicazioni": "kefir-benefits-side-effects",
  "latte-fa-male": "is-milk-bad-for-you",
  "fiocchi-di-latte-fanno-male": "is-cottage-cheese-good-for-you",
  "burro-chiarificato-proprieta": "ghee-vs-butter",
  "quante-uova-al-giorno": "how-many-eggs-a-day",
  "patate-fanno-ingrassare": "are-potatoes-fattening",
  "riso-fa-ingrassare": "does-rice-make-you-gain-weight",
  "avena-fa-ingrassare": "is-oatmeal-fattening",
  "legumi-fanno-ingrassare": "are-beans-fattening",
  "banana-fa-ingrassare": "are-bananas-fattening",
  "frutta-fa-ingrassare": "does-fruit-make-you-gain-weight",
  "avocado-fa-ingrassare": "are-avocados-fattening",
  "mandorle-frutta-secca-quante-al-giorno": "how-many-nuts-a-day",
  "burro-di-arachidi-fa-ingrassare": "is-peanut-butter-fattening",
  "cioccolato-fondente-fa-ingrassare": "is-dark-chocolate-fattening",
  "miele-fa-ingrassare": "is-honey-fattening",
  "zucchero-fa-male": "is-sugar-bad-for-you",
  "dolcificanti-fanno-male": "are-artificial-sweeteners-bad-for-you",
  "caffe-fa-male": "is-coffee-bad-for-you",
  "birra-fa-ingrassare": "does-beer-make-you-gain-weight",
  "tonno-in-scatola-fa-male": "is-canned-tuna-bad-for-you",
  "proteine-in-polvere-fanno-male": "is-protein-powder-bad-for-you",
  "quante-proteine-al-giorno": "how-much-protein-per-day",
  "calcolo-fabbisogno-calorico": "how-many-calories-should-i-eat",
  "deficit-calorico": "calorie-deficit-for-weight-loss",
  "digiuno-intermittente": "intermittent-fasting-weight-loss",
  "metabolismo-lento": "slow-metabolism",
  "perche-non-dimagrisco": "why-am-i-not-losing-weight",
  "dieta-detox": "do-detox-diets-work",
  "fame-nervosa": "emotional-eating",
  "fibre-solubili-insolubili": "soluble-vs-insoluble-fiber",
  "ritenzione-idrica": "water-retention",
  "creatina-a-cosa-serve": "creatine-benefits-side-effects",
  "integratori-collagene": "do-collagen-supplements-work",
  "magnesio-a-cosa-serve": "magnesium-benefits",
  "omega-3": "omega-3-benefits",
  "vitamina-d": "vitamin-d-deficiency",
  "quali-integratori-prendere": "which-supplements-are-worth-it",
  "cortisolo-alto": "high-cortisol-symptoms-belly-fat",
  "grasso-addominale-uomo": "belly-fat-in-men",
  "dimagrire-dopo-i-40-uomo": "losing-weight-after-40-men",
  "come-dimagrire-velocemente": "how-to-get-lean",
  "come-aumentare-testosterone": "how-to-increase-testosterone-after-40",
  "sarcopenia-perdita-massa-muscolare": "muscle-loss-after-40",
  "anti-aging": "how-to-slow-down-aging",
  "come-dormire-meglio": "how-to-sleep-better",
  "menopausa": "menopause-weight-gain",
  "osteoporosi-sintomi": "osteoporosis-and-exercise",
  "crema-solare-fa-male": "is-sunscreen-bad-for-you",
  "dolori-articolari": "joint-pain-exercise",
  "mal-di-schiena": "lower-back-pain-relief",
  "stretching-benefici": "stretching-benefits",
  "esercizi-respirazione": "breathing-exercises-for-stress",
  "stato-di-flow": "flow-state",
  "trazioni-alla-sbarra": "how-to-do-your-first-pull-up",
  "allenamento-a-casa": "do-home-workouts-work",
  "esercizi-addominali": "ab-exercises",
  "esercizi-braccia": "arm-exercises",
  "esercizi-dorsali": "back-exercises",
  "esercizi-gambe": "leg-exercises",
  "esercizi-glutei": "glute-exercises",
  "esercizi-pettorali": "chest-exercises",
  "esercizi-spalle": "shoulder-exercises",
};

/** true se l'articolo in quella lingua esiste ed è pubblicato */
export const isOnline = (lang: LangCode, slug: string) =>
  getPostBySlug(slug, postsDirFor(LOCALES[lang])) !== null;

/** true se la lingua ha almeno un articolo pubblicato */
export const langOnline = (lang: LangCode) => getAllPosts(postsDirFor(LOCALES[lang])).length > 0;

/** Gruppo di un articolo con le sole versioni online: da qui nascono hreflang
 *  e link di cambio lingua. */
export function groupOnline(lang: "it" | LangCode, slug: string): TranslationGroup | null {
  const it =
    lang === "it" ? slug
    : lang === "en" ? Object.keys(EN).find((k) => EN[k] === slug)
    : groupFor(lang, slug)?.it;
  if (!it) return null;
  // L'inglese può uscire solo dopo l'italiano: mai un hreflang verso un 404.
  if (lang === "en" && !getPostBySlug(it)) return null;
  const base = groupFor("it", it);
  const en = EN[it] && isOnline("en", EN[it]) ? EN[it] : null;
  if (!base && !en) return null;
  return { it, ...base, ...(en ? { en } : {}) };
}
