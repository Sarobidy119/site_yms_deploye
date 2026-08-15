import { Request, Response } from "express";
import { prisma } from "../config/prisma";

/**
 * GET /api/admin/hero
 * Récupère le Hero (le crée avec des valeurs par défaut s'il n'existe pas encore).
 */
export async function getHero(_req: Request, res: Response) {
  try {
    let hero = await prisma.hero.findFirst();

    if (!hero) {
      hero = await prisma.hero.create({
        data: {
          titre: "Bienvenue chez Youth Malagasy Service",
          sousTitre: "Accompagner la jeunesse malgache vers l'avenir",
          mediaType: "IMAGE",
          actif: true,
        },
      });
    }

    res.json(hero);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération du Hero." });
  }
}

/**
 * PUT /api/admin/hero
 * Met à jour l'unique ligne Hero (la crée si elle n'existe pas encore).
 */
export async function updateHero(req: Request, res: Response) {
  try {
    const { titre, sousTitre, mediaType, mediaUrl, boutonTexte, boutonLien, actif } = req.body;

    let hero = await prisma.hero.findFirst();

    if (!hero) {
      hero = await prisma.hero.create({
        data: { titre, sousTitre, mediaType, mediaUrl, boutonTexte, boutonLien, actif },
      });
    } else {
      hero = await prisma.hero.update({
        where: { id: hero.id },
        data: { titre, sousTitre, mediaType, mediaUrl, boutonTexte, boutonLien, actif },
      });
    }

    res.json(hero);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la mise à jour du Hero." });
  }
}