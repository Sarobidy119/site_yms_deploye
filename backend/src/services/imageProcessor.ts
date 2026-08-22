import sharp from "sharp";
import path from "path";
import fs from "fs";
import { randomUUID } from "crypto";
import { IMAGE_UPLOADS_DIR, ensureUploadsDirectories } from "../config/uploads";

const UPLOAD_DIR = IMAGE_UPLOADS_DIR;

/**
 * Convertit un buffer d'image (JPG/PNG) en WebP et l'enregistre sur disque.
 * Retourne l'URL relative et les métadonnées du fichier créé.
 */
export async function processAndSaveImage(buffer: Buffer) {
  ensureUploadsDirectories();
  const filename = `${randomUUID()}.webp`;
  const filepath = path.join(UPLOAD_DIR, filename);

  const info = await sharp(buffer)
    .webp({ quality: 80 })
    .toFile(filepath);

  return {
    url: `/uploads/images/${filename}`,
    filename,
    width: info.width,
    height: info.height,
    size: info.size,
    format: "webp",
  };
}

/**
 * Supprime un fichier image du disque à partir de son URL relative.
 */
export function deleteImageFile(url: string) {
  const filename = path.basename(url);
  const filepath = path.join(UPLOAD_DIR, filename);
  if (fs.existsSync(filepath)) {
    fs.unlinkSync(filepath);
  }
}
