import { Request, Response } from "express";
import { prisma } from "../config/prisma";

export async function getAllTeamMembers(_req: Request, res: Response) {
  try {
    const members = await prisma.teamMember.findMany({
      orderBy: { ordre: "asc" },
    });
    res.json(members);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération de l'équipe." });
  }
}

export async function getTeamMemberById(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const member = await prisma.teamMember.findUnique({ where: { id } });

    if (!member) {
      return res.status(404).json({ message: "Membre introuvable." });
    }

    res.json(member);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération du membre." });
  }
}

export async function createTeamMember(req: Request, res: Response) {
  try {
    const { nom, prenom, poste, photo, linkedin, bio, ordre, statut } = req.body;

    if (!nom || !prenom || !poste) {
      return res.status(400).json({ message: "Le nom, le prénom et le poste sont obligatoires." });
    }

    const member = await prisma.teamMember.create({
      data: { nom, prenom, poste, photo, linkedin, bio, ordre, statut },
    });

    res.status(201).json(member);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la création du membre." });
  }
}

export async function updateTeamMember(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const { nom, prenom, poste, photo, linkedin, bio, ordre, statut } = req.body;

    const member = await prisma.teamMember.update({
      where: { id },
      data: { nom, prenom, poste, photo, linkedin, bio, ordre, statut },
    });

    res.json(member);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la mise à jour du membre." });
  }
}

export async function deleteTeamMember(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    await prisma.teamMember.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la suppression du membre." });
  }
}