import { Request, Response } from "express";
import { prisma } from "../config/prisma";

/**
 * GET /api/partners
 * Route PUBLIQUE : renvoie uniquement les partenaires actifs,
 * groupés par catégorie, pour affichage sur le site public.
 */
export async function getPublicPartners(_req: Request, res: Response) {
  try {
    const partners = await prisma.partner.findMany({
      where: { statut: true },
      orderBy: { ordre: "asc" },
    });

    const grouped = {
      tous: partners,
      entreprise: partners.filter((p) => p.categorie === "ENTREPRISE"),
      institutionnel: partners.filter((p) => p.categorie === "INSTITUTIONNEL"),
      educatif: partners.filter((p) => p.categorie === "EDUCATIF"),
    };

    res.json(grouped);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des partenaires." });
  }
}

/**
 * GET /api/become-partner
 * Route PUBLIQUE : renvoie le contenu du bloc "Devenir partenaire"
 * uniquement s'il est actif.
 */
export async function getPublicBecomePartner(_req: Request, res: Response) {
  try {
    const becomePartner = await prisma.becomePartner.findFirst({
      where: { actif: true },
    });

    res.json(becomePartner); // peut être null si désactivé — le frontend gère ce cas
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération du contenu." });
  }
}