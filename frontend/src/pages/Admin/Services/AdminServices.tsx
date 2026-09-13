import { useEffect, useState, type FormEvent } from "react";
import {
  fetchServices,
  createService,
  updateService,
  deleteService,
  uploadServiceImage,
} from "@/services/serviceService";
import type { Service, ServiceFormData } from "@/interfaces/service.types";
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog";
import { resolveMediaUrl } from "@/utils/media";
import "./AdminServices.css";

const EMPTY_FORM: ServiceFormData = {
  titre: "",
  type: "",
  description: "",
  description1: null,
  description2: null,
  description3: null,
  image: null,
  icone: null,
  ordre: 0,
  statut: true,
};

/** Tronque un texte à N caractères et ajoute "..." si nécessaire. */
function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + "...";
}

export function AdminServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<ServiceFormData>(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<Service | null>(null);

  function loadServices() {
    setIsLoading(true);
    fetchServices()
      .then(setServices)
      .catch((err) => setError(err instanceof Error ? err.message : "Erreur de chargement."))
      .finally(() => setIsLoading(false));
  }

  useEffect(loadServices, []);

  function openCreateForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setIsFormOpen(true);
  }

  function openEditForm(service: Service) {
    setEditingId(service.id);
    setForm({
      titre: service.titre,
      type: service.type,
      description: service.description,
      description1: service.description1,
      description2: service.description2,
      description3: service.description3,
      image: service.image,
      icone: service.icone,
      ordre: service.ordre,
      statut: service.statut,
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
      const url = await uploadServiceImage(file);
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

    if (!form.titre.trim() || !form.type.trim() || !form.description.trim()) {
      setFormError("Le titre, le type et la grande description sont obligatoires.");
      return;
    }

    setIsSaving(true);
    try {
      if (editingId) {
        await updateService(editingId, form);
      } else {
        await createService(form);
      }
      setIsFormOpen(false);
      loadServices();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Erreur lors de l'enregistrement.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    try {
      await deleteService(deleteTarget.id);
      setDeleteTarget(null);
      loadServices();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la suppression.");
      setDeleteTarget(null);
    }
  }

  return (
    <div className="admin-services">
      <div className="admin-services__header">
  <div>
    <h1 className="admin-services__title">Services</h1>
    <p className="admin-services__subtitle">
      Gérez les services affichés sur votre plateforme.
    </p>
  </div>
  <button className="admin-services__add-btn" onClick={openCreateForm}>
    + Ajouter un service
  </button>
</div>

      {isLoading && <p className="admin-services__loading">Chargement...</p>}
      {error && <p className="admin-services__error">{error}</p>}

      {!isLoading && !error && (
        <>
          {services.length === 0 ? (
            <p className="admin-services__empty">Aucun service pour le moment.</p>
          ) : (
            <div className="admin-services__grid">
              {services.map((service) => (
                <div className="admin-services__card" key={service.id}>
                  <div className="admin-services__card-media">
                    {service.image ? (
                      <img
                        src={resolveMediaUrl(service.image)}
                        alt={service.titre}
                        className="admin-services__card-img"
                      />
                    ) : (
                      <div className="admin-services__card-placeholder">Aucune image</div>
                    )}
                    <span
                      className={`admin-services__badge ${
                        service.statut
                          ? "admin-services__badge--active"
                          : "admin-services__badge--inactive"
                      }`}
                    >
                      {service.statut ? "Actif" : "Inactif"}
                    </span>
                  </div>

                  <div className="admin-services__card-content">
                    <div className="admin-services__card-header">
                      <span className="admin-services__type-tag">{service.type}</span>
                      <span className="admin-services__ordre-tag">Ordre : {service.ordre}</span>
                    </div>

                    <h3 className="admin-services__card-title">{service.titre}</h3>

                    <p className="admin-services__card-description">
                      {truncate(service.description, 100)}
                    </p>

                    <div className="admin-services__card-actions">
                      <button
                        className="admin-services__btn-edit"
                        onClick={() => openEditForm(service)}
                      >
                        Modifier
                      </button>
                      <button
                        className="admin-services__btn-delete"
                        onClick={() => setDeleteTarget(service)}
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {isFormOpen && (
        <div className="admin-services__modal-overlay" onClick={() => setIsFormOpen(false)}>
          <form
            className="admin-services__form"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmit}
          >
            <h2>{editingId ? "Modifier le service" : "Ajouter un service"}</h2>

            {formError && <div className="admin-services__form-error">{formError}</div>}

            <label>
              Titre *
              <input
                type="text"
                value={form.titre}
                onChange={(e) => setForm((p) => ({ ...p, titre: e.target.value }))}
                required
              />
            </label>

            <label>
              Type de service *
              <input
                type="text"
                value={form.type}
                onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
                placeholder="Ex: Formation, Accompagnement, Atelier..."
                required
              />
            </label>

            <label>
              Grande description *
              <textarea
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
                rows={4}
                required
              />
            </label>

            <label>
              Description 1
              <textarea
                value={form.description1 ?? ""}
                onChange={(e) => setForm((p) => ({ ...p, description1: e.target.value || null }))}
                rows={2}
              />
            </label>

            <label>
              Description 2
              <textarea
                value={form.description2 ?? ""}
                onChange={(e) => setForm((p) => ({ ...p, description2: e.target.value || null }))}
                rows={2}
              />
            </label>

            <label>
              Description 3
              <textarea
                value={form.description3 ?? ""}
                onChange={(e) => setForm((p) => ({ ...p, description3: e.target.value || null }))}
                rows={2}
              />
            </label>

            <label>
              Ordre d'affichage
              <input
                type="number"
                value={form.ordre}
                onChange={(e) => setForm((p) => ({ ...p, ordre: Number(e.target.value) }))}
              />
            </label>

            <label className="admin-services__checkbox">
              <input
                type="checkbox"
                checked={form.statut}
                onChange={(e) => setForm((p) => ({ ...p, statut: e.target.checked }))}
              />
              Service actif (visible sur le site public)
            </label>

            <label>
              Image
              <input type="file" accept="image/jpeg,image/png" onChange={handleImageChange} />
            </label>

            {isUploading && <p className="admin-services__uploading">Envoi de l'image...</p>}

            {form.image && (
              <div className="admin-services__preview">
                <img src={resolveMediaUrl(form.image)} alt="Aperçu" />
              </div>
            )}

            <div className="admin-services__form-actions">
              <button type="button" onClick={() => setIsFormOpen(false)}>
                Annuler
              </button>
              <button type="submit" disabled={isSaving || isUploading}>
                {isSaving ? "Enregistrement..." : "Enregistrer"}
              </button>
            </div>
          </form>
        </div>
      )}

      {deleteTarget && (
        <ConfirmDialog
          message={`Supprimer le service "${deleteTarget.titre}" ? Cette action est irréversible.`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}