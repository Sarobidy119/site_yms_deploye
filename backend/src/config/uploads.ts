import fs from "fs";
import path from "path";

// Render efface le disque applicatif à chaque déploiement. En production,
// UPLOADS_DIR pointe donc vers le disque persistant configuré dans render.yaml.
// En développement, on conserve le dossier backend/uploads existant.
export const UPLOADS_DIR = process.env.UPLOADS_DIR
  ? path.resolve(process.env.UPLOADS_DIR)
  : path.resolve(__dirname, "../../uploads");

export const IMAGE_UPLOADS_DIR = path.join(UPLOADS_DIR, "images");
export const VIDEO_UPLOADS_DIR = path.join(UPLOADS_DIR, "videos");
export const TEMP_UPLOADS_DIR = path.join(UPLOADS_DIR, "temp");

export function ensureUploadsDirectories() {
  for (const directory of [UPLOADS_DIR, IMAGE_UPLOADS_DIR, VIDEO_UPLOADS_DIR, TEMP_UPLOADS_DIR]) {
    fs.mkdirSync(directory, { recursive: true });
  }
}
