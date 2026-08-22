import { Request, Response } from "express";
import { prisma } from "../config/prisma";
import { processAndSaveImage, deleteImageFile } from "../services/imageProcessor";
import { processAndSaveVideo, deleteVideoFile } from "../services/videoProcessor";
import { extractYoutubeId } from "../services/youtubeValidator";
/**
 * POST /api/admin/media/upload-image
 * Reçoit une image (JPG/PNG), la convertit en WebP,
 * l'enregistre sur disque et crée l'entrée en base.
 */
export async function uploadImageMedia(req: Request, res: Response) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Aucune image fournie." });
    }

    const result = await processAndSaveImage(req.file.buffer);

    const media = await prisma.media.create({
      data: {
        type: "PHOTO",
        url: "",
        taille: result.size,
        format: result.format,
        imageData: result.data,
      },
    });

    res.status(201).json({ ...media, imageData: undefined, url: `/api/media/${media.id}` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de l'upload de l'image." });
  }
}

/**
 * GET /api/admin/media
 * Liste tous les médias, avec filtre optionnel par type (?type=PHOTO)
 */
export async function getAllMedia(req: Request, res: Response) {
  try {
    const { type } = req.query;

    const media = await prisma.media.findMany({
      where: type ? { type: type as any } : undefined,
      orderBy: { createdAt: "desc" },
    });

    res.json(media.map((item) => ({
      ...item,
      imageData: undefined,
      url: item.type === "PHOTO" && item.imageData ? `/api/media/${item.id}` : item.url,
    })));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des médias." });
  }
}

/**
 * DELETE /api/admin/media/:id
 * Supprime un média (fichier sur disque + entrée en base).
 * Vérifie qu'il n'est pas utilisé par un événement avant suppression.
 */
export async function deleteMedia(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);

    const media = await prisma.media.findUnique({ where: { id } });
    if (!media) {
      return res.status(404).json({ message: "Média introuvable." });
    }

    if (media.eventId) {
      return res.status(409).json({
        message: "Ce média est utilisé par un événement et ne peut pas être supprimé directement.",
      });
    }

    if (media.type === "PHOTO") {
      deleteImageFile(media.url);
    }

    await prisma.media.delete({ where: { id } });

    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la suppression du média." });
  }
}

/**
 * POST /api/admin/media/upload-video
 * Reçoit une vidéo, la compresse en MP4/H.264 via FFmpeg,
 * l'enregistre sur disque et crée l'entrée en base.
 */
export async function uploadVideoMedia(req: Request, res: Response) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Aucune vidéo fournie." });
    }

    const result = await processAndSaveVideo(req.file.buffer);

    const media = await prisma.media.create({
      data: {
        type: "VIDEO_UPLOAD",
        url: result.url,
        taille: result.size,
        format: "mp4",
      },
    });

    res.status(201).json(media);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de l'upload de la vidéo." });
  }
}

/**
 * POST /api/admin/media/add-youtube
 * Enregistre une URL YouTube (sans jamais télécharger la vidéo).
 */
export async function addYoutubeMedia(req: Request, res: Response) {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ message: "L'URL YouTube est obligatoire." });
    }

    const youtubeId = extractYoutubeId(url);
    if (!youtubeId) {
      return res.status(400).json({ message: "URL YouTube invalide." });
    }

    const media = await prisma.media.create({
      data: {
        type: "VIDEO_YOUTUBE",
        url: `https://www.youtube.com/watch?v=${youtubeId}`,
        format: "youtube",
      },
    });

    res.status(201).json(media);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de l'ajout de la vidéo YouTube." });
  }
}

/** Image publique optimisée : chargée séparément et mise en cache. */
export async function getImageMedia(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const media = await prisma.media.findUnique({ where: { id } });
    if (!media?.imageData || media.type !== "PHOTO") {
      return res.status(404).json({ message: "Image introuvable." });
    }
    res.set({
      "Content-Type": "image/webp",
      "Cache-Control": "public, max-age=31536000, immutable",
      "Content-Length": String(media.imageData.length),
    });
    res.send(Buffer.from(media.imageData));
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors du chargement de l'image." });
  }
}
