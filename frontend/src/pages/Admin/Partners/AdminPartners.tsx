import { useEffect, useState, type FormEvent } from "react";
import {
  fetchPartners,
  createPartner,
  updatePartner,
  deletePartner,
  uploadPartnerLogo,
} from "@/services/partnerService";
import type { Partner, PartnerFormData } from "@/interfaces/partner.types";
import { PARTNER_CATEGORIES } from "@/interfaces/partner.types";
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog";
import "./AdminPartners.css";
import { AdminBecomePartner } from "./AdminBecomePartner";

const EMPTY_FORM: PartnerFormData = {
  nom: "",
  categorie: "ENTREPRISE",
  description: null,
  logo: null,
  siteWeb: null,
  ordre: 0,
  statut: true,
};

const CATEGORY_LABELS: Record<string, string> = {
  ENTREPRISE: "Entreprise",
  INSTITUTIONNEL: "Institutionnel",
  EDUCATIF: "Éducatif",
};

export function AdminPartners() {
  const [partners, setPartners] = useState<Partner[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<PartnerFormData>(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<Partner | null>(null);

  function loadPartners() {
    setIsLoading(true);
    fetchPartners()
      .then(setPartners)
      .catch((err) => setError(err instanceof Error ? err.message : "Erreur de chargement."))
      .finally(() => setIsLoading(false));
  }

  useEffect(loadPartners, []);

  function openCreateForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setIsFormOpen(true);
  }

  function openEditForm(partner: Partner) {
    setEditingId(partner.id);
    setForm({
      nom: partner.nom,
      categorie: partner.categorie,
      description: partner.description,
      logo: partner.logo,
      siteWeb: partner.siteWeb,
      ordre: partner.ordre,
      statut: partner.statut,
    });
    setFormError(null);
    setIsFormOpen(true);
  }

  async function handleLogoChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setFormError(null);
    try {
      const url = await uploadPartnerLogo(file);
      setForm((prev) => ({ ...prev, logo: url }));
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Erreur lors de l'upload du logo.");
    } finally {
      setIsUploading(false);
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);

    if (!form.nom.trim()) {
      setFormError("Le nom du partenaire est obligatoire.");
      return;
    }

    setIsSaving(true);
    try {
      if (editingId) {
        await updatePartner(editingId, form);
      } else {
        await createPartner(form);
      }
      setIsFormOpen(false);
      loadPartners();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Erreur lors de l'enregistrement.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    try {
      await deletePartner(deleteTarget.id);
      setDeleteTarget(null);
      loadPartners();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la suppression.");
      setDeleteTarget(null);
    }
  }

  return (
    <div className="admin-partners">
      {/* Header section */}
      <div className="admin-partners__header">
        <div>
          <h1>Partenariats</h1>
        </div>
        <button className="admin-partners__add-btn" onClick={openCreateForm}>
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Ajouter un partenaire
        </button>
      </div>

      {isLoading && <p style={{ color: "var(--ap-gold-light)" }}>Chargement des données...</p>}
      {error && <p className="admin-partners__error">{error}</p>}

      {/* Main Table View */}
      {!isLoading && !error && (
        <div className="admin-partners__table-container">
          <table className="admin-partners__table">
            <thead>
              <tr>
                <th>Logo</th>
                <th>Nom</th>
                <th>Catégorie</th>
                <th>Ordre</th>
                <th>Statut</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {partners.length === 0 && (
                <tr>
                  <td colSpan={6} className="admin-partners__empty">
                    Aucun partenaire répertorié.
                  </td>
                </tr>
              )}

              {partners.map((partner) => (
                <tr key={partner.id}>
                  <td>
                    <div className="admin-partners__thumb-box">
                      {partner.logo ? (
                        <img
                          src={`http://localhost:4000${partner.logo}`}
                          alt={partner.nom}
                          className="admin-partners__thumb"
                        />
                      ) : (
                        <span className="admin-partners__no-image">N/A</span>
                      )}
                    </div>
                  </td>
                  <td style={{ fontWeight: 600, color: "var(--ap-gold-light)" }}>{partner.nom}</td>
                  <td>
                    <span
                      className={`admin-partners__cat-badge admin-partners__cat-badge--${partner.categorie.toLowerCase()}`}
                    >
                      {CATEGORY_LABELS[partner.categorie]}
                    </span>
                  </td>
                  <td style={{ fontWeight: 600, color: "var(--ap-text-muted)" }}>{partner.ordre}</td>
                  <td>
                    <span
                      className={
                        partner.statut
                          ? "admin-partners__badge admin-partners__badge--active"
                          : "admin-partners__badge admin-partners__badge--inactive"
                      }
                    >
                      {partner.statut ? "Actif" : "Inactif"}
                    </span>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <div className="admin-partners__actions" style={{ justifyContent: "flex-end" }}>
                      <button className="admin-partners__btn-icon" onClick={() => openEditForm(partner)}>
                        Éditer
                      </button>
                      <button
                        className="admin-partners__btn-icon admin-partners__btn-icon--delete"
                        onClick={() => setDeleteTarget(partner)}
                      >
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modern Bento Modal (Luxe Noir & Or) */}
      {isFormOpen && (
        <div className="admin-partners__modal-overlay" onClick={() => setIsFormOpen(false)}>
          <form
            className="admin-partners__form"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmit}
          >
            <div className="admin-partners__form-header">
              <h2>{editingId ? "Édition du Partenaire" : "Nouveau Partenaire"}</h2>
            </div>

            {formError && <div className="admin-partners__form-error">{formError}</div>}

            <div className="admin-partners__grid">
              {/* Full Row: Nom */}
              <div className="admin-partners__field admin-partners__grid--full">
                <label>Nom du Partenaire *</label>
                <input
                  type="text"
                  value={form.nom}
                  onChange={(e) => setForm((p) => ({ ...p, nom: e.target.value }))}
                  required
                />
              </div>

              {/* Col 1: Catégorie */}
              <div className="admin-partners__field">
                <label>Catégorie *</label>
                <select
                  value={form.categorie}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, categorie: e.target.value as PartnerFormData["categorie"] }))
                  }
                >
                  {PARTNER_CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Col 2: Ordre */}
              <div className="admin-partners__field">
                <label>Ordre d'affichage</label>
                <input
                  type="number"
                  value={form.ordre}
                  onChange={(e) => setForm((p) => ({ ...p, ordre: Number(e.target.value) }))}
                />
              </div>

              {/* Full Row: Site Web */}
              <div className="admin-partners__field admin-partners__grid--full">
                <label>Site Web</label>
                <input
                  type="url"
                  value={form.siteWeb ?? ""}
                  onChange={(e) => setForm((p) => ({ ...p, siteWeb: e.target.value || null }))}
                  placeholder="https://..."
                />
              </div>

              {/* Full Row: Description */}
              <div className="admin-partners__field admin-partners__grid--full">
                <label>Description</label>
                <textarea
                  value={form.description ?? ""}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value || null }))}
                  rows={3}
                />
              </div>

              {/* Full Row: Status Toggle */}
              <div className="admin-partners__grid--full">
                <div className="admin-partners__checkbox-container">
                  <input
                    type="checkbox"
                    id="statutCheck"
                    checked={form.statut}
                    onChange={(e) => setForm((p) => ({ ...p, statut: e.target.checked }))}
                  />
                  <label htmlFor="statutCheck" style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--ap-gold-light)", cursor: "pointer" }}>
                    Partenaire actif (visible sur le site public)
                  </label>
                </div>
              </div>

              {/* Full Row: Logo Upload */}
              <div className="admin-partners__field admin-partners__grid--full">
                <label>Logo du Partenaire (JPEG, PNG)</label>
                <div className="admin-partners__upload-zone">
                  <input type="file" accept="image/jpeg,image/png" onChange={handleLogoChange} />
                  {isUploading && (
                    <p style={{ fontSize: "0.8rem", color: "var(--ap-gold-light)", margin: "4px 0 0 0" }}>
                      Upload en cours...
                    </p>
                  )}
                </div>
                {form.logo && (
                  <div className="admin-partners__preview-box">
                    <img
                      src={`http://localhost:4000${form.logo}`}
                      alt="Aperçu"
                      className="admin-partners__preview-img"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Actions Footer */}
            <div className="admin-partners__form-actions">
              <button type="button" className="admin-partners__btn-cancel" onClick={() => setIsFormOpen(false)}>
                Annuler
              </button>
              <button type="submit" className="admin-partners__btn-save" disabled={isSaving || isUploading}>
                {isSaving ? "Enregistrement..." : "Enregistrer"}
              </button>
            </div>
          </form>
        </div>
      )}

      {deleteTarget && (
        <ConfirmDialog
          message={`Supprimer le partenaire "${deleteTarget.nom}" ? Cette action est irréversible.`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      {/* Section "Devenir Partenaire" */}
      <AdminBecomePartner />
    </div>
  );
}