import { Request, Response } from "express";
import { prisma } from "../config/prisma";

/**
 * GET /api/events (route publique, sans authentification)
 * Ne renvoie que les événements publiés, consommés par la page
 * publique « Événements » du site.
 */
export async function getPublicEvents(_req: Request, res: Response) {
  try {
    const events = await prisma.event.findMany({
      where: { publie: true },
      orderBy: { date: "desc" },
      include: { medias: true },
    });
    res.json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des événements." });
  }
}

export async function getAllEvents(_req: Request, res: Response) {
  try {
    const events = await prisma.event.findMany({
      orderBy: { date: "desc" },
      include: { medias: true },
    });
    res.json(events);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des événements." });
  }
}

export async function getEventById(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const event = await prisma.event.findUnique({
      where: { id },
      include: { medias: true },
    });

    if (!event) {
      return res.status(404).json({ message: "Événement introuvable." });
    }

    res.json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération de l'événement." });
  }
}

export async function createEvent(req: Request, res: Response) {
  try {
    const {
      titre,
      description,
      date,
      heure,
      lieu,
      organisateur,
      categorie,
      nombrePlaces,
      lienInscription,
      image,
      statut,
      publie,
    } = req.body;

    if (!titre || !description || !date) {
      return res.status(400).json({ message: "Le titre, la description et la date sont obligatoires." });
    }

    const event = await prisma.event.create({
      data: {
        titre,
        description,
        date: new Date(date),
        heure,
        lieu,
        organisateur,
        categorie,
        nombrePlaces: nombrePlaces ? Number(nombrePlaces) : null,
        lienInscription,
        image,
        statut,
        publie,
      },
    });

    res.status(201).json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la création de l'événement." });
  }
}

export async function updateEvent(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const {
      titre,
      description,
      date,
      heure,
      lieu,
      organisateur,
      categorie,
      nombrePlaces,
      lienInscription,
      image,
      statut,
      publie,
    } = req.body;

    const event = await prisma.event.update({
      where: { id },
      data: {
        titre,
        description,
        date: date ? new Date(date) : undefined,
        heure,
        lieu,
        organisateur,
        categorie,
        nombrePlaces: nombrePlaces !== undefined ? (nombrePlaces ? Number(nombrePlaces) : null) : undefined,
        lienInscription,
        image,
        statut,
        publie,
      },
    });

    res.json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la mise à jour de l'événement." });
  }
}

/**
 * PATCH /api/admin/events/:id/publish
 * Bascule rapidement le statut publié/dépublié sans passer par le formulaire complet.
 */
export async function togglePublishEvent(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const { publie } = req.body;

    const event = await prisma.event.update({
      where: { id },
      data: { publie },
    });

    res.json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la mise à jour de la publication." });
  }
}

export async function deleteEvent(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    await prisma.event.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la suppression de l'événement." });
  }
}