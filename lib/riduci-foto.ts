// Rimpicciolisce una foto nel browser prima dell'invio. Le foto da telefono
// pesano anche 6-10 MB e Vercel rifiuta le richieste oltre 4,5 MB: senza questo
// passaggio il cliente vedeva "Errore di rete" a ogni tentativo.

const LATO_MAX = 1800;
/** Sotto questo peso la foto passa anche così com'è. */
const PESO_SICURO = 3.5 * 1024 * 1024;

/** La foto pronta da inviare, oppure null se il browser non riesce ad aprirla
 *  ed è troppo pesante per partire intera. */
export async function riduciFoto(foto: File): Promise<File | null> {
  try {
    // from-image: rispetta il verso con cui è stata scattata.
    const immagine = await createImageBitmap(foto, { imageOrientation: "from-image" });
    const scala = Math.min(1, LATO_MAX / Math.max(immagine.width, immagine.height));
    const tela = document.createElement("canvas");
    tela.width = Math.round(immagine.width * scala);
    tela.height = Math.round(immagine.height * scala);
    const contesto = tela.getContext("2d");
    if (!contesto) throw new Error("canvas non disponibile");
    contesto.drawImage(immagine, 0, 0, tela.width, tela.height);
    immagine.close();
    const blob = await new Promise<Blob | null>((fatto) => tela.toBlob(fatto, "image/jpeg", 0.85));
    if (!blob) throw new Error("conversione fallita");
    return new File([blob], "foto.jpg", { type: "image/jpeg" });
  } catch {
    return foto.size <= PESO_SICURO ? foto : null;
  }
}
