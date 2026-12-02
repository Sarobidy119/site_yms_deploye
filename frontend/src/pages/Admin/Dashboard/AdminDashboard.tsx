import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchAdminDashboard } from "@/services/adminDashboardService";
import { updateEventRegistrationStatus } from "@/services/eventRegistrationService";
import { REGISTRATION_STATUS_LABELS } from "@/interfaces/eventRegistration.types";
import {
  CONTACT_STATUS_LABELS,
  type AdminDashboardData,
} from "@/interfaces/contactMessage.types";
import { resolveMediaUrl } from "@/utils/media";
import "./AdminDashboard.css";

export function AdminDashboard() {
  const [data, setData] = useState<AdminDashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmingId, setConfirmingId] = useState<number | null>(null);

  function loadDashboard() {
    setIsLoading(true);
    setError(null);
    fetchAdminDashboard()
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : "Erreur de chargement."))
      .finally(() => setIsLoading(false));
  }

  useEffect(loadDashboard, []);

  async function handleQuickConfirm(id: number) {
    setConfirmingId(id);
    try {
      const updated = await updateEventRegistrationStatus(id, "APPROVED");
      setData((prev) => {
        if (!prev) return prev;
        const previousItem = prev.recentRegistrations.find((item) => item.id === id);
        const wasPending = previousItem?.statut === "PENDING";
        const wasReviewed = previousItem?.statut === "REVIEWED";
        const wasRejected = previousItem?.statut === "REJECTED";
        const wasApproved = previousItem?.statut === "APPROVED";

        return {
          ...prev,
          registrations: {
            ...prev.registrations,
            pending: Math.max(0, prev.registrations.pending - (wasPending ? 1 : 0)),
            reviewed: Math.max(0, prev.registrations.reviewed - (wasReviewed ? 1 : 0)),
            rejected: Math.max(0, prev.registrations.rejected - (wasRejected ? 1 : 0)),
            approved: prev.registrations.approved + (wasApproved ? 0 : 1),
          },
          recentRegistrations: prev.recentRegistrations.map((item) =>
            item.id === id ? updated : item
          ),
        };
      });
      window.dispatchEvent(new Event("yms:admin-counts-refresh"));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la confirmation.");
    } finally {
      setConfirmingId(null);
    }
  }

  const pendingReviewCount = data
    ? data.registrations.pending + data.registrations.reviewed
    : 0;

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard__header">
        <div>
          <h1>Tableau de bord YMS</h1>
          <p>Suivi rapide des inscriptions aux événements et des messages reçus.</p>
        </div>
        <div className="admin-dashboard__quick-links">
          <Link to="/admin/registrations" className="admin-dashboard__quick-btn">
            Liste des inscriptions →
          </Link>
          <Link to="/admin/contacts" className="admin-dashboard__quick-btn admin-dashboard__quick-btn--outline">
            Messages contact →
          </Link>
        </div>
      </div>

      {isLoading && <p className="admin-dashboard__state">Chargement du tableau de bord...</p>}
      {error && <p className="admin-dashboard__error">{error}</p>}

      {!isLoading && data && (
        <>
          <div className="admin-dashboard__stats">
            <Link to="/admin/registrations" className="admin-stat-card">
              <span className="admin-stat-card__label">Inscriptions totales</span>
              <strong className="admin-stat-card__value">{data.registrations.total}</strong>
              <span className="admin-stat-card__sub">
                {data.registrations.approved} confirmée{data.registrations.approved > 1 ? "s" : ""}
              </span>
            </Link>

            <Link to="/admin/registrations" className="admin-stat-card admin-stat-card--accent">
              <span className="admin-stat-card__label">À analyser / confirmer</span>
              <strong className="admin-stat-card__value">{pendingReviewCount}</strong>
              <span className="admin-stat-card__sub">
                {data.registrations.pending} en attente · {data.registrations.reviewed} en analyse
              </span>
            </Link>

            <Link to="/admin/contacts" className="admin-stat-card">
              <span className="admin-stat-card__label">Messages Contact</span>
              <strong className="admin-stat-card__value">{data.contacts.total}</strong>
              <span className="admin-stat-card__sub">
                {data.contacts.replied} traité{data.contacts.replied > 1 ? "s" : ""}
              </span>
            </Link>

            <Link to="/admin/contacts" className="admin-stat-card admin-stat-card--alert">
              <span className="admin-stat-card__label">Messages non lus</span>
              <strong className="admin-stat-card__value">{data.contacts.unread}</strong>
              <span className="admin-stat-card__sub">
                {data.contacts.read} lu{data.contacts.read > 1 ? "s" : ""} en attente de réponse
              </span>
            </Link>
          </div>

          <div className="admin-dashboard__panels">
            <section className="admin-panel">
              <div className="admin-panel__head">
                <h2>Dernières inscriptions</h2>
                <Link to="/admin/registrations">Voir tout →</Link>
              </div>

              {data.recentRegistrations.length === 0 ? (
                <p className="admin-panel__empty">Aucune inscription reçue pour le moment.</p>
              ) : (
                <ul className="admin-panel__list">
                  {data.recentRegistrations.map((item) => (
                    <li key={item.id} className="admin-panel__item">
                      <img
                        src={resolveMediaUrl(item.portraitUrl)}
                        alt={item.nom}
                        className="admin-panel__avatar"
                      />
                      <div className="admin-panel__meta">
                        <strong>{item.nom}</strong>
                        <span>
                          {item.etablissement} · {item.niveauClasse} ({item.age} ans)
                        </span>
                      </div>
                      <div className="admin-panel__right">
                        <span
                          className={`admin-badge admin-badge--${item.statut.toLowerCase()}`}
                        >
                          {REGISTRATION_STATUS_LABELS[item.statut]}
                        </span>
                        {item.statut !== "APPROVED" && (
                          <button
                            type="button"
                            className="admin-panel__confirm-btn"
                            disabled={confirmingId === item.id}
                            onClick={() => handleQuickConfirm(item.id)}
                          >
                            {confirmingId === item.id ? "..." : "✓ Confirmer"}
                          </button>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="admin-panel">
              <div className="admin-panel__head">
                <h2>Derniers messages contact</h2>
                <Link to="/admin/contacts">Voir tout →</Link>
              </div>

              {data.recentContacts.length === 0 ? (
                <p className="admin-panel__empty">Aucun message reçu pour le moment.</p>
              ) : (
                <ul className="admin-panel__list">
                  {data.recentContacts.map((msg) => (
                    <li key={msg.id} className="admin-panel__item">
                      <div className="admin-panel__initial">
                        {msg.nom.charAt(0).toUpperCase()}
                      </div>
                      <div className="admin-panel__meta">
                        <strong>{msg.nom}</strong>
                        <span>
                          {msg.sujet ? `${msg.sujet} — ` : ""}
                          {msg.message.slice(0, 70)}
                          {msg.message.length > 70 ? "..." : ""}
                        </span>
                      </div>
                      <div className="admin-panel__right">
                        <span
                          className={`admin-badge admin-badge--contact-${msg.statut.toLowerCase()}`}
                        >
                          {CONTACT_STATUS_LABELS[msg.statut]}
                        </span>
                        <small>{new Date(msg.createdAt).toLocaleDateString("fr-FR")}</small>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </>
      )}
    </div>
  );
}
