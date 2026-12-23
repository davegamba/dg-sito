// Lingue straniere del blog (/es dal 06/10/2026, /pt dal 27/10/2026, /en pronta
// dal 23/12/2026 ma chiusa finché non esce il primo articolo: vedi next.config.ts).
// Tutto quello che cambia da una lingua all'altra sta qui: le pagine di
// app/es e app/pt usano gli stessi componenti (components/lang/).
// Regole: references/regole_sito_multilingua.md

export type LangCode = "es" | "pt" | "en";

export type LocaleConfig = {
  code: LangCode;
  /** Prefisso degli URL: /es, /pt */
  base: string;
  /** Cartella dei .mdx, relativa alla radice del progetto (niente "path":
   *  questo file lo importano anche componenti client) */
  contentDir: string;
  /** Valore di hreflang, <html lang> e Content-Language */
  hreflang: string;
  ogLocale: string;
  dateLocale: string;
  /** Nome della lingua scritto in quella lingua, per i link di cambio lingua */
  name: string;
  flag: string;
  /** Link di cambio lingua quando è l'unica alternativa (regola 10a) */
  versionLabel: string;
  /** Titolo dell'H2 delle fonti (diventa un H3 piccolo) */
  references: string;
  /** keywords degli articoli senza "keywords" nel frontmatter */
  defaultKeywords: string[];
  /** Landing del freebie in questa lingua. Vuoto = la voce del menu non compare:
   *  mai mandare il lettore sulla landing italiana (regola 26). */
  freebieUrl: string;
  t: {
    /** Testata (components/lang/LangNav.tsx) */
    nav: { freebie: string; articles: string; menu: string };
    /** Box lista d'attesa negli articoli (components/lang/LangWaitlistCta.tsx).
     *  Senza, il box non compare: in inglese non è previsto nessun programma. */
    waitlist?: {
      title: string; text: string; placeholder: string; button: string;
      consent: string; ok: string; error: string; imageAlt: string;
    };
    toc: string;
    readingTime: string;
    aiCover: string;
    share: string;
    moreArticles: string;
    footerArticles: string;
    privacy: string;
    jobTitle: string;
    authorDescription: string;
    index: { title: string; h1: string; description: string; intro: string; keywords: string[] };
  };
};

export const LOCALES: Record<LangCode, LocaleConfig> = {
  es: {
    code: "es",
    base: "/es",
    contentDir: "content/es",
    hreflang: "es",
    ogLocale: "es_ES",
    dateLocale: "es-ES",
    name: "Español",
    flag: "🇪🇸",
    versionLabel: "Versión en español",
    references: "referencias",
    // Storico: fisse sullo yogurt per tutti gli articoli spagnoli (Google ignora
    // questo meta). Lasciate così per non cambiare le pagine già pubblicate.
    defaultKeywords: ["yogur griego", "yogur griego beneficios y contraindicaciones", "yogur griego engorda", "yogur griego estreñimiento"],
    freebieUrl: "",
    t: {
      nav: { freebie: "Rutina gratis", articles: "Artículos", menu: "Menú" },
      waitlist: {
        title: "El programa Breve-Intenso-Específico llega en español",
        text: "Entrenamientos de menos de 30 minutos, con mi método. Apúntate a la lista: te aviso el primero y tendrás el precio de fundador, reservado a quien se apunta antes.",
        placeholder: "Tu email",
        button: "Quiero el acceso anticipado",
        consent: "Al apuntarte aceptas recibir mis emails sobre el programa. Puedes darte de baja cuando quieras.",
        ok: "¡Listo! Estás en la lista. Te escribiré en cuanto abra.",
        error: "Algo ha fallado. Revisa el email e inténtalo de nuevo.",
        imageAlt: "El programa de Dave Gamba en el teléfono",
      },
      toc: "Índice",
      readingTime: "min de lectura",
      aiCover: "Imagen de portada generada con inteligencia artificial",
      share: "Comparte el artículo",
      moreArticles: "Más artículos",
      footerArticles: "Artículos en español",
      privacy: "Privacidad (en italiano)",
      jobTitle: "Entrenador personal online",
      authorDescription:
        "Entrenador personal online desde 2009, creador del método Breve-Intenso-Específico. Más de 3.000 clientes.",
      index: {
        title: "Artículos en español",
        h1: "Artículos de Dave Gamba en español",
        description:
          "Nutrición y entrenamiento con estudios, sin mitos: qué dice la ciencia sobre los alimentos y suplementos que más se buscan.",
        intro:
          "Entreno a personas online desde 2009. Aquí respondo con estudios a las preguntas que más se buscan sobre alimentación y suplementos: qué funciona, qué no y para quién.",
        keywords: ["Dave Gamba", "nutrición", "entrenamiento", "artículos en español"],
      },
    },
  },
  pt: {
    code: "pt",
    base: "/pt",
    contentDir: "content/pt",
    hreflang: "pt-BR",
    ogLocale: "pt_BR",
    dateLocale: "pt-BR",
    name: "Português",
    flag: "🇧🇷",
    versionLabel: "Versão em português",
    references: "referências",
    defaultKeywords: [],
    freebieUrl: "",
    t: {
      nav: { freebie: "Treino grátis", articles: "Artigos", menu: "Menu" },
      waitlist: {
        title: "O programa Breve-Intenso-Específico chega em português",
        text: "Treinos de menos de 30 minutos, com o meu método. Entre na lista: eu aviso você primeiro e você terá o preço de fundador, reservado a quem entra antes.",
        placeholder: "Seu e-mail",
        button: "Quero o acesso antecipado",
        consent: "Ao se inscrever, você aceita receber meus e-mails sobre o programa. Pode cancelar quando quiser.",
        ok: "Pronto! Você está na lista. Vou te escrever assim que abrir.",
        error: "Algo deu errado. Confira o e-mail e tente de novo.",
        imageAlt: "O programa de Dave Gamba no celular",
      },
      toc: "Índice",
      readingTime: "min de leitura",
      aiCover: "Imagem de capa gerada com inteligência artificial",
      share: "Compartilhe o artigo",
      moreArticles: "Mais artigos",
      footerArticles: "Artigos em português",
      privacy: "Privacidade (em italiano)",
      jobTitle: "Personal trainer online",
      authorDescription:
        "Personal trainer online desde 2009, criador do método Breve-Intenso-Específico. Mais de 3.000 clientes.",
      index: {
        title: "Artigos em português",
        h1: "Artigos de Dave Gamba em português",
        description:
          "Nutrição e treino com estudos, sem mitos: o que a ciência diz sobre os alimentos e suplementos mais pesquisados.",
        intro:
          "Treino pessoas online desde 2009. Aqui respondo com estudos às perguntas mais pesquisadas sobre alimentação e suplementos: o que funciona, o que não funciona e para quem.",
        keywords: ["Dave Gamba", "nutrição", "treino", "artigos em português"],
      },
    },
  },
  en: {
    code: "en",
    base: "/en",
    contentDir: "content/en",
    hreflang: "en",
    ogLocale: "en_US",
    dateLocale: "en-US",
    name: "English",
    flag: "🇺🇸",
    versionLabel: "English version",
    references: "references",
    defaultKeywords: [],
    freebieUrl: "",
    t: {
      nav: { freebie: "Free workout", articles: "Articles", menu: "Menu" },
      toc: "Contents",
      readingTime: "min read",
      aiCover: "Cover image generated with artificial intelligence",
      share: "Share this article",
      moreArticles: "More articles",
      footerArticles: "Articles in English",
      privacy: "Privacy (in Italian, with an English summary)",
      jobTitle: "Online personal trainer",
      authorDescription:
        "Online personal trainer since 2009, creator of the Brief-Intense-Targeted method. Over 3,000 clients.",
      index: {
        title: "Articles in English",
        h1: "Dave Gamba's Articles in English",
        description:
          "Italian food, nutrition and training explained by an Italian trainer, with studies and without myths.",
        intro:
          "I'm an Italian trainer, and I've coached people online since 2009. Here I use studies to answer the questions people search for most about food and training: what works, what doesn't, and for whom.",
        keywords: ["Dave Gamba", "nutrition", "training", "Italian food", "articles in English"],
      },
    },
  },
};

/** true per /es, /es/<...>, /pt, /pt/<...>, /en, /en/<...>: le pagine in lingua straniera.
 *  Confronto esatto sul prefisso: startsWith("/pt") prenderebbe anche il
 *  redirect /pt-virtuale, startsWith("/es") gli /esercizi-*. */
export const langOfPath = (pathname: string): LangCode | null =>
  Object.values(LOCALES).find((l) => pathname === l.base || pathname.startsWith(`${l.base}/`))?.code ?? null;
export const isForeignPath = (pathname: string) => langOfPath(pathname) !== null;

/** Ancora di una categoria nell'indice (/es#nutricion): senza accenti, come
 *  la scrive chi copia il link. */
export const categoryAnchor = (category: string) =>
  category.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Ancora di un titolo: stessa regola in extractToc (lib/posts.ts) e nelle
 *  pagine, o i link dell'indice non trovano il titolo. */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-àèéìòùáíóúñüãõâêôç]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
