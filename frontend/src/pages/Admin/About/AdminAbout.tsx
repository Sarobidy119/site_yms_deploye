import { useEffect, useState, type FormEvent } from "react";
import { fetchAdminAbout, updateAbout, uploadAboutImage } from "@/services/aboutService";
import { API_BASE_URL } from "@/config/api";
import type { AboutFormData } from "@/interfaces/about.types";
import "./AdminAbout.css";

const EMPTY_FORM: AboutFormData = {
  titre: "",
  description: "",
  mission: null,
  vision: null,
  valeurs: null,
  image: null,
};

export function AdminAbout() {
  const [form, setForm] = useState<AboutFormData>(EMPTY_FORM);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchAdminAbout()
      .then((about) => {
        setForm({
          titre: about.titre,
          description: about.description,
          mission: about.mission,
          vision: about.vision,
          valeurs: about.valeurs,
          image: about.image,
        });
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Erreur de chargement."))
      .finally(() => setIsLoading(false));
  }, []);

  async function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError(null);
    try {
      const url = await uploadAboutImage(file);
      setForm((prev) => ({ ...prev, image: url }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'upload de l'image.");
    } finally {
      setIsUploading(false);
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!form.titre.trim() || !form.description.trim()) {
      setError("Le titre et la description sont obligatoires.");
      return;
    }

    setIsSaving(true);
    try {
      await updateAbout(form);
      setSuccessMessage("Page À propos mise à jour avec succès.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'enregistrement.");
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) return <p className="admin-about__loading">Chargement...</p>;

  return (
    <div className="admin-about">
      <h1>À propos</h1>
      <p className="admin-about__subtitle">
        Gérez le contenu de la page "À propos" du site public.
      </p>

      <form className="admin-about__form" onSubmit={handleSubmit}>
        {error && <div className="admin-about__error">{error}</div>}
        {successMessage && <div className="admin-about__success">{successMessage}</div>}

        <label className="admin-about__field--full">
          Titre *
          <input
            type="text"
            value={form.titre}
            onChange={(e) => setForm((p) => ({ ...p, titre: e.target.value }))}
            required
          />
        </label>

        <label className="admin-about__field--full">
          Description *
          <textarea
            value={form.description}
            onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            rows={4}
            required
          />
        </label>

        <label>
          Mission
          <textarea
            value={form.mission ?? ""}
            onChange={(e) => setForm((p) => ({ ...p, mission: e.target.value || null }))}
            rows={3}
          />
        </label>

        <label>
          Vision
          <textarea
            value={form.vision ?? ""}
            onChange={(e) => setForm((p) => ({ ...p, vision: e.target.value || null }))}
            rows={3}
          />
        </label>

        <label className="admin-about__field--full">
          Valeurs
          <textarea
            value={form.valeurs ?? ""}
            onChange={(e) => setForm((p) => ({ ...p, valeurs: e.target.value || null }))}
            rows={3}
          />
        </label>

        <div className="admin-about__field--full">
          <label>
            Image
            <input type="file" accept="image/jpeg,image/png" onChange={handleImageChange} />
          </label>

          {isUploading && <p className="admin-about__uploading">Envoi de l'image...</p>}

          {form.image && (
            <div className="admin-about__preview">
              <img src={`${API_BASE_URL.replace(/\/api$/, "")}${form.image}`} alt="Aperçu" />
            </div>
          )}
        </div>

        <div className="admin-about__form-actions">
          <button type="submit" disabled={isSaving || isUploading}>
            {isSaving ? "Enregistrement..." : "Enregistrer les modifications"}
          </button>
        </div>
      </form>
    </div>
  );
}
