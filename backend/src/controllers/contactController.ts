import { Request, Response } from "express";
import { prisma } from "../config/prisma";
import { transporter } from "../config/mailer";
import { ContactMessageStatus } from "../generated/prisma/enums";
import { escapeHtml } from "../utils/html";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_CONTACT_STATUSES = new Set<string>(Object.values(ContactMessageStatus));

/**
 * POST /api/contact
 * Route PUBLIQUE : enregistre le message en base PostgreSQL et envoie
 * une notification email si la configuration SMTP Gmail est active.
 */
export async function sendContactMessage(req: Request, res: Response) {
  try {
    const nom = typeof req.body.nom === "string" ? req.body.nom.trim() : "";
    const email = typeof req.body.email === "string" ? req.body.email.trim() : "";
    const sujetRaw = typeof req.body.sujet === "string" ? req.body.sujet.trim() : "";
    const message = typeof req.body.message === "string" ? req.body.message.trim() : "";

    if (!nom || !email || !message) {
      return res.status(400).json({ message: "Le nom, l'email et le message sont obligatoires." });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ message: "Adresse email invalide." });
    }

    const contact = await prisma.contactMessage.create({
      data: {
        nom,
        email,
        sujet: sujetRaw || null,
        message,
      },
    });

    if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD && process.env.CONTACT_RECEIVER_EMAIL) {
      try {
        await transporter.sendMail({
          from: `"${nom.replace(/"/g, "")}" <${process.env.GMAIL_USER}>`,
          replyTo: email,
          to: process.env.CONTACT_RECEIVER_EMAIL,
          subject: sujetRaw ? `[Contact YMS] ${sujetRaw}` : "[Contact YMS] Nouveau message",
          text: `Nom : ${nom}\nEmail : ${email}\n\nMessage :\n${message}`,
          html: `
            <h3>Nouveau message depuis le site YMS</h3>
            <p><strong>Nom :</strong> ${escapeHtml(nom)}</p>
            <p><strong>Email :</strong> ${escapeHtml(email)}</p>
            ${sujetRaw ? `<p><strong>Sujet :</strong> ${escapeHtml(sujetRaw)}</p>` : ""}
            <p><strong>Message :</strong></p>
            <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
          `,
        });
      } catch (mailError) {
        console.warn("Notification email non envoyée (message enregistré en base) :", mailError);
      }
    }

    return res.status(201).json({ message: "Votre message a bien été envoyé.", contact });
  } catch (error) {
    console.error("Erreur lors de l'enregistrement du message de contact :", error);
    return res.status(500).json({ message: "Erreur lors de l'envoi du message." });
  }
}

/**
 * GET /api/admin/contacts
 * Liste tous les messages reçus depuis le formulaire de contact (admin uniquement).
 */
export async function getAllContactMessages(_req: Request, res: Response) {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
    return res.json(messages);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur lors du chargement des messages." });
  }
}

/**
 * PATCH /api/admin/contacts/:id/status
 * Met à jour le statut d'un message de contact (admin uniquement).
 */
export async function updateContactMessageStatus(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const { statut } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Identifiant de message invalide." });
    }

    if (typeof statut !== "string" || !VALID_CONTACT_STATUSES.has(statut)) {
      return res.status(400).json({ message: "Statut de message invalide." });
    }

    const updated = await prisma.contactMessage.update({
      where: { id },
      data: { statut: statut as ContactMessageStatus },
    });

    return res.json(updated);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur lors de la mise à jour du message." });
  }
}

/**
 * DELETE /api/admin/contacts/:id
 * Supprime un message de contact (admin uniquement).
 */
export async function deleteContactMessage(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Identifiant de message invalide." });
    }

    const existing = await prisma.contactMessage.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ message: "Message introuvable." });
    }

    await prisma.contactMessage.delete({ where: { id } });
    return res.status(204).send();
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Erreur lors de la suppression du message." });
  }
}
