import sharp from "sharp";

/**
 * Convertit un buffer d'image (JPG/PNG) en WebP et l'enregistre sur disque.
 * Retourne l'URL relative et les métadonnées du fichier créé.
 */
export async function processAndSaveImage(buffer: Buffer) {
  const { data, info } = await sharp(buffer)
    .webp({ quality: 80 })
    .toBuffer({ resolveWithObject: true });

  return {
    url: `data:image/webp;base64,${data.toString("base64")}`,
    filename: "",
    width: info.width,
    height: info.height,
    size: info.size,
    format: "webp",
  };
}

/**
 * Supprime un fichier image du disque à partir de son URL relative.
 */
export function deleteImageFile(_url: string) {}
