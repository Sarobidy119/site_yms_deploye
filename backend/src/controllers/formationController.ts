import { Request, Response } from "express";
import { prisma } from "../config/prisma";

/**
 * GET /api/formations (route publique, sans authentification)
 * Ne renvoie que les formations publiées, consommées par la page
 * publique « Formations » du site.
 */
export async function getPublicFormations(_req: Request, res: Response) {
  try {
    const formations = await prisma.formation.findMany({
      where: { statut: "PUBLISHED" },
      orderBy: { createdAt: "desc" },
    });
    res.json(formations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des formations." });
  }
}

export async function getAllFormations(_req: Request, res: Response) {
  try {
    const formations = await prisma.formation.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(formations);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des formations." });
  }
}

export async function getFormationById(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const formation = await prisma.formation.findUnique({ where: { id } });

    if (!formation) {
      return res.status(404).json({ message: "Formation introuvable." });
    }

    res.json(formation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération de la formation." });
  }
}

export async function createFormation(req: Request, res: Response) {
  try {
    const { titre, description, formateur, date, duree, lieu, image, lienInscription, videoUrl, videoSource, statut } = req.body;

    if (!titre || !description) {
      return res.status(400).json({ message: "Le titre et la description sont obligatoires." });
    }

    const formation = await prisma.formation.create({
      data: {
        titre,
        description,
        formateur,
        date: date ? new Date(date) : null,
        duree,
        lieu,
        image,
        lienInscription,
        videoUrl,
        videoSource,
        statut,
      },
    });

    res.status(201).json(formation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la création de la formation." });
  }
}

export async function updateFormation(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const { titre, description, formateur, date, duree, lieu, image, lienInscription, videoUrl, videoSource, statut } = req.body;

    const formation = await prisma.formation.update({
      where: { id },
      data: {
        titre,
        description,
        formateur,
        date: date ? new Date(date) : null,
        duree,
        lieu,
        image,
        lienInscription,
        videoUrl,
        videoSource,
        statut,
      },
    });

    res.json(formation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la mise à jour de la formation." });
  }
}

export async function deleteFormation(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    await prisma.formation.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la suppression de la formation." });
  }
}