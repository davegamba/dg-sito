import { LangIndexPage, langIndexMetadata } from "@/components/lang/LangIndexPage";

// Indice degli articoli in lingua straniera: tutto sta in components/lang/LangIndexPage.tsx.
export const metadata = langIndexMetadata("en");

export default function Page() {
  return <LangIndexPage lang="en" />;
}
