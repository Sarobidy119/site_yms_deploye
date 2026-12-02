import { useEffect, useMemo, useState } from "react";
import {
  fetchEventRegistrations,
  updateEventRegistrationStatus,
  deleteEventRegistration,
} from "@/services/eventRegistrationService";
import {
  REGISTRATION_STATUS_LABELS,
  type EventRegistrationItem,
  type RegistrationStatus,
} from "@/interfaces/eventRegistration.types";
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog";
import { resolveMediaUrl } from "@/utils/media";
import "./AdminRegistrations.css";

const STATUS_OPTIONS: RegistrationStatus[] = ["PENDING", "REVIEWED", "APPROVED", "REJECTED"];

export function AdminRegistrations() {
  const [registrations, setRegistrations] = useState<EventRegistrationItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<RegistrationStatus | "ALL">("ALL");
  const [previewItem, setPreviewItem] = useState<EventRegistrationItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<EventRegistrationItem | null>(null);

  function loadRegistrations() {
    setIsLoading(true);
    setError(null);
    fetchEventRegistrations()
      .then(setRegistrations)
      .catch((err) => setError(err instanceof Error ? err.message : "Erreur de chargement."))
      .finally(() => setIsLoading(false));
  }

  useEffect(loadRegistrations, []);

  const statusCounts = useMemo(() => {
    const counts = { PENDING: 0, REVIEWED: 0, APPROVED: 0, REJECTED: 0 };
    for (const item of registrations) {
      counts[item.statut] += 1;
    }
    return counts;
  }, [registrations]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return registrations.filter((item) => {
      const matchesStatus = statusFilter === "ALL" || item.statut === statusFilter;
      const matchesQuery =
        !query ||
        `${item.nom} ${item.etablissement} ${item.niveauClasse} ${item.telephone} ${item.typeTelephone} ${item.adresse}`
          .toLowerCase()
          .includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [registrations, search, statusFilter]);

  async function handleStatusChange(id: number, statut: RegistrationStatus) {
    try {
      const updated = await updateEventRegistrationStatus(id, statut);
      setRegistrations((prev) => prev.map((item) => (item.id === id ? updated : item)));
      if (previewItem?.id === id) {
        setPreviewItem(updated);
      }
      window.dispatchEvent(new Event("yms:admin-counts-refresh"));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la mise à jour.");
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    try {
      await deleteEventRegistration(deleteTarget.id);
      if (previewItem?.id === deleteTarget.id) {
        setPreviewItem(null);
      }
      setDeleteTarget(null);
      window.dispatchEvent(new Event("yms:admin-counts-refresh"));
      loadRegistrations();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la suppression.");
      setDeleteTarget(null);
    }
  }

  return (
    <div className="admin-registrations">
      <div className="admin-registrations__header">
        <div>
          <h1>Inscriptions aux Événements</h1>
          <p>Dossiers en ligne reçus depuis la vitrine publique YMS.</p>
        </div>
        <span className="admin-registrations__count">
          {registrations.length} {registrations.length > 1 ? "inscriptions" : "inscription"}
        </span>
      </div>

      <div className="admin-registrations__summary">
        <button
          type="button"
          className={statusFilter === "ALL" ? "is-active" : ""}
          onClick={() => setStatusFilter("ALL")}
        >
          Toutes ({registrations.length})
        </button>
        {STATUS_OPTIONS.map((status) => (
          <button
            key={status}
            type="button"
            className={statusFilter === status ? "is-active" : ""}
            onClick={() => setStatusFilter(status)}
          >
            {REGISTRATION_STATUS_LABELS[status]} ({statusCounts[status]})
          </button>
        ))}
      </div>

      <div className="admin-registrations__toolbar">
        <input
          type="text"
          className="admin-registrations__search"
          placeholder="Rechercher par nom, établissement, téléphone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="admin-registrations__filter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as RegistrationStatus | "ALL")}
        >
          <option value="ALL">Tous les statuts</option>
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {REGISTRATION_STATUS_LABELS[status]}
            </option>
          ))}
        </select>
      </div>

      {isLoading && <p className="admin-registrations__state">Chargement des inscriptions...</p>}
      {error && <p className="admin-registrations__error">{error}</p>}

      {!isLoading && !error && (
        <div className="admin-registrations__table-wrap">
          <table className="admin-registrations__table">
            <thead>
              <tr>
                <th>Portrait</th>
                <th>Candidat</th>
                <th>Téléphone & Adresse</th>
                <th>Établissement & Niveau</th>
                <th>Date</th>
                <th>Statut</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="admin-registrations__empty">
                    Aucune inscription trouvée.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <button
                        type="button"
                        className="admin-registrations__thumb-btn"
                        onClick={() => setPreviewItem(item)}
                        title="Voir le dossier complet"
                      >
                        <img
                          src={resolveMediaUrl(item.portraitUrl)}
                          alt={item.nom}
                          className="admin-registrations__thumb"
                        />
                      </button>
                    </td>
                    <td>
                      <strong className="admin-registrations__name">{item.nom}</strong>
                      <div className="admin-registrations__sub">
                        {item.sexe} · {item.age} ans
                      </div>
                    </td>
                    <td>
                      <div className="admin-registrations__phone">
                        <span>{item.telephone}</span>
                        <span className="admin-registrations__phone-tag">
                          {item.typeTelephone || "Personnel"}
                        </span>
                      </div>
                      <div className="admin-registrations__sub">{item.adresse}</div>
                    </td>
                    <td>
                      <div>{item.etablissement}</div>
                      <div className="admin-registrations__sub">{item.niveauClasse}</div>
                    </td>
                    <td>{new Date(item.createdAt).toLocaleDateString("fr-FR")}</td>
                    <td>
                      <select
                        value={item.statut}
                        className={`admin-registrations__status admin-registrations__status--${item.statut.toLowerCase()}`}
                        onChange={(e) =>
                          handleStatusChange(item.id, e.target.value as RegistrationStatus)
                        }
                      >
                        {STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {REGISTRATION_STATUS_LABELS[status]}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <div className="admin-registrations__actions">
                        {item.statut !== "APPROVED" && (
                          <button
                            type="button"
                            className="admin-registrations__confirm"
                            onClick={() => handleStatusChange(item.id, "APPROVED")}
                          >
                            ✓ Confirmer
                          </button>
                        )}
                        <button type="button" onClick={() => setPreviewItem(item)}>
                          Détails
                        </button>
                        <button
                          type="button"
                          className="admin-registrations__delete"
                          onClick={() => setDeleteTarget(item)}
                        >
                          Supprimer
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {previewItem && (
        <div className="admin-registrations__modal-overlay" onClick={() => setPreviewItem(null)}>
          <div className="admin-registrations__modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="admin-registrations__modal-close"
              onClick={() => setPreviewItem(null)}
              aria-label="Fermer"
            >
              ✕
            </button>

            <div className="admin-registrations__modal-head">
              <img
                src={resolveMediaUrl(previewItem.portraitUrl)}
                alt={previewItem.nom}
                className="admin-registrations__modal-portrait"
              />
              <div>
                <span className="admin-registrations__ref">
                  RÉF. #YMS-{String(previewItem.id).padStart(4, "0")}
                </span>
                <h2>{previewItem.nom}</h2>
                <p>
                  {previewItem.sexe} · {previewItem.age} ans
                </p>
              </div>
            </div>

            <dl className="admin-registrations__details">
              <div>
                <dt>Numéro téléphone ({previewItem.typeTelephone || "Personnel"})</dt>
                <dd>{previewItem.telephone}</dd>
              </div>
              <div>
                <dt>Adresse</dt>
                <dd>{previewItem.adresse}</dd>
              </div>
              <div>
                <dt>Établissement</dt>
                <dd>{previewItem.etablissement}</dd>
              </div>
              <div>
                <dt>Niveau de classe</dt>
                <dd>{previewItem.niveauClasse}</dd>
              </div>
              <div>
                <dt>Date d&apos;inscription</dt>
                <dd>{new Date(previewItem.createdAt).toLocaleString("fr-FR")}</dd>
              </div>
              <div>
                <dt>Statut</dt>
                <dd>{REGISTRATION_STATUS_LABELS[previewItem.statut]}</dd>
              </div>
            </dl>

            <div className="admin-registrations__modal-footer">
              {previewItem.statut !== "APPROVED" && (
                <button
                  type="button"
                  className="admin-registrations__confirm"
                  onClick={() => handleStatusChange(previewItem.id, "APPROVED")}
                >
                  ✓ Confirmer l&apos;inscription
                </button>
              )}
              {previewItem.statut !== "REJECTED" && (
                <button
                  type="button"
                  className="admin-registrations__delete"
                  onClick={() => handleStatusChange(previewItem.id, "REJECTED")}
                >
                  Refuser
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <ConfirmDialog
          message={`Supprimer l'inscription de "${deleteTarget.nom}" ?`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
