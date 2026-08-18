import { Response } from "express";
import bcrypt from "bcrypt";
import { prisma } from "../config/prisma";
import { AuthRequest } from "../middlewares/authMiddleware";

/**
 * GET /api/admin/profile
 * Renvoie les informations du compte admin connecté (sans le mot de passe).
 */
export async function getProfile(req: AuthRequest, res: Response) {
  try {
    const adminId = req.admin?.id;
    const admin = await prisma.admin.findUnique({
      where: { id: adminId },
      select: { id: true, email: true, nom: true, createdAt: true },
    });

    if (!admin) {
      return res.status(404).json({ message: "Administrateur introuvable." });
    }

    res.json(admin);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération du profil." });
  }
}

/**
 * PUT /api/admin/profile
 * Met à jour l'email, le nom et/ou le mot de passe.
 * Le mot de passe ACTUEL est toujours requis pour confirmer l'identité.
 */
export async function updateProfile(req: AuthRequest, res: Response) {
  try {
    const adminId = req.admin?.id;
    const { email, nom, currentPassword, newPassword } = req.body;

    if (!currentPassword) {
      return res.status(400).json({ message: "Le mot de passe actuel est requis pour confirmer les changements." });
    }

    const admin = await prisma.admin.findUnique({ where: { id: adminId } });
    if (!admin) {
      return res.status(404).json({ message: "Administrateur introuvable." });
    }

    const isPasswordValid = await bcrypt.compare(currentPassword, admin.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Mot de passe actuel incorrect." });
    }

    // Si un nouvel email est fourni, vérifier qu'il n'est pas déjà utilisé par un autre compte
    if (email && email !== admin.email) {
      const existing = await prisma.admin.findUnique({ where: { email } });
      if (existing) {
        return res.status(409).json({ message: "Cet email est déjà utilisé." });
      }
    }

    const dataToUpdate: { email?: string; nom?: string; password?: string } = {};
    if (email) dataToUpdate.email = email;
    if (nom !== undefined) dataToUpdate.nom = nom;

    if (newPassword) {
      if (newPassword.length < 8) {
        return res.status(400).json({ message: "Le nouveau mot de passe doit contenir au moins 8 caractères." });
      }
      dataToUpdate.password = await bcrypt.hash(newPassword, 10);
    }

    const updatedAdmin = await prisma.admin.update({
      where: { id: adminId },
      data: dataToUpdate,
      select: { id: true, email: true, nom: true, createdAt: true },
    });

    res.json(updatedAdmin);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la mise à jour du profil." });
  }
}