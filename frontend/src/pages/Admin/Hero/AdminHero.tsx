import { useEffect, useState, type FormEvent } from "react";
import {
  fetchHero,
  updateHero,
  uploadHeroImage,
  uploadHeroVideo,
  addHeroYoutubeVideo,
} from "@/services/heroService";
import type { HeroFormData, HeroMediaType } from "@/interfaces/hero.types";
import "./AdminHero.css";

const EMPTY_FORM: HeroFormData = {
  titre: "",
  sousTitre: null,
  mediaType: "IMAGE",
  mediaUrl: null,
  boutonTexte: null,
  boutonLien: null,
  actif: true,
};

export function AdminHero() {
  const [form, setForm] = useState<HeroFormData>(EMPTY_FORM);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [youtubeInput, setYoutubeInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchHero()
      .then((hero) => {
        setForm({
          titre: hero.titre,
          sousTitre: hero.sousTitre,
          mediaType: hero.mediaType,
          mediaUrl: hero.mediaUrl,
          boutonTexte: hero.boutonTexte,
          boutonLien: hero.boutonLien,
          actif: hero.actif,
        });
        if (hero.mediaType === "VIDEO_YOUTUBE") setYoutubeInput(hero.mediaUrl ?? "");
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
      const url = await uploadHeroImage(file);
      setForm((prev) => ({ ...prev, mediaUrl: url, mediaType: "IMAGE" }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'upload de l'image.");
    } finally {
      setIsUploading(false);
    }
  }

  async function handleVideoFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setError(null);
    try {
      const url = await uploadHeroVideo(file);
      setForm((prev) => ({ ...prev, mediaUrl: url, mediaType: "VIDEO_UPLOAD" }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'upload de la vidéo.");
    } finally {
      setIsUploading(false);
    }
  }

  async function handleYoutubeValidate() {
    if (!youtubeInput.trim()) return;

    setIsUploading(true);
    setError(null);
    try {
      const url = await addHeroYoutubeVideo(youtubeInput.trim());
      setForm((prev) => ({ ...prev, mediaUrl: url, mediaType: "VIDEO_YOUTUBE" }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "URL YouTube invalide.");
    } finally {
      setIsUploading(false);
    }
  }

  function removeMedia() {
    setForm((prev) => ({ ...prev, mediaUrl: null }));
    setYoutubeInput("");
  }

  function selectMediaMode(mode: HeroMediaType) {
    setForm((prev) => ({ ...prev, mediaType: mode, mediaUrl: null }));
    setYoutubeInput("");
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!form.titre.trim()) {
      setError("Le titre est obligatoire.");
      return;
    }

    setIsSaving(true);
    try {
      await updateHero(form);
      setSuccessMessage("Contenu de l'accueil mis à jour avec succès.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'enregistrement.");
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) return <p>Chargement...</p>;

  return (
    <div className="admin-hero">
      <h1>Accueil — Section Hero</h1>
      <p className="admin-hero__subtitle">
        Gérez le contenu principal affiché en haut de la page d'accueil du site public.
      </p>

      <form className="admin-hero__form" onSubmit={handleSubmit}>
        {error && <div className="admin-hero__error">{error}</div>}
        {successMessage && <div className="admin-hero__success">{successMessage}</div>}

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
          Sous-titre
          <textarea
            value={form.sousTitre ?? ""}
            onChange={(e) => setForm((p) => ({ ...p, sousTitre: e.target.value || null }))}
            rows={2}
          />
        </label>

        <label>
          Texte du bouton
          <input
            type="text"
            value={form.boutonTexte ?? ""}
            onChange={(e) => setForm((p) => ({ ...p, boutonTexte: e.target.value || null }))}
            placeholder="Ex: Découvrir nos services"
          />
        </label>

        <label>
          Lien du bouton
          <input
            type="text"
            value={form.boutonLien ?? ""}
            onChange={(e) => setForm((p) => ({ ...p, boutonLien: e.target.value || null }))}
            placeholder="/services"
          />
        </label>

        <label className="admin-hero__checkbox">
          <input
            type="checkbox"
            checked={form.actif}
            onChange={(e) => setForm((p) => ({ ...p, actif: e.target.checked }))}
          />
          Hero actif (visible sur le site public)
        </label>

        {/* --- Section média : image OU vidéo uploadée OU YouTube --- */}
        <div className="admin-hero__media-section">
          <p className="admin-hero__media-title">Média du Hero</p>

          {form.mediaUrl ? (
            <div className="admin-hero__media-current">
              {form.mediaType === "IMAGE" && (
                <img src={`http://localhost:4000${form.mediaUrl}`} alt="Aperçu Hero" />
              )}
              {form.mediaType === "VIDEO_UPLOAD" && (
                <video src={`http://localhost:4000${form.mediaUrl}`} controls />
              )}
              {form.mediaType === "VIDEO_YOUTUBE" && (
                <p className="admin-hero__youtube-current">▶️ Vidéo YouTube : {form.mediaUrl}</p>
              )}
              <button type="button" onClick={removeMedia}>
                Retirer ce média
              </button>
            </div>
          ) : (
            <>
              <div className="admin-hero__media-tabs">
                <button
                  type="button"
                  className={form.mediaType === "IMAGE" ? "active" : ""}
                  onClick={() => selectMediaMode("IMAGE")}
                >
                  Image
                </button>
                <button
                  type="button"
                  className={form.mediaType === "VIDEO_UPLOAD" ? "active" : ""}
                  onClick={() => selectMediaMode("VIDEO_UPLOAD")}
                >
                  Vidéo uploadée
                </button>
                <button
                  type="button"
                  className={form.mediaType === "VIDEO_YOUTUBE" ? "active" : ""}
                  onClick={() => selectMediaMode("VIDEO_YOUTUBE")}
                >
                  YouTube
                </button>
              </div>

              {form.mediaType === "IMAGE" && (
                <label>
                  Choisir une image (JPG, PNG)
                  <input type="file" accept="image/jpeg,image/png" onChange={handleImageChange} />
                </label>
              )}

              {form.mediaType === "VIDEO_UPLOAD" && (
                <label>
                  Choisir une vidéo (MP4, MOV, AVI, WEBM)
                  <input
                    type="file"
                    accept="video/mp4,video/quicktime,video/x-msvideo,video/webm"
                    onChange={handleVideoFileChange}
                  />
                </label>
              )}

              {form.mediaType === "VIDEO_YOUTUBE" && (
                <>
                  <label>
                    Lien YouTube
                    <input
                      type="url"
                      value={youtubeInput}
                      onChange={(e) => setYoutubeInput(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=..."
                    />
                  </label>
                  <button
                    type="button"
                    className="admin-hero__youtube-btn"
                    onClick={handleYoutubeValidate}
                    disabled={isUploading || !youtubeInput.trim()}
                  >
                    Valider le lien
                  </button>
                </>
              )}

              {isUploading && (
                <p className="admin-hero__uploading">Traitement du média en cours...</p>
              )}
            </>
          )}
        </div>

        <div className="admin-hero__form-actions">
          <button type="submit" disabled={isSaving || isUploading}>
            {isSaving ? "Enregistrement..." : "Enregistrer les modifications"}
          </button>
        </div>
      </form>
    </div>
  );
}