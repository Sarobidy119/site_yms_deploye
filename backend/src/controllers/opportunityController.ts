import { Request, Response } from "express";
import { prisma } from "../config/prisma";

export async function getAllOpportunities(_req: Request, res: Response) {
  try {
    const opportunities = await prisma.opportunity.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(opportunities);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des opportunités." });
  }
}

export async function getOpportunityById(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const opportunity = await prisma.opportunity.findUnique({ where: { id } });

    if (!opportunity) {
      return res.status(404).json({ message: "Opportunité introuvable." });
    }

    res.json(opportunity);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération de l'opportunité." });
  }
}

export async function createOpportunity(req: Request, res: Response) {
  try {
    const { titre, description, type, organisation, lieu, dateLimite, lienCandidature, image, statut } = req.body;

    if (!titre || !description || !type) {
      return res.status(400).json({ message: "Le titre, la description et le type sont obligatoires." });
    }

    const opportunity = await prisma.opportunity.create({
      data: {
        titre,
        description,
        type,
        organisation,
        lieu,
        dateLimite: dateLimite ? new Date(dateLimite) : null,
        lienCandidature,
        image,
        statut,
      },
    });

    res.status(201).json(opportunity);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la création de l'opportunité." });
  }
}

export async function updateOpportunity(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const { titre, description, type, organisation, lieu, dateLimite, lienCandidature, image, statut } = req.body;

    const opportunity = await prisma.opportunity.update({
      where: { id },
      data: {
        titre,
        description,
        type,
        organisation,
        lieu,
        dateLimite: dateLimite ? new Date(dateLimite) : null,
        lienCandidature,
        image,
        statut,
      },
    });

    res.json(opportunity);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la mise à jour de l'opportunité." });
  }
}

export async function deleteOpportunity(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    await prisma.opportunity.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la suppression de l'opportunité." });
  }
}

/** GET /api/opportunities — offres publiées destinées au site public. */
export async function getPublicOpportunities(_req: Request, res: Response) {
  try {
    const opportunities = await prisma.opportunity.findMany({
      where: { statut: "PUBLISHED" },
      orderBy: { createdAt: "desc" },
    });
    res.json(opportunities);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des opportunités." });
  }
}
