import { useEffect, useState } from "react";
import { fetchDashboard } from "@/services/dashboardService";
import type { DashboardData } from "@/interfaces/dashboard.types";
import "./AdminDashboard.css";

const COUNT_LABELS: Record<keyof DashboardData["counts"], string> = {
  services: "Services",
  opportunities: "Opportunités",
  formations: "Formations",
  events: "Événements",
  partners: "Partenaires",
  photos: "Photos",
  videos: "Vidéos",
};

export function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDashboard()
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : "Erreur de chargement."))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <div className="admin-dashboard__loading">Chargement du tableau de bord...</div>;
  if (error) return <div className="admin-dashboard__error">{error}</div>;
  if (!data) return null;

  return (
    <div className="admin-dashboard">
      <h1>Tableau de bord</h1>

      <div className="admin-dashboard__grid">
        {(Object.keys(COUNT_LABELS) as Array<keyof DashboardData["counts"]>).map((key) => (
          <div className="admin-dashboard__card" key={key}>
            <span className="admin-dashboard__card-value">{data.counts[key]}</span>
            <span className="admin-dashboard__card-label">{COUNT_LABELS[key]}</span>
          </div>
        ))}
      </div>

      <h2>Dernières modifications</h2>
      {data.recentChanges.length === 0 ? (
        <p className="admin-dashboard__empty">Aucune modification récente.</p>
      ) : (
        <ul className="admin-dashboard__recent">
          {data.recentChanges.map((change, index) => (
            <li key={index}>
              <span className="admin-dashboard__recent-type">{change.type}</span>
              <span className="admin-dashboard__recent-title">{change.titre}</span>
              <span className="admin-dashboard__recent-date">
                {new Date(change.updatedAt).toLocaleString("fr-FR")}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}