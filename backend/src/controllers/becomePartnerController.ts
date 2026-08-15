import { Request, Response } from "express";
import { prisma } from "../config/prisma";

export async function getBecomePartner(_req: Request, res: Response) {
  try {
    let becomePartner = await prisma.becomePartner.findFirst();

    if (!becomePartner) {
      becomePartner = await prisma.becomePartner.create({
        data: {
          titre: "Devenez partenaire de Youth Malagasy Service",
          description: "Rejoignez-nous dans notre mission d'accompagnement de la jeunesse malgache.",
          boutonTexte: "Devenir partenaire",
          boutonLien: "/contact",
          actif: true,
        },
      });
    }

    res.json(becomePartner);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération du contenu." });
  }
}

export async function updateBecomePartner(req: Request, res: Response) {
  try {
    const { titre, description, boutonTexte, boutonLien, actif } = req.body;

    let becomePartner = await prisma.becomePartner.findFirst();

    if (!becomePartner) {
      becomePartner = await prisma.becomePartner.create({
        data: { titre, description, boutonTexte, boutonLien, actif },
      });
    } else {
      becomePartner = await prisma.becomePartner.update({
        where: { id: becomePartner.id },
        data: { titre, description, boutonTexte, boutonLien, actif },
      });
    }

    res.json(becomePartner);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la mise à jour." });
  }
}