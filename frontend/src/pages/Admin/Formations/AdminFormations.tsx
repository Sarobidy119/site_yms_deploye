import { useEffect, useState, type FormEvent } from "react";
import {
  fetchFormations,
  createFormation,
  updateFormation,
  deleteFormation,
  uploadFormationImage,
  uploadFormationVideo,
  addFormationYoutubeVideo,
} from "@/services/formationService";
import type { Formation, FormationFormData } from "@/interfaces/formation.types";
import { CONTENT_STATUSES } from "@/interfaces/formation.types";
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog";
import "./AdminFormations.css";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

const EMPTY_FORM: FormationFormData = {
  titre: "",
  description: "",
  formateur: null,
  date: null,
  duree: null,
  lieu: null,
  image: null,
  lienInscription: null,
  videoUrl: null,
  videoSource: null,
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

export function AdminFormations() {
  const [formations, setFormations] = useState<Formation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<FormationFormData>(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [isUploadingVideo, setIsUploadingVideo] = useState(false);
  const [youtubeInput, setYoutubeInput] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<Formation | null>(null);

  function loadFormations() {
    setIsLoading(true);
    fetchFormations()
      .then(setFormations)
      .catch((err) => setError(err instanceof Error ? err.message : "Erreur de chargement."))
      .finally(() => setIsLoading(false));
  }

  useEffect(loadFormations, []);

  function openCreateForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setYoutubeInput("");
    setFormError(null);
    setIsFormOpen(true);
  }

  function openEditForm(formation: Formation) {
    setEditingId(formation.id);
    setForm({
      titre: formation.titre,
      description: formation.description,
      formateur: formation.formateur,
      date: formation.date ? formation.date.slice(0, 10) : null,
      duree: formation.duree,
      lieu: formation.lieu,
      image: formation.image,
      lienInscription: formation.lienInscription,
      videoUrl: formation.videoUrl,
      videoSource: formation.videoSource,
      statut: formation.statut,
    });
    setYoutubeInput(formation.videoSource === "YOUTUBE" ? formation.videoUrl ?? "" : "");
    setFormError(null);
    setIsFormOpen(true);
  }

  async function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    setFormError(null);
    try {
      const url = await uploadFormationImage(file);
      setForm((prev) => ({ ...prev, image: url }));
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Erreur lors de l'upload de l'image.");
    } finally {
      setIsUploadingImage(false);
    }
  }

  async function handleVideoFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploadingVideo(true);
    setFormError(null);
    try {
      const url = await uploadFormationVideo(file);
      setForm((prev) => ({ ...prev, videoUrl: url, videoSource: "UPLOAD" }));
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Erreur lors de l'upload de la vidéo.");
    } finally {
      setIsUploadingVideo(false);
    }
  }

  async function processYoutubeUrl(): Promise<string | null> {
    if (!youtubeInput.trim()) return null;

    setIsUploadingVideo(true);
    setFormError(null);
    try {
      const url = await addFormationYoutubeVideo(youtubeInput.trim());
      setForm((prev) => ({ ...prev, videoUrl: url, videoSource: "YOUTUBE" }));
      return url;
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "URL YouTube invalide.");
      return null;
    } finally {
      setIsUploadingVideo(false);
    }
  }

  async function handleYoutubeValidate() {
    await processYoutubeUrl();
  }

  function removeVideo() {
    setForm((prev) => ({ ...prev, videoUrl: null, videoSource: null }));
    setYoutubeInput("");
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);

    if (!form.titre.trim() || !form.description.trim()) {
      setFormError("Le titre et la description sont obligatoires.");
      return;
    }

    let currentForm = { ...form };
    if (!currentForm.videoUrl && youtubeInput.trim()) {
      const validatedUrl = await processYoutubeUrl();
      if (!validatedUrl) return;
      currentForm = { ...currentForm, videoUrl: validatedUrl, videoSource: "YOUTUBE" };
    }

    setIsSaving(true);
    try {
      if (editingId) {
        await updateFormation(editingId, currentForm);
      } else {
        await createFormation(currentForm);
      }
      setIsFormOpen(false);
      loadFormations();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Erreur lors de l'enregistrement.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    try {
      await deleteFormation(deleteTarget.id);
      setDeleteTarget(null);
      loadFormations();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la suppression.");
      setDeleteTarget(null);
    }
  }

  return (
    <div className="admin-formations">
      {/* En-tête */}
      <div className="admin-formations__header">
        <div>
          <h1 className="gold-styled-title">Gestion des Formations</h1>
          <p className="admin-formations__subtitle">
            Gérez vos programmes de formation, vidéos et publications.
          </p>
        </div>
        <button className="admin-formations__add-btn" onClick={openCreateForm}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Ajouter une formation
        </button>
      </div>

      {isLoading && (
        <div className="admin-formations__loading">
          <div className="admin-formations__spinner"></div>
          <p>Chargement des formations...</p>
        </div>
      )}

      {error && <div className="admin-formations__error-banner">{error}</div>}

      {!isLoading && !error && (
        <div className="admin-formations__card">
          <div className="admin-formations__table-wrapper">
            <table className="admin-formations__table">
              <thead>
                <tr>
                  <th>Aperçu</th>
                  <th>Titre</th>
                  <th>Formateur</th>
                  <th>Description</th>
                  <th>Vidéo</th>
                  <th>Statut</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {formations.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="admin-formations__empty">
                      Aucune formation disponible pour le moment.
                    </td>
                  </tr>
                ) : (
                  formations.map((formation) => (
                    <tr key={formation.id}>
                      <td>
                        {formation.image ? (
                          <img
                            src={`${API_BASE_URL}${formation.image}`}
                            alt={formation.titre}
                            className="admin-formations__thumb"
                          />
                        ) : (
                          <div className="admin-formations__no-thumb">Sans image</div>
                        )}
                      </td>
                      <td className="font-semibold text-gold">{formation.titre}</td>
                      <td className="text-muted">{formation.formateur || "—"}</td>
                      <td className="admin-formations__desc-cell" title={formation.description}>
                        {truncate(formation.description, 45)}
                      </td>
                      <td>
                        {formation.videoSource === "UPLOAD" && (
                          <span className="admin-formations__media-tag admin-formations__media-tag--upload">
                            🎬 Uploadée
                          </span>
                        )}
                        {formation.videoSource === "YOUTUBE" && (
                          <span className="admin-formations__media-tag admin-formations__media-tag--youtube">
                            ▶️ YouTube
                          </span>
                        )}
                        {!formation.videoSource && <span className="text-muted">—</span>}
                      </td>
                      <td>
                        <span
                          className={`admin-formations__badge admin-formations__badge--${formation.statut.toLowerCase()}`}
                        >
                          <span className="admin-formations__badge-dot"></span>
                          {STATUS_LABELS[formation.statut] || formation.statut}
                        </span>
                      </td>
                      <td className="text-right">
                        <div className="admin-formations__actions">
                          <button
                            className="admin-formations__btn-icon admin-formations__btn-edit"
                            onClick={() => openEditForm(formation)}
                            title="Modifier"
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                            Modifier
                          </button>
                          <button
                            className="admin-formations__btn-icon admin-formations__btn-delete"
                            onClick={() => setDeleteTarget(formation)}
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
        <div className="admin-formations__modal-overlay" onClick={() => setIsFormOpen(false)}>
          <div className="admin-formations__modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-formations__modal-header">
              <h2 className="gold-styled-title">
                {editingId ? "Modifier la formation" : "Nouvelle formation"}
              </h2>
              <button className="admin-formations__close-btn" onClick={() => setIsFormOpen(false)}>
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit} className="admin-formations__form">
              {formError && <div className="admin-formations__form-error">{formError}</div>}

              <div className="admin-formations__form-grid">
                <div className="admin-formations__form-group admin-formations__form-group--full">
                  <label className="required">Titre de la formation</label>
                  <input
                    type="text"
                    value={form.titre}
                    onChange={(e) => setForm((p) => ({ ...p, titre: e.target.value }))}
                    placeholder="Ex: Développer une API REST avec Node.js"
                    required
                  />
                </div>

                <div className="admin-formations__form-group admin-formations__form-group--full">
                  <label className="required">Description</label>
                  <textarea
                    value={form.description}
                    onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                    rows={4}
                    placeholder="Description détaillée du contenu de la formation..."
                    required
                  />
                </div>

                <div className="admin-formations__form-group">
                  <label>Formateur</label>
                  <input
                    type="text"
                    value={form.formateur ?? ""}
                    onChange={(e) => setForm((p) => ({ ...p, formateur: e.target.value || null }))}
                    placeholder="Nom du formateur"
                  />
                </div>

                <div className="admin-formations__form-group">
                  <label>Statut de publication</label>
                  <select
                    value={form.statut}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, statut: e.target.value as FormationFormData["statut"] }))
                    }
                  >
                    {CONTENT_STATUSES.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="admin-formations__form-group">
                  <label>Date de début</label>
                  <input
                    type="date"
                    value={form.date ?? ""}
                    onChange={(e) => setForm((p) => ({ ...p, date: e.target.value || null }))}
                  />
                </div>

                <div className="admin-formations__form-group">
                  <label>Durée</label>
                  <input
                    type="text"
                    value={form.duree ?? ""}
                    onChange={(e) => setForm((p) => ({ ...p, duree: e.target.value || null }))}
                    placeholder="Ex: 2 semaines, 10 heures..."
                  />
                </div>

                <div className="admin-formations__form-group">
                  <label>Lieu</label>
                  <input
                    type="text"
                    value={form.lieu ?? ""}
                    onChange={(e) => setForm((p) => ({ ...p, lieu: e.target.value || null }))}
                    placeholder="Ex: En ligne, Antananarivo..."
                  />
                </div>

                <div className="admin-formations__form-group">
                  <label>Lien d'inscription</label>
                  <input
                    type="url"
                    value={form.lienInscription ?? ""}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, lienInscription: e.target.value || null }))
                    }
                    placeholder="https://exemple.com/inscription"
                  />
                </div>

                {/* Upload Image */}
                <div className="admin-formations__form-group admin-formations__form-group--full">
                  <label>Image de couverture</label>
                  <div className="admin-formations__file-box">
                    <input type="file" accept="image/jpeg,image/png" onChange={handleImageChange} id="img-upload" />
                    <label htmlFor="img-upload" className="admin-formations__file-label">
                      📷 Choisir une image (JPG, PNG)
                    </label>
                    {isUploadingImage && <span className="admin-formations__file-status">Téléversement...</span>}
                  </div>
                  {form.image && (
                    <div className="admin-formations__preview-image">
                      <img src={`${API_BASE_URL}${form.image}`} alt="Aperçu" />
                    </div>
                  )}
                </div>

                {/* Section Vidéo */}
                <div className="admin-formations__form-group admin-formations__form-group--full">
                  <div className="admin-formations__video-card">
                    <span className="admin-formations__video-card-title text-gold-sub">Vidéo de présentation</span>

                    {form.videoUrl ? (
                      <div className="admin-formations__video-badge-active">
                        <span>
                          {form.videoSource === "UPLOAD" ? "🎬 Vidéo uploadée" : "▶️ Lien YouTube"} configuré
                        </span>
                        <button type="button" className="admin-formations__btn-remove" onClick={removeVideo}>
                          Retirer la vidéo
                        </button>
                      </div>
                    ) : (
                      <div className="admin-formations__video-inputs">
                        <div className="admin-formations__video-input-col">
                          <label className="sub-label">Fichier vidéo</label>
                          <input
                            type="file"
                            accept="video/mp4,video/quicktime,video/x-msvideo,video/webm"
                            onChange={handleVideoFileChange}
                          />
                        </div>

                        <div className="admin-formations__divider">OU</div>

                        <div className="admin-formations__video-input-col">
                          <label className="sub-label">Lien YouTube</label>
                          <div className="admin-formations__inline-input">
                            <input
                              type="url"
                              value={youtubeInput}
                              onChange={(e) => setYoutubeInput(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                  e.preventDefault();
                                  handleYoutubeValidate();
                                }
                              }}
                              placeholder="https://www.youtube.com/watch?v=..."
                            />
                            <button
                              type="button"
                              className="admin-formations__btn-validate"
                              onClick={handleYoutubeValidate}
                              disabled={isUploadingVideo || !youtubeInput.trim()}
                            >
                              Valider
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {isUploadingVideo && (
                      <p className="admin-formations__upload-loading">
                        Traitement de la vidéo en cours, veuillez patienter...
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions du Formulaire */}
              <div className="admin-formations__modal-footer">
                <button
                  type="button"
                  className="admin-formations__btn-secondary"
                  onClick={() => setIsFormOpen(false)}
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="admin-formations__btn-primary"
                  disabled={isSaving || isUploadingImage || isUploadingVideo}
                >
                  {isSaving ? "Enregistrement..." : "Enregistrer la formation"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteTarget && (
        <ConfirmDialog
          message={`Supprimer la formation "${deleteTarget.titre}" ? Cette action est irréversible.`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}