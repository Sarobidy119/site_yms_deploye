import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Étend le type Request pour y ajouter les infos de l'admin connecté
export interface AuthRequest extends Request {
  admin?: { id: number; email: string };
}

/**
 * Vérifie la présence et la validité du token JWT
 * dans le header "Authorization: Bearer <token>".
 * Bloque la requête si le token est absent ou invalide.
 */
export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token manquant ou mal formé." });
  }

  const token = authHeader.split(" ")[1];
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    return res.status(500).json({ message: "Erreur serveur : JWT_SECRET manquant." });
  }

  try {
    const decoded = jwt.verify(token, secret) as { id: number; email: string };
    req.admin = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Token invalide ou expiré." });
  }
}