import { Request, Response } from "express";
import { prisma } from "../config/prisma";

export async function getAbout(_req: Request, res: Response) {
  try {
    let about = await prisma.about.findFirst();

    if (!about) {
      about = await prisma.about.create({
        data: {
          titre: "À propos de Youth Malagasy Service",
          description: "Présentation à compléter.",
        },
      });
    }

    res.json(about);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération de la page À propos." });
  }
}

export async function updateAbout(req: Request, res: Response) {
  try {
    const { titre, description, mission, vision, valeurs, image } = req.body;

    let about = await prisma.about.findFirst();

    if (!about) {
      about = await prisma.about.create({
        data: { titre, description, mission, vision, valeurs, image },
      });
    } else {
      about = await prisma.about.update({
        where: { id: about.id },
        data: { titre, description, mission, vision, valeurs, image },
      });
    }

    res.json(about);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la mise à jour de la page À propos." });
  }
}