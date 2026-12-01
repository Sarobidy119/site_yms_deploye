import { Request, Response } from "express";
import { prisma } from "../config/prisma";

/**
 * GET /api/admin/dashboard
 * Renvoie un résumé léger pour le tableau de bord admin :
 * compteurs inscriptions / messages et 5 derniers éléments de chaque liste.
 */
export async function getDashboardStats(_req: Request, res: Response) {
  try {
    const [
      regTotal,
      regPending,
      regReviewed,
      regApproved,
      regRejected,
      contactTotal,
      contactUnread,
      contactRead,
      contactReplied,
      recentRegistrations,
      recentContacts,
    ] = await Promise.all([
      prisma.eventRegistration.count(),
      prisma.eventRegistration.count({ where: { statut: "PENDING" } }),
      prisma.eventRegistration.count({ where: { statut: "REVIEWED" } }),
      prisma.eventRegistration.count({ where: { statut: "APPROVED" } }),
      prisma.eventRegistration.count({ where: { statut: "REJECTED" } }),
      prisma.contactMessage.count(),
      prisma.contactMessage.count({ where: { statut: "UNREAD" } }),
      prisma.contactMessage.count({ where: { statut: "READ" } }),
      prisma.contactMessage.count({ where: { statut: "REPLIED" } }),
      prisma.eventRegistration.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
      prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    ]);

    return res.json({
      registrations: {
        total: regTotal,
        pending: regPending,
        reviewed: regReviewed,
        approved: regApproved,
        rejected: regRejected,
      },
      contacts: {
        total: contactTotal,
        unread: contactUnread,
        read: contactRead,
        replied: contactReplied,
      },
      recentRegistrations,
      recentContacts,
    });
  } catch (error) {
    console.error("Erreur lors du chargement du tableau de bord admin :", error);
    return res.status(500).json({ message: "Erreur lors du chargement du tableau de bord." });
  }
}
