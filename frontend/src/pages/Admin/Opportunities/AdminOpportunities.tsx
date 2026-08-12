import { useEffect, useState, type FormEvent } from "react";
import {
  fetchOpportunities,
  createOpportunity,
  updateOpportunity,
  deleteOpportunity,
  uploadOpportunityImage,
} from "@/services/opportunityService";
import type {
  Opportunity,
  OpportunityFormData,
} from "@/interfaces/opportunity.types";
import { OPPORTUNITY_TYPES, CONTENT_STATUSES } from "@/interfaces/opportunity.types";
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog";
import "./AdminOpportunities.css";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

const EMPTY_FORM: OpportunityFormData = {
  titre: "",
  description: "",
  type: "EMPLOI",
  organisation: null,
  lieu: null,
  dateLimite: null,
  lienCandidature: null,
  image: null,
  statut: "DRAFT",
};

function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + "...";
}

const STATUS_LABELS: Record<string, string> = {
  DRAFT: "Brouillon",
  PUBLISHED: "Publié",
  ARCHIVED: "Archivé",
};

export function AdminOpportunities() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<OpportunityFormData>(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<Opportunity | null>(null);

  function loadOpportunities() {
    setIsLoading(true);
    fetchOpportunities()
      .then(setOpportunities)
      .catch((err) => setError(err instanceof Error ? err.message : "Erreur de chargement."))
      .finally(() => setIsLoading(false));
  }

  useEffect(loadOpportunities, []);

  function openCreateForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setIsFormOpen(true);
  }

  function openEditForm(opportunity: Opportunity) {
    setEditingId(opportunity.id);
    setForm({
      titre: opportunity.titre,
      description: opportunity.description,
      type: opportunity.type,
      organisation: opportunity.organisation,
      lieu: opportunity.lieu,
      dateLimite: opportunity.dateLimite ? opportunity.dateLimite.slice(0, 10) : null,
      lienCandidature: opportunity.lienCandidature,
      image: opportunity.image,
      statut: opportunity.statut,
    });
    setFormError(null);
    setIsFormOpen(true);
  }

  async function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setFormError(null);
    try {
      const url = await uploadOpportunityImage(file);
      setForm((prev) => ({ ...prev, image: url }));
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Erreur lors de l'upload de l'image.");
    } finally {
      setIsUploading(false);
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);

    if (!form.titre.trim() || !form.description.trim()) {
      setFormError("Le titre et la description sont obligatoires.");
      return;
    }

    setIsSaving(true);
    try {
      if (editingId) {
        await updateOpportunity(editingId, form);
      } else {
        await createOpportunity(form);
      }
      setIsFormOpen(false);
      loadOpportunities();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Erreur lors de l'enregistrement.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    try {
      await deleteOpportunity(deleteTarget.id);
      setDeleteTarget(null);
      loadOpportunities();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la suppression.");
      setDeleteTarget(null);
    }
  }

  return (
    <div className="admin-opportunities">
      {/* En-tête */}
      <div className="admin-opportunities__header">
        <div>
          <h1 className="gold-styled-title">Gestion des Opportunités</h1>
          <p className="admin-opportunities__subtitle">
            Gérez vos offres d'emploi, stages, bourses d'études et appels à projets.
          </p>
        </div>
        <button className="admin-opportunities__add-btn" onClick={openCreateForm}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Ajouter une opportunité
        </button>
      </div>

      {isLoading && (
        <div className="admin-opportunities__loading">
          <div className="admin-opportunities__spinner"></div>
          <p>Chargement des opportunités...</p>
        </div>
      )}

      {error && <div className="admin-opportunities__error-banner">{error}</div>}

      {!isLoading && !error && (
        <div className="admin-opportunities__card">
          <div className="admin-opportunities__table-wrapper">
            <table className="admin-opportunities__table">
              <thead>
                <tr>
                  <th>Aperçu</th>
                  <th>Titre</th>
                  <th>Type</th>
                  <th>Organisation</th>
                  <th>Lieu</th>
                  <th>Date limite</th>
                  <th>Statut</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {opportunities.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="admin-opportunities__empty">
                      Aucune opportunité disponible pour le moment.
                    </td>
                  </tr>
                ) : (
                  opportunities.map((opportunity) => (
                    <tr key={opportunity.id}>
                      <td>
                        {opportunity.image ? (
                          <img
                            src={`${API_BASE_URL}${opportunity.image}`}
                            alt={opportunity.titre}
                            className="admin-opportunities__thumb"
                          />
                        ) : (
                          <div className="admin-opportunities__no-thumb">Sans image</div>
                        )}
                      </td>
                      <td className="font-semibold text-gold">{opportunity.titre}</td>
                      <td>
                        <span className="admin-opportunities__type-tag">
                          {OPPORTUNITY_TYPES.find((t) => t.value === opportunity.type)?.label || opportunity.type}
                        </span>
                      </td>
                      <td className="text-muted">{opportunity.organisation || "—"}</td>
                      <td className="text-muted">{opportunity.lieu || "—"}</td>
                      <td className="text-muted">
                        {opportunity.dateLimite
                          ? new Date(opportunity.dateLimite).toLocaleDateString("fr-FR")
                          : "—"}
                      </td>
                      <td>
                        <span
                          className={`admin-opportunities__badge admin-opportunities__badge--${opportunity.statut.toLowerCase()}`}
                        >
                          <span className="admin-opportunities__badge-dot"></span>
                          {STATUS_LABELS[opportunity.statut] || opportunity.statut}
                        </span>
                      </td>
                      <td className="text-right">
                        <div className="admin-opportunities__actions">
                          <button
                            className="admin-opportunities__btn-icon admin-opportunities__btn-edit"
                            onClick={() => openEditForm(opportunity)}
                            title="Modifier"
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                            Modifier
                          </button>
                          <button
                            className="admin-opportunities__btn-icon admin-opportunities__btn-delete"
                            onClick={() => setDeleteTarget(opportunity)}
                            title="Supprimer"
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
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
        </div>
      )}

      {/* Modal de création / édition */}
      {isFormOpen && (
        <div className="admin-opportunities__modal-overlay" onClick={() => setIsFormOpen(false)}>
          <div className="admin-opportunities__modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-opportunities__modal-header">
              <h2 className="gold-styled-title">
                {editingId ? "Modifier l'opportunité" : "Nouvelle opportunité"}
              </h2>
              <button className="admin-opportunities__close-btn" onClick={() => setIsFormOpen(false)}>
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit} className="admin-opportunities__form">
              {formError && <div className="admin-opportunities__form-error">{formError}</div>}

              <div className="admin-opportunities__form-grid">
                <div className="admin-opportunities__form-group admin-opportunities__form-group--full">
                  <label className="required">Titre de l'opportunité</label>
                  <input
                    type="text"
                    value={form.titre}
                    onChange={(e) => setForm((p) => ({ ...p, titre: e.target.value }))}
                    placeholder="Ex: Développeur Fullstack Senior"
                    required
                  />
                </div>

                <div className="admin-opportunities__form-group">
                  <label className="required">Type</label>
                  <select
                    value={form.type}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        type: e.target.value as OpportunityFormData["type"],
                      }))
                    }
                  >
                    {OPPORTUNITY_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="admin-opportunities__form-group">
                  <label>Statut de publication</label>
                  <select
                    value={form.statut}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        statut: e.target.value as OpportunityFormData["statut"],
                      }))
                    }
                  >
                    {CONTENT_STATUSES.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="admin-opportunities__form-group admin-opportunities__form-group--full">
                  <label className="required">Description</label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                    rows={4}
                    placeholder="Description détaillée du poste, de la bourse ou de la mission..."
                    required
                  />
                </div>

                <div className="admin-opportunities__form-group">
                  <label>Organisation / Entreprise</label>
                  <input
                    type="text"
                    value={form.organisation ?? ""}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, organisation: e.target.value || null }))
                    }
                    placeholder="Nom de l'organisation"
                  />
                </div>

                <div className="admin-opportunities__form-group">
                  <label>Lieu</label>
                  <input
                    type="text"
                    value={form.lieu ?? ""}
                    onChange={(e) => setForm((p) => ({ ...p, lieu: e.target.value || null }))}
                    placeholder="Ex: Antananarivo, Hybride, Remote..."
                  />
                </div>

                <div className="admin-opportunities__form-group">
                  <label>Date limite</label>
                  <input
                    type="date"
                    value={form.dateLimite ?? ""}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, dateLimite: e.target.value || null }))
                    }
                  />
                </div>

                <div className="admin-opportunities__form-group">
                  <label>Lien de candidature</label>
                  <input
                    type="url"
                    value={form.lienCandidature ?? ""}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, lienCandidature: e.target.value || null }))
                    }
                    placeholder="https://exemple.com/postuler"
                  />
                </div>

                {/* Upload Image */}
                <div className="admin-opportunities__form-group admin-opportunities__form-group--full">
                  <label>Image d'illustration</label>
                  <div className="admin-opportunities__file-box">
                    <input
                      type="file"
                      accept="image/jpeg,image/png"
                      onChange={handleImageChange}
                      id="opp-img-upload"
                    />
                    <label htmlFor="opp-img-upload" className="admin-opportunities__file-label">
                      📷 Choisir une image (JPG, PNG)
                    </label>
                    {isUploading && <span className="admin-opportunities__file-status">Téléversement...</span>}
                  </div>
                  {form.image && (
                    <div className="admin-opportunities__preview-image">
                      <img src={`${API_BASE_URL}${form.image}`} alt="Aperçu" />
                    </div>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="admin-opportunities__modal-footer">
                <button
                  type="button"
                  className="admin-opportunities__btn-secondary"
                  onClick={() => setIsFormOpen(false)}
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="admin-opportunities__btn-primary"
                  disabled={isSaving || isUploading}
                >
                  {isSaving ? "Enregistrement..." : "Enregistrer l'opportunité"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteTarget && (
        <ConfirmDialog
          message={`Supprimer l'opportunité "${deleteTarget.titre}" ? Cette action est irréversible.`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}