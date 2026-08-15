import { Request, Response } from "express";
import { prisma } from "../config/prisma";

export async function getAllPartners(req: Request, res: Response) {
  try {
    const { categorie } = req.query;

    const partners = await prisma.partner.findMany({
      where: categorie ? { categorie: categorie as any } : undefined,
      orderBy: { ordre: "asc" },
    });
    res.json(partners);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération des partenaires." });
  }
}

export async function getPartnerById(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const partner = await prisma.partner.findUnique({ where: { id } });

    if (!partner) {
      return res.status(404).json({ message: "Partenaire introuvable." });
    }

    res.json(partner);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération du partenaire." });
  }
}

export async function createPartner(req: Request, res: Response) {
  try {
    const { nom, categorie, description, logo, siteWeb, ordre, statut } = req.body;

    if (!nom || !categorie) {
      return res.status(400).json({ message: "Le nom et la catégorie sont obligatoires." });
    }

    const partner = await prisma.partner.create({
      data: { nom, categorie, description, logo, siteWeb, ordre, statut },
    });

    res.status(201).json(partner);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la création du partenaire." });
  }
}

export async function updatePartner(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const { nom, categorie, description, logo, siteWeb, ordre, statut } = req.body;

    const partner = await prisma.partner.update({
      where: { id },
      data: { nom, categorie, description, logo, siteWeb, ordre, statut },
    });

    res.json(partner);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la mise à jour du partenaire." });
  }
}

export async function deletePartner(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    await prisma.partner.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la suppression du partenaire." });
  }
}