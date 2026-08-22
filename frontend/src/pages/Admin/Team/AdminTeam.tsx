import { useEffect, useState, type FormEvent } from "react";
import {
  fetchTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
  uploadTeamMemberPhoto,
} from "@/services/teamMemberService";
import type { TeamMember, TeamMemberFormData } from "@/interfaces/teamMember.types";
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog";
import { resolveMediaUrl } from "@/utils/media";
import "./AdminTeam.css";

const EMPTY_FORM: TeamMemberFormData = {
  nom: "",
  prenom: "",
  poste: "",
  photo: null,
  linkedin: null,
  bio: null,
  ordre: 0,
  statut: true,
};

export function AdminTeam() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<TeamMemberFormData>(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<TeamMember | null>(null);

  function loadMembers() {
    setIsLoading(true);
    fetchTeamMembers()
      .then(setMembers)
      .catch((err) => setError(err instanceof Error ? err.message : "Erreur de chargement."))
      .finally(() => setIsLoading(false));
  }

  useEffect(loadMembers, []);

  function openCreateForm() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setIsFormOpen(true);
  }

  function openEditForm(member: TeamMember) {
    setEditingId(member.id);
    setForm({
      nom: member.nom,
      prenom: member.prenom,
      poste: member.poste,
      photo: member.photo,
      linkedin: member.linkedin,
      bio: member.bio,
      ordre: member.ordre,
      statut: member.statut,
    });
    setFormError(null);
    setIsFormOpen(true);
  }

  async function handlePhotoChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setFormError(null);
    try {
      const url = await uploadTeamMemberPhoto(file);
      setForm((prev) => ({ ...prev, photo: url }));
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Erreur lors de l'upload de la photo.");
    } finally {
      setIsUploading(false);
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setFormError(null);

    if (!form.nom.trim() || !form.prenom.trim() || !form.poste.trim()) {
      setFormError("Le nom, le prénom et le poste sont obligatoires.");
      return;
    }

    setIsSaving(true);
    try {
      if (editingId) {
        await updateTeamMember(editingId, form);
      } else {
        await createTeamMember(form);
      }
      setIsFormOpen(false);
      loadMembers();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Erreur lors de l'enregistrement.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    try {
      await deleteTeamMember(deleteTarget.id);
      setDeleteTarget(null);
      loadMembers();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la suppression.");
      setDeleteTarget(null);
    }
  }

  return (
    <div className="admin-team">
      <div className="admin-team__header">
        <h1>Équipe</h1>
        <button className="admin-team__add-btn" onClick={openCreateForm}>
          <span>+</span> Ajouter un membre
        </button>
      </div>

      {isLoading && <p style={{ color: "var(--gold-primary)", textAlign: "center" }}>Chargement de l'équipe...</p>}
      {error && <p className="admin-team__error">{error}</p>}

      {!isLoading && !error && (
        <div className="admin-team__grid">
          {members.length === 0 && (
            <p className="admin-team__empty">Aucun membre d'équipe pour le moment.</p>
          )}

          {members.map((member) => (
            <div className="admin-team__card" key={member.id}>
              <div>
                <div className="admin-team__card-photo">
                  {member.photo ? (
                    <img src={resolveMediaUrl(member.photo)} alt={`${member.prenom} ${member.nom}`} />
                  ) : (
                    <span>{member.prenom[0]}{member.nom[0]}</span>
                  )}
                </div>

                <div className="admin-team__card-body">
                  <h3>{member.prenom} {member.nom}</h3>
                  <p className="admin-team__card-poste">{member.poste}</p>

                  <span
                    className={
                      member.statut
                        ? "admin-team__badge admin-team__badge--active"
                        : "admin-team__badge admin-team__badge--inactive"
                    }
                  >
                    {member.statut ? "Actif" : "Inactif"}
                  </span>
                </div>
              </div>

              <div className="admin-team__card-actions">
                <button onClick={() => openEditForm(member)}>Modifier</button>
                <button
                  className="admin-team__delete-btn"
                  onClick={() => setDeleteTarget(member)}
                >
                  Supprimer
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isFormOpen && (
        <div className="admin-team__modal-overlay" onClick={() => setIsFormOpen(false)}>
          <form
            className="admin-team__form"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmit}
          >
            <h2>{editingId ? "Modifier le membre" : "Ajouter un membre"}</h2>

            {formError && <div className="admin-team__form-error">{formError}</div>}

            <label>
              Prénom *
              <input
                type="text"
                value={form.prenom}
                onChange={(e) => setForm((p) => ({ ...p, prenom: e.target.value }))}
                required
              />
            </label>

            <label>
              Nom *
              <input
                type="text"
                value={form.nom}
                onChange={(e) => setForm((p) => ({ ...p, nom: e.target.value }))}
                required
              />
            </label>

            <label>
              Poste / Rôle *
              <input
                type="text"
                value={form.poste}
                onChange={(e) => setForm((p) => ({ ...p, poste: e.target.value }))}
                placeholder="Ex: Directeur exécutif, Coordinateur..."
                required
              />
            </label>

            <label>
              Lien LinkedIn
              <input
                type="url"
                value={form.linkedin ?? ""}
                onChange={(e) => setForm((p) => ({ ...p, linkedin: e.target.value || null }))}
                placeholder="https://linkedin.com/in/..."
              />
            </label>

            <label>
              Courte biographie
              <textarea
                value={form.bio ?? ""}
                onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value || null }))}
                rows={3}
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

            <label className="admin-team__checkbox">
              <input
                type="checkbox"
                checked={form.statut}
                onChange={(e) => setForm((p) => ({ ...p, statut: e.target.checked }))}
              />
              Membre actif (visible sur le site public)
            </label>

            <label>
              Photo de profil
              <input type="file" accept="image/jpeg,image/png" onChange={handlePhotoChange} />
            </label>

            {isUploading && <p className="admin-team__uploading">Envoi de la photo...</p>}

            {form.photo && (
              <div className="admin-team__preview">
                <img src={resolveMediaUrl(form.photo)} alt="Aperçu" />
              </div>
            )}

            <div className="admin-team__form-actions">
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
          message={`Supprimer ${deleteTarget.prenom} ${deleteTarget.nom} de l'équipe ? Cette action est irréversible.`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
