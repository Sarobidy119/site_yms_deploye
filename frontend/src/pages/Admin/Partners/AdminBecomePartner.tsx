import { useEffect, useState, type FormEvent } from "react";
import { fetchBecomePartner, updateBecomePartner } from "@/services/becomePartnerService";
import type { BecomePartnerFormData } from "@/interfaces/becomePartner.types";
import "./AdminBecomePartner.css";

const EMPTY_FORM: BecomePartnerFormData = {
  titre: "",
  description: null,
  boutonTexte: null,
  boutonLien: null,
  actif: true,
};

export function AdminBecomePartner() {
  const [form, setForm] = useState<BecomePartnerFormData>(EMPTY_FORM);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchBecomePartner()
      .then((data) =>
        setForm({
          titre: data.titre,
          description: data.description,
          boutonTexte: data.boutonTexte,
          boutonLien: data.boutonLien,
          actif: data.actif,
        })
      )
      .catch((err) => setError(err instanceof Error ? err.message : "Erreur de chargement."))
      .finally(() => setIsLoading(false));
  }, []);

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
      await updateBecomePartner(form);
      setSuccessMessage("Section \"Devenir partenaire\" mise à jour avec succès.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'enregistrement.");
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return (
      <div className="admin-become-partner">
        <p style={{ color: "var(--abp-gold-light)", fontFamily: "var(--abp-font-body)" }}>
          Chargement du module...
        </p>
      </div>
    );
  }

  return (
    <div className="admin-become-partner">
      <div className="admin-become-partner__header">
        <h2>Section "Devenir Partenaire"</h2>
        <p className="admin-become-partner__subtitle">
          Configuration du bloc d'appel à l'action affiché sur la vitrine publique.
        </p>
      </div>

      <div className="admin-become-partner__grid">
        {/* FORMULAIRE BENTO */}
        <form className="admin-become-partner__form-card" onSubmit={handleSubmit}>
          {error && (
            <div className="admin-become-partner__alert admin-become-partner__alert--error">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {successMessage && (
            <div className="admin-become-partner__alert admin-become-partner__alert--success">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
              </svg>
              <span>{successMessage}</span>
            </div>
          )}

          <div className="admin-become-partner__field">
            <label>Titre Principal *</label>
            <input
              type="text"
              value={form.titre}
              onChange={(e) => setForm((p) => ({ ...p, titre: e.target.value }))}
              placeholder="Ex: Rejoignez notre réseau de partenaires"
              required
            />
          </div>

          <div className="admin-become-partner__field">
            <label>Description</label>
            <textarea
              value={form.description ?? ""}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value || null }))}
              rows={4}
              placeholder="Ex: Développez des opportunités stratégiques avec notre établissement..."
            />
          </div>

          <div className="admin-become-partner__field">
            <label>Texte du Bouton</label>
            <input
              type="text"
              value={form.boutonTexte ?? ""}
              onChange={(e) => setForm((p) => ({ ...p, boutonTexte: e.target.value || null }))}
              placeholder="Ex: Devenir Partenaire"
            />
          </div>

          <div className="admin-become-partner__field">
            <label>Lien de Destination</label>
            <input
              type="text"
              value={form.boutonLien ?? ""}
              onChange={(e) => setForm((p) => ({ ...p, boutonLien: e.target.value || null }))}
              placeholder="Ex: /contact ou https://..."
            />
          </div>

          <div className="admin-become-partner__toggle-box">
            <span className="admin-become-partner__toggle-label">
              Afficher sur le site public
            </span>
            <input
              type="checkbox"
              className="admin-become-partner__checkbox"
              checked={form.actif}
              onChange={(e) => setForm((p) => ({ ...p, actif: e.target.checked }))}
            />
          </div>

          <button
            type="submit"
            className="admin-become-partner__btn-submit"
            disabled={isSaving}
          >
            {isSaving ? "Enregistrement..." : "Enregistrer la Configuration"}
          </button>
        </form>

        {/* CARTE D'APERÇU EN DIRECT (LIVE PREVIEW) */}
        <div className="admin-become-partner__preview-card">
          <span className="admin-become-partner__preview-tag">Aperçu en Direct</span>
          <h3 className="admin-become-partner__preview-title">
            {form.titre.trim() ? form.titre : "Titre de la section"}
          </h3>
          <p className="admin-become-partner__preview-desc">
            {form.description?.trim()
              ? form.description
              : "La description apparaîtra ici telle qu'elle sera vue par vos visiteurs."}
          </p>
          {form.boutonTexte && (
            <span className="admin-become-partner__preview-btn">
              {form.boutonTexte}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}