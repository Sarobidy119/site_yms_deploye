import { Request, Response } from "express";
import { prisma } from "../config/prisma";

/** Updates the public Hero content from the authenticated administration API. */
export async function updateAdminHeroContent(req: Request, res: Response) {
  const {
    titre, sousTitre, introTitre, sectionTitre, description, images, mediaType, mediaUrl,
    boutonTexte, boutonLien, boutonSecondaireTexte, boutonSecondaireLien,
    decouvrirTexte, decouvrirLien, actif,
  } = req.body;

  if (images !== undefined && (!Array.isArray(images) || !images.every((image) => typeof image === "string"))) {
    return res.status(400).json({ message: "Le champ images doit contenir une liste d'URLs." });
  }

  try {
    const data = {
      titre,
      sousTitre,
      introTitre,
      sectionTitre,
      description,
      images,
      mediaType,
      mediaUrl,
      boutonTexte,
      boutonLien,
      boutonSecondaireTexte,
      boutonSecondaireLien,
      decouvrirTexte,
      decouvrirLien,
      actif,
    };
    const hero = await prisma.hero.findFirst();
    const savedHero = hero
      ? await prisma.hero.update({ where: { id: hero.id }, data })
      : await prisma.hero.create({ data: { ...data, titre: titre ?? "Bienvenue chez Youth Malagasy Service" } });

    return res.json(savedHero);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur lors de la mise à jour du Hero." });
  }
}
