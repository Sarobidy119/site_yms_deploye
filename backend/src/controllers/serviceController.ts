import { Request, Response } from "express";
import { prisma } from "../config/prisma";

/**
 * GET /api/admin/services
 * Récupère tous les services, triés par ordre d'affichage.
 */
export async function getAllServices(_req: Request, res: Response) {
  try {
    const services = await prisma.service.findMany({
      orderBy: { ordre: "asc" },
    });
    res.json(services);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des services." });
  }
}

/**
 * GET /api/admin/services/:id
 * Récupère un service par son id.
 */
export async function getServiceById(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const service = await prisma.service.findUnique({ where: { id } });

    if (!service) {
      return res.status(404).json({ message: "Service introuvable." });
    }

    res.json(service);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération du service." });
  }
}

/**
 * POST /api/admin/services
 * Crée un nouveau service.
 */
export async function createService(req: Request, res: Response) {
  try {
    const {
      titre,
      type,
      description,
      description1,
      description2,
      description3,
      image,
      icone,
      ordre,
      statut,
    } = req.body;

    if (!titre || !type || !description) {
      return res
        .status(400)
        .json({ message: "Le titre, le type et la grande description sont obligatoires." });
    }

    const service = await prisma.service.create({
      data: {
        titre,
        type,
        description,
        description1,
        description2,
        description3,
        image,
        icone,
        ordre,
        statut,
      },
    });

    res.status(201).json(service);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la création du service." });
  }
}

/**
 * PUT /api/admin/services/:id
 * Met à jour un service existant.
 */
export async function updateService(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const {
      titre,
      type,
      description,
      description1,
      description2,
      description3,
      image,
      icone,
      ordre,
      statut,
    } = req.body;

    const service = await prisma.service.update({
      where: { id },
      data: {
        titre,
        type,
        description,
        description1,
        description2,
        description3,
        image,
        icone,
        ordre,
        statut,
      },
    });

    res.json(service);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la mise à jour du service." });
  }
}

/**
 * DELETE /api/admin/services/:id
 * Supprime un service.
 */
export async function deleteService(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    await prisma.service.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la suppression du service." });
  }
}

/** GET /api/services - services actifs affichés sur le site public. */
export async function getPublicServices(_req: Request, res: Response) {
  try {
    const services = await prisma.service.findMany({
      where: { statut: true },
      orderBy: { ordre: "asc" },
    });
    res.json(services);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des services." });
  }
}
