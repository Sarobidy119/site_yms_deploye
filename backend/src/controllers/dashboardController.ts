import { Request, Response } from "express";
import { prisma } from "../config/prisma";

/**
 * GET /api/admin/dashboard
 * Renvoie les compteurs réels et les dernières modifications.
 */
export async function getDashboardStats(_req: Request, res: Response) {
  try {
    const [
      servicesCount,
      opportunitiesCount,
      formationsCount,
      eventsCount,
      partnersCount,
      photosCount,
      videosCount,
    ] = await Promise.all([
      prisma.service.count(),
      prisma.opportunity.count(),
      prisma.formation.count(),
      prisma.event.count(),
      prisma.partner.count(),
      prisma.media.count({ where: { type: "PHOTO" } }),
      prisma.media.count({ where: { type: { in: ["VIDEO_UPLOAD", "VIDEO_YOUTUBE"] } } }),
    ]);

    // Dernières modifications tous modules confondus (5 plus récentes)
    const [recentServices, recentOpportunities, recentFormations, recentEvents, recentPartners] =
      await Promise.all([
        prisma.service.findMany({ orderBy: { updatedAt: "desc" }, take: 5 }),
        prisma.opportunity.findMany({ orderBy: { updatedAt: "desc" }, take: 5 }),
        prisma.formation.findMany({ orderBy: { updatedAt: "desc" }, take: 5 }),
        prisma.event.findMany({ orderBy: { updatedAt: "desc" }, take: 5 }),
        prisma.partner.findMany({ orderBy: { updatedAt: "desc" }, take: 5 }),
      ]);

    const recentChanges = [
      ...recentServices.map((s) => ({ type: "Service", titre: s.titre, updatedAt: s.updatedAt })),
      ...recentOpportunities.map((o) => ({ type: "Opportunité", titre: o.titre, updatedAt: o.updatedAt })),
      ...recentFormations.map((f) => ({ type: "Formation", titre: f.titre, updatedAt: f.updatedAt })),
      ...recentEvents.map((e) => ({ type: "Événement", titre: e.titre, updatedAt: e.updatedAt })),
      ...recentPartners.map((p) => ({ type: "Partenaire", titre: p.nom, updatedAt: p.updatedAt })),
    ]
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
      .slice(0, 10);

    res.json({
      counts: {
        services: servicesCount,
        opportunities: opportunitiesCount,
        formations: formationsCount,
        events: eventsCount,
        partners: partnersCount,
        photos: photosCount,
        videos: videosCount,
      },
      recentChanges,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur lors de la récupération du dashboard." });
  }
}