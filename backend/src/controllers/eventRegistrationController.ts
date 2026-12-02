import { Request, Response } from "express";
import { prisma } from "../config/prisma";
import { transporter } from "../config/mailer";
import { processAndSaveImage } from "../services/imageProcessor";
import { RegistrationStatus } from "../generated/prisma/enums";
import { escapeHtml } from "../utils/html";

const ALLOWED_SEXES = new Map<string, string>([
  ["homme", "Homme"],
  ["masculin", "Homme"],
  ["femme", "Femme"],
  ["feminin", "Femme"],
  ["féminin", "Femme"],
]);

const ALLOWED_PHONE_TYPES = new Map<string, string>([
  ["parent", "Parent"],
  ["personnel", "Personnel"],
]);

const VALID_STATUSES = new Set<string>(Object.values(RegistrationStatus));

/**
 * POST /api/event-registrations
 * Route PUBLIQUE : enregistre une nouvelle inscription en ligne à un événement YMS
 * avec la photo portrait optimisée en base.
 */
export async function createEventRegistration(req: Request, res: Response) {
  try {
    const nom = typeof req.body.nom === "string" ? req.body.nom.trim() : "";
    const sexeRaw = typeof req.body.sexe === "string" ? req.body.sexe.trim().toLowerCase() : "";
    const adresse = typeof req.body.adresse === "string" ? req.body.adresse.trim() : "";
    const telephone = typeof req.body.telephone === "string" ? req.body.telephone.trim() : "";
    const typeTelephoneRaw =
      typeof req.body.typeTelephone === "string" ? req.body.typeTelephone.trim().toLowerCase() : "";
    const etablissement = typeof req.body.etablissement === "string" ? req.body.etablissement.trim() : "";
    const niveauClasse = typeof req.body.niveauClasse === "string" ? req.body.niveauClasse.trim() : "";
    const ageRaw = typeof req.body.age === "string" ? req.body.age.trim() : String(req.body.age ?? "").trim();
    const ageNum = Number(ageRaw);

    if (
      !nom ||
      !sexeRaw ||
      !adresse ||
      !telephone ||
      !typeTelephoneRaw ||
      !etablissement ||
      !niveauClasse
    ) {
      return res.status(400).json({
        message: "Tous les champs du formulaire sont obligatoires.",
      });
    }

    const sexe = ALLOWED_SEXES.get(sexeRaw);
    if (!sexe) {
      return res.status(400).json({
        message: "Veuillez sélectionner un sexe valide (Homme ou Femme).",
      });
    }

    const typeTelephone = ALLOWED_PHONE_TYPES.get(typeTelephoneRaw);
    if (!typeTelephone) {
      return res.status(400).json({
        message: "Veuillez préciser si le numéro est celui d'un Parent ou Personnel.",
      });
    }

    if (!/^\d+$/.test(ageRaw) || !Number.isInteger(ageNum) || ageNum < 3 || ageNum > 99) {
      return res.status(400).json({
        message: "Veuillez saisir un âge valide uniquement en chiffres (entre 3 et 99 ans).",
      });
    }

    if (!/^\d{7,10}$/.test(telephone)) {
      return res.status(400).json({
        message: "Le numéro de téléphone doit contenir uniquement des chiffres (7 à 10 chiffres maximum).",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "La photo portrait en image est obligatoire.",
      });
    }

    const processedPortrait = await processAndSaveImage(req.file.buffer);

    const media = await prisma.media.create({
      data: {
        type: "PHOTO",
        url: "",
        taille: processedPortrait.size,
        format: processedPortrait.format,
        imageData: processedPortrait.data,
      },
    });

    let registration;
    try {
      registration = await prisma.eventRegistration.create({
        data: {
          nom,
          sexe,
          adresse,
          telephone,
          typeTelephone,
          etablissement,
          niveauClasse,
          age: ageNum,
          portraitUrl: `/api/media/${media.id}`,
        },
      });
    } catch (createError) {
      await prisma.media.delete({ where: { id: media.id } }).catch(() => {});
      throw createError;
    }

    // Notification email optionnelle si la configuration SMTP Gmail est renseignée
    if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD && process.env.CONTACT_RECEIVER_EMAIL) {
      try {
        await transporter.sendMail({
          from: `"Inscription YMS" <${process.env.GMAIL_USER}>`,
          to: process.env.CONTACT_RECEIVER_EMAIL,
          subject: `[YMS Événement] Nouvelle inscription de ${nom}`,
          html: `
            <h3>Nouvelle inscription en ligne à un événement YMS</h3>
            <p><strong>Nom :</strong> ${escapeHtml(nom)}</p>
            <p><strong>Sexe :</strong> ${escapeHtml(sexe)}</p>
            <p><strong>Âge :</strong> ${ageNum} ans</p>
            <p><strong>Téléphone (${escapeHtml(typeTelephone)}) :</strong> ${escapeHtml(telephone)}</p>
            <p><strong>Adresse :</strong> ${escapeHtml(adresse)}</p>
            <p><strong>Établissement :</strong> ${escapeHtml(etablissement)}</p>
            <p><strong>Niveau de classe :</strong> ${escapeHtml(niveauClasse)}</p>
          `,
        });
      } catch (mailError) {
        console.warn("Notification email non envoyée (inscription bien enregistrée en base) :", mailError);
      }
    }

    return res.status(201).json({
      message:
        "Votre inscription en ligne auprès de Youth Malagasy Service (YMS) a bien été reçue par l'administration. Nous vous contacterons très prochainement après l'analyse de votre dossier.",
      registration,
    });
  } catch (error) {
    console.error("Erreur lors de l'inscription à l'événement :", error);
    return res.status(500).json({
      message: "Une erreur est survenue lors de l'enregistrement de votre inscription.",
    });
  }
}

/**
 * GET /api/admin/event-registrations
 * Liste toutes les inscriptions reçues (admin uniquement).
 */
export async function getAllEventRegistrations(_req: Request, res: Response) {
  try {
    const registrations = await prisma.eventRegistration.findMany({
      orderBy: { createdAt: "desc" },
    });
    return res.json(registrations);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Erreur lors de la récupération des inscriptions.",
    });
  }
}

/**
 * PATCH /api/admin/event-registrations/:id/status
 * Met à jour le statut d'analyse d'une inscription (admin uniquement).
 */
export async function updateEventRegistrationStatus(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    const { statut } = req.body;

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Identifiant d'inscription invalide." });
    }

    if (typeof statut !== "string" || !VALID_STATUSES.has(statut)) {
      return res.status(400).json({ message: "Statut d'inscription invalide." });
    }

    const updated = await prisma.eventRegistration.update({
      where: { id },
      data: { statut: statut as RegistrationStatus },
    });

    return res.json(updated);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Erreur lors de la mise à jour du statut de l'inscription.",
    });
  }
}

/**
 * DELETE /api/admin/event-registrations/:id
 * Supprime une inscription et son média portrait associé s'il existe.
 */
export async function deleteEventRegistration(req: Request, res: Response) {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Identifiant d'inscription invalide." });
    }

    const existing = await prisma.eventRegistration.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ message: "Inscription introuvable." });
    }

    await prisma.eventRegistration.delete({ where: { id } });

    const match = existing.portraitUrl.match(/^\/api\/media\/(\d+)$/);
    if (match) {
      const mediaId = Number(match[1]);
      await prisma.media.deleteMany({ where: { id: mediaId, eventId: null } });
    }

    return res.status(204).send();
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Erreur lors de la suppression de l'inscription.",
    });
  }
}
