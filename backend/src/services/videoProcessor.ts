import ffmpeg from "fluent-ffmpeg";
import ffmpegPath from "ffmpeg-static";
import path from "path";
import fs from "fs";
import { randomUUID } from "crypto";

// Utilise le binaire FFmpeg fourni avec le projet, sans installation globale.
if (!ffmpegPath) {
  throw new Error("Le binaire FFmpeg est introuvable.");
}

ffmpeg.setFfmpegPath(ffmpegPath);

const UPLOAD_DIR = path.join(__dirname, "..", "..", "uploads", "videos");
const TEMP_DIR = path.join(__dirname, "..", "..", "uploads", "temp");

// Crée le dossier temp s'il n'existe pas encore
if (!fs.existsSync(TEMP_DIR)) {
  fs.mkdirSync(TEMP_DIR, { recursive: true });
}

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

/**
 * Compresse une vidéo en MP4/H.264 via FFmpeg et l'enregistre sur disque.
 * Le buffer reçu de Multer est d'abord écrit dans un fichier temporaire,
 * car FFmpeg a besoin d'un chemin de fichier en entrée.
 */
export async function processAndSaveVideo(buffer: Buffer): Promise<{
  url: string;
  filename: string;
  size: number;
}> {
  const tempInputPath = path.join(TEMP_DIR, `${randomUUID()}-input`);
  const filename = `${randomUUID()}.mp4`;
  const outputPath = path.join(UPLOAD_DIR, filename);

  fs.writeFileSync(tempInputPath, buffer);

  return new Promise((resolve, reject) => {
    ffmpeg(tempInputPath)
      .videoCodec("libx264")
      .audioCodec("aac")
      .outputOptions([
        "-crf 28",        // qualité de compression (18-28 = bon compromis qualité/poids)
        "-preset fast",   // vitesse de compression
        "-movflags +faststart", // permet la lecture en streaming avant fin du téléchargement
      ])
      .on("end", () => {
        fs.unlinkSync(tempInputPath); // nettoie le fichier temporaire
        const stats = fs.statSync(outputPath);
        resolve({
          url: `/uploads/videos/${filename}`,
          filename,
          size: stats.size,
        });
      })
      .on("error", (err) => {
        if (fs.existsSync(tempInputPath)) fs.unlinkSync(tempInputPath);
        reject(err);
      })
      .save(outputPath);
  });
}

export function deleteVideoFile(url: string) {
  const filename = path.basename(url);
  const filepath = path.join(UPLOAD_DIR, filename);
  if (fs.existsSync(filepath)) {
    fs.unlinkSync(filepath);
  }
}
