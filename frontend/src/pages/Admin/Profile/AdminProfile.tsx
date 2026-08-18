import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { fetchProfile, updateProfile } from "@/services/profileService";
import { useAdminAuth } from "@/context/AdminAuthContext";
import "./AdminProfile.css";

export function AdminProfile() {
  const { logout } = useAdminAuth();
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [nom, setNom] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  // Toggles pour afficher/masquer le mot de passe
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchProfile()
      .then((profile) => {
        setEmail(profile.email);
        setNom(profile.nom ?? "");
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Erreur de chargement du profil."))
      .finally(() => setIsLoading(false));
  }, []);

  // Génération des initiales pour l'avatar
  const getInitials = () => {
    if (nom.trim()) {
      return nom
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
    }
    return email ? email[0].toUpperCase() : "A";
  };

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!currentPassword.trim()) {
      setError("Le mot de passe actuel est obligatoire pour enregistrer les modifications.");
      return;
    }

    if (newPassword && newPassword !== confirmNewPassword) {
      setError("Le nouveau mot de passe et sa confirmation ne correspondent pas.");
      return;
    }

    if (newPassword && newPassword.length < 8) {
      setError("Le nouveau mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    setIsSaving(true);
    try {
      await updateProfile({
        email,
        nom,
        currentPassword,
        newPassword: newPassword || undefined,
      });

      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");

      if (newPassword) {
        setSuccessMessage("Mot de passe modifié avec succès. Redirection en cours...");
        setTimeout(() => {
          logout();
          navigate("/admin/login");
        }, 2000);
      } else {
        setSuccessMessage("Profil mis à jour avec succès.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la mise à jour du profil.");
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return (
      <div className="admin-profile-loading">
        <div className="admin-profile-spinner" />
        <p>Chargement de votre profil...</p>
      </div>
    );
  }

  return (
    <div className="admin-profile-page">
      {/* HEADER AVATAR EN HAUTEUR ET LARGEUR MAX MALE */}
      <header className="admin-profile__header">
        <div className="admin-profile__avatar">{getInitials()}</div>
        <div className="admin-profile__header-info">
          <h1>{nom || "Administrateur"}</h1>
          <p>{email}</p>
        </div>
      </header>

      {/* ALERTS DE RETOUR */}
      {error && (
        <div className="admin-profile__alert admin-profile__alert--error">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      {successMessage && (
        <div className="admin-profile__alert admin-profile__alert--success">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <span>{successMessage}</span>
        </div>
      )}

      {/* FORMULAIRE LARGE DESKTOP (GRID 2 COLONNES) */}
      <form className="admin-profile__form" onSubmit={handleSubmit}>
        <div className="admin-profile__grid">
          {/* COLONNE GAUCHE: INFOS PERSONNELLES */}
          <fieldset className="admin-profile__fieldset">
            <legend className="admin-profile__legend">Informations personnelles</legend>

            <div className="admin-profile__field">
              <label htmlFor="nom">Nom complet</label>
              <input
                id="nom"
                type="text"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                placeholder="Ex: Fanomezantsoa Fiderana"
              />
            </div>

            <div className="admin-profile__field">
              <label htmlFor="email">Adresse Email *</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@domaine.com"
              />
            </div>
          </fieldset>

          {/* COLONNE DROITE: SÉCURITÉ & CHANGER MOT DE PASSE */}
          <fieldset className="admin-profile__fieldset">
            <legend className="admin-profile__legend">Changer le mot de passe</legend>

            <div className="admin-profile__field">
              <label htmlFor="newPassword">Nouveau mot de passe</label>
              <div className="admin-profile__password-input">
                <input
                  id="newPassword"
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Laisser vide pour ne pas modifier"
                  minLength={8}
                />
                <button
                  type="button"
                  className="admin-profile__toggle-pwd"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                >
                  {showNewPassword ? "Masquer" : "Afficher"}
                </button>
              </div>
            </div>

            {newPassword && (
              <div className="admin-profile__field">
                <label htmlFor="confirmNewPassword">Confirmer le nouveau mot de passe *</label>
                <input
                  id="confirmNewPassword"
                  type="password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  required
                  placeholder="Répétez le nouveau mot de passe"
                />
              </div>
            )}
          </fieldset>
        </div>

        {/* SECTION BASSE: CONFIRMATION OBLIGATOIRE */}
        <fieldset className="admin-profile__fieldset admin-profile__fieldset--confirm">
          <legend className="admin-profile__legend admin-profile__legend--confirm">
            Validation sécurisée
          </legend>
          <div className="admin-profile__confirm-content">
            <p className="admin-profile__confirm-desc">
              Veuillez saisir votre mot de passe actuel pour confirmer vos modifications.
            </p>

            <div className="admin-profile__field admin-profile__field--inline">
              <div className="admin-profile__password-input">
                <input
                  id="currentPassword"
                  type={showCurrentPassword ? "text" : "password"}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Mot de passe actuel *"
                  required
                />
                <button
                  type="button"
                  className="admin-profile__toggle-pwd"
                  onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                >
                  {showCurrentPassword ? "Masquer" : "Afficher"}
                </button>
              </div>

              <button type="submit" className="admin-profile__btn-submit" disabled={isSaving}>
                {isSaving ? "Enregistrement..." : "Enregistrer les modifications"}
              </button>
            </div>
          </div>
        </fieldset>
      </form>
    </div>
  );
}