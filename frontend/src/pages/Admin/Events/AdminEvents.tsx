import { useEffect, useState, type FormEvent } from "react";
import {
  fetchEvents,
  createEvent,
  updateEvent,
  togglePublishEvent,
  deleteEvent,
  uploadEventImage,
} from "@/services/eventService";
import type { EventItem, EventFormData } from "@/interfaces/event.types";
import { EVENT_STATUSES } from "@/interfaces/event.types";
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog";
import "./AdminEvents.css";

const EMPTY_FORM: EventFormData = {
  titre: "",
  description: "",
  date: "",
  heure: null,
  lieu: null,
  organisateur: null,
  categorie: null,
  nombrePlaces: null,
  lienInscription: null,
  image: null,
  video: null,
  statut: "DRAFT",
  publie: false,
};

function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + "...";
}

const STATUS_LABELS: Record<string, string> = {
  DRAFT: "Brouillon",
  UPCOMING: "À venir",
  ONGOING: "En cours",
  COMPLETED: "Terminé",
  CANCELLED: "Annulé",
};

export function AdminEvents() {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<EventFormData>(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<EventItem | null>(null);

  function loadEvents() {
    setIsLoading(true);
    fetchEvents()
      .then(setEvents)
      .catch((err) => setError(err instanceof Error ? err.message : "Erreur de chargement."))
      .finally(() => setIsLoading(false));
  }

  useEffect(loadEvents, []);

  function openCreateForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setIsFormOpen(true);
  }

  function openEditForm(event: EventItem) {
    setEditingId(event.id);
    setForm({
      titre: event.titre,
      description: event.description,
      date: event.date.slice(0, 10),
      heure: event.heure,
      lieu: event.lieu,
      organisateur: event.organisateur,
      categorie: event.categorie,
      nombrePlaces: event.nombrePlaces,
      lienInscription: event.lienInscription,
      image: event.image,
      video: event.video,
      statut: event.statut,
      publie: event.publie,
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
      const url = await uploadEventImage(file);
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

    if (!form.titre.trim() || !form.description.trim() || !form.date) {
      setFormError("Le titre, la description et la date sont obligatoires.");
      return;
    }

    setIsSaving(true);
    try {
      if (editingId) {
        await updateEvent(editingId, form);
      } else {
        await createEvent(form);
      }
      setIsFormOpen(false);
      loadEvents();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Erreur lors de l'enregistrement.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleTogglePublish(eventItem: EventItem) {
    try {
      await togglePublishEvent(eventItem.id, !eventItem.publie);
      loadEvents();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la publication.");
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    try {
      await deleteEvent(deleteTarget.id);
      setDeleteTarget(null);
      loadEvents();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la suppression.");
      setDeleteTarget(null);
    }
  }

  return (
    <div className="admin-events">
      {/* Header section */}
      <div className="admin-events__header">
        <div>
          <h1>Événements Premium</h1>
        </div>
        <button className="admin-events__add-btn" onClick={openCreateForm}>
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Créer un événement
        </button>
      </div>

      {isLoading && <p style={{ color: "var(--ae-gold-light)" }}>Chargement des données...</p>}
      {error && <p className="admin-events__form-error">{error}</p>}

      {/* Main Table View */}
      {!isLoading && !error && (
        <div className="admin-events__table-container">
          <table className="admin-events__table">
            <thead>
              <tr>
                <th>Visuel</th>
                <th>Titre</th>
                <th>Date</th>
                <th>Description</th>
                <th>Statut</th>
                <th>Visibilité</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {events.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ textAlign: "center", color: "var(--ae-text-muted)" }}>
                    Aucun événement répertorié.
                  </td>
                </tr>
              )}

              {events.map((eventItem) => (
                <tr key={eventItem.id}>
                  <td>
                    {eventItem.image ? (
                      <img
                        src={`http://localhost:4000${eventItem.image}`}
                        alt={eventItem.titre}
                        className="admin-events__thumb"
                      />
                    ) : (
                      <div className="admin-events__no-image">N/A</div>
                    )}
                  </td>
                  <td style={{ fontWeight: 600, color: "var(--ae-gold-light)" }}>{eventItem.titre}</td>
                  <td>{new Date(eventItem.date).toLocaleDateString("fr-FR")}</td>
                  <td className="admin-events__desc-cell">{truncate(eventItem.description, 40)}</td>
                  <td>
                    <span className={`admin-events__badge admin-events__badge--${eventItem.statut.toLowerCase()}`}>
                      {STATUS_LABELS[eventItem.statut]}
                    </span>
                  </td>
                  <td>
                    <button
                      className={
                        eventItem.publie
                          ? "admin-events__publish-btn admin-events__publish-btn--published"
                          : "admin-events__publish-btn admin-events__publish-btn--draft"
                      }
                      onClick={() => handleTogglePublish(eventItem)}
                    >
                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        {eventItem.publie ? (
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
                        ) : (
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" />
                        )}
                      </svg>
                      {eventItem.publie ? "Publié" : "Masqué"}
                    </button>
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <div className="admin-events__actions" style={{ justifyContent: "flex-end" }}>
                      <button className="admin-events__btn-icon" onClick={() => openEditForm(eventItem)}>
                        Éditer
                      </button>
                      <button
                        className="admin-events__btn-icon admin-events__btn-icon--delete"
                        onClick={() => setDeleteTarget(eventItem)}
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

      {/* Modern Bento Modal Luxury Gold & Black */}
      {isFormOpen && (
        <div className="admin-events__modal-overlay" onClick={() => setIsFormOpen(false)}>
          <form
            className="admin-events__form"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmit}
          >
            <div className="admin-events__form-header">
              <h2>{editingId ? "Édition de l'Événement" : "Créer un Événement D'Exception"}</h2>
            </div>

            {formError && <div className="admin-events__form-error">{formError}</div>}

            <div className="admin-events__grid">
              {/* Full Row: Titre */}
              <div className="admin-events__field admin-events__grid--full">
                <label>Titre de l'événement *</label>
                <input
                  type="text"
                  value={form.titre}
                  onChange={(e) => setForm((p) => ({ ...p, titre: e.target.value }))}
                  required
                />
              </div>

              {/* Full Row: Description */}
              <div className="admin-events__field admin-events__grid--full">
                <label>Description *</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                  rows={3}
                  required
                />
              </div>

              {/* Col 1: Date */}
              <div className="admin-events__field">
                <label>Date *</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
                  required
                />
              </div>

              {/* Col 2: Heure */}
              <div className="admin-events__field">
                <label>Heure</label>
                <input
                  type="time"
                  value={form.heure ?? ""}
                  onChange={(e) => setForm((p) => ({ ...p, heure: e.target.value || null }))}
                />
              </div>

              {/* Col 1: Lieu */}
              <div className="admin-events__field">
                <label>Lieu</label>
                <input
                  type="text"
                  value={form.lieu ?? ""}
                  onChange={(e) => setForm((p) => ({ ...p, lieu: e.target.value || null }))}
                />
              </div>

              {/* Col 2: Organisateur */}
              <div className="admin-events__field">
                <label>Organisateur</label>
                <input
                  type="text"
                  value={form.organisateur ?? ""}
                  onChange={(e) => setForm((p) => ({ ...p, organisateur: e.target.value || null }))}
                />
              </div>

              {/* Col 1: Catégorie */}
              <div className="admin-events__field">
                <label>Catégorie</label>
                <input
                  type="text"
                  value={form.categorie ?? ""}
                  onChange={(e) => setForm((p) => ({ ...p, categorie: e.target.value || null }))}
                  placeholder="Gala, Conférence, Soirée..."
                />
              </div>

              {/* Col 2: Places */}
              <div className="admin-events__field">
                <label>Nombre de places</label>
                <input
                  type="number"
                  min="0"
                  value={form.nombrePlaces ?? ""}
                  onChange={(e) =>
                    setForm((p) => ({
                      ...p,
                      nombrePlaces: e.target.value ? Number(e.target.value) : null,
                    }))
                  }
                />
              </div>

              {/* Col 1: Statut */}
              <div className="admin-events__field">
                <label>Statut</label>
                <select
                  value={form.statut}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, statut: e.target.value as EventFormData["statut"] }))
                  }
                >
                  {EVENT_STATUSES.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Col 2: Inscription Link */}
              <div className="admin-events__field">
                <label>Lien d'inscription</label>
                <input
                  type="url"
                  value={form.lienInscription ?? ""}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, lienInscription: e.target.value || null }))
                  }
                  placeholder="https://..."
                />
              </div>

              {/* Full Row: Checkbox Visibilité */}
              <div className="admin-events__grid--full">
                <div className="admin-events__checkbox-container">
                  <input
                    type="checkbox"
                    id="publieCheck"
                    checked={form.publie}
                    onChange={(e) => setForm((p) => ({ ...p, publie: e.target.checked }))}
                  />
                  <label htmlFor="publieCheck" style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--ae-gold-light)", cursor: "pointer" }}>
                    Publier immédiatement sur la vitrine publique
                  </label>
                </div>
              </div>

              {/* Full Row: Image Upload */}
              <div className="admin-events__field admin-events__grid--full">
                <label>Visuel de l'événement (JPEG, PNG)</label>
                <div className="admin-events__upload-zone">
                  <input type="file" accept="image/jpeg,image/png" onChange={handleImageChange} />
                  {isUploading && <p style={{ fontSize: "0.8rem", color: "var(--ae-gold-light)", margin: "4px 0 0 0" }}>Transfert en cours...</p>}
                </div>
                {form.image && (
                  <div style={{ marginTop: "10px" }}>
                    <img
                      src={`http://localhost:4000${form.image}`}
                      alt="Aperçu"
                      style={{ height: "64px", borderRadius: "8px", border: "1px solid var(--ae-border-gold)", objectFit: "cover" }}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Actions Footer */}
            <div className="admin-events__form-actions">
              <button type="button" className="admin-events__btn-cancel" onClick={() => setIsFormOpen(false)}>
                Annuler
              </button>
              <button type="submit" className="admin-events__btn-save" disabled={isSaving || isUploading}>
                {isSaving ? "Enregistrement..." : "Enregistrer"}
              </button>
            </div>
          </form>
        </div>
      )}

      {deleteTarget && (
        <ConfirmDialog
          message={`Voulez-vous supprimer l'événement "${deleteTarget.titre}" ?`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
