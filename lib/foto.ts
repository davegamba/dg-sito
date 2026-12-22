// Controllo delle foto caricate da moduli pubblici. Il tipo dichiarato dal
// browser non fa fede: si guardano i primi byte del file.

export const FOTO_MAX_BYTE = 8 * 1024 * 1024;

export type TipoFoto = { ext: "jpg" | "png" | "webp" | "heic"; mime: string };

export function riconosciFoto(byte: Uint8Array): TipoFoto | null {
  const testo = (da: number, a: number) => String.fromCharCode(...byte.subarray(da, a));
  if (byte[0] === 0xff && byte[1] === 0xd8 && byte[2] === 0xff) return { ext: "jpg", mime: "image/jpeg" };
  if (byte[0] === 0x89 && testo(1, 4) === "PNG") return { ext: "png", mime: "image/png" };
  if (testo(0, 4) === "RIFF" && testo(8, 12) === "WEBP") return { ext: "webp", mime: "image/webp" };
  if (testo(4, 8) === "ftyp" && /^(heic|heix|hevc|mif1|msf1)$/.test(testo(8, 12))) {
    return { ext: "heic", mime: "image/heic" };
  }
  return null;
}
