import { Request, Response } from "express";
import { prisma } from "../config/prisma";

/** Returns the currently active hero for the public home page. */
export async function getPublicHero(_req: Request, res: Response) {
  try {
    const hero = await prisma.hero.findFirst({ where: { actif: true } });

    if (!hero) {
      return res.status(404).json({ message: "Aucun Hero actif." });
    }

    return res.json(hero);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur lors de la récupération du Hero." });
  }
}
