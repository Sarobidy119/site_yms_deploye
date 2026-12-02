import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from "react";
import {
  BookOpen,
  Building2,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Loader2,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  User,
  X,
} from "lucide-react";
import { useEventRegistration } from "@/context/EventRegistrationContext";
import { submitEventRegistration } from "@/services/eventRegistrationService";
import type { EventRegistrationResponse } from "@/interfaces/eventRegistration.types";
import { resolveMediaUrl } from "@/utils/media";
import "./EventRegistrationModal.css";

type EducationCycle = "Primaire" | "Collège" | "Lycée";

const EDUCATION_CYCLES: EducationCycle[] = ["Primaire", "Collège", "Lycée"];

const CYCLE_CLASS_OPTIONS: Record<EducationCycle, string[]> = {
  Primaire: ["CP1 (11ème)", "CP2 (10ème)", "CE (9ème)", "CM1 (8ème)", "CM2 (7ème)"],
  Collège: ["6ème", "5ème", "4ème", "3ème"],
  Lycée: ["Seconde", "Première", "Terminale"],
};

interface RegistrationFormState {
  nom: string;
  sexe: "Homme" | "Femme" | "";
  adresse: string;
  telephone: string;
  typeTelephone: "Parent" | "Personnel" | "";
  etablissement: string;
  cycle: EducationCycle | "";
  niveauPrecision: string;
  age: string;
}

const INITIAL_FORM: RegistrationFormState = {
  nom: "",
  sexe: "",
  adresse: "",
  telephone: "",
  typeTelephone: "",
  etablissement: "",
  cycle: "",
  niveauPrecision: "",
  age: "",
};

function sanitizeDigits(value: string, maxLength: number): string {
  return value.replace(/\D/g, "").slice(0, maxLength);
}

const MAX_PORTRAIT_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} Ko`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
}

export function EventRegistrationModal() {
  const { isOpen, closeModal } = useEventRegistration();

  const [form, setForm] = useState<RegistrationFormState>(INITIAL_FORM);
  const [portraitFile, setPortraitFile] = useState<File | null>(null);
  const [portraitPreview, setPortraitPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<EventRegistrationResponse | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!portraitFile) {
      setPortraitPreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(portraitFile);
    setPortraitPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [portraitFile]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isSubmitting) {
        closeModal();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isSubmitting, closeModal]);

  function resetAll() {
    setForm(INITIAL_FORM);
    setPortraitFile(null);
    setError(null);
    setSubmittedResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleClose() {
    if (isSubmitting) return;
    closeModal();
    if (submittedResult) {
      resetAll();
    }
  }

  function handleSelectPortrait(file: File | undefined) {
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setError("Format d'image non supporté. Veuillez choisir un fichier JPG, PNG ou WebP.");
      return;
    }

    if (file.size > MAX_PORTRAIT_BYTES) {
      setError("L'image portrait est trop volumineuse (maximum 5 Mo).");
      return;
    }

    setError(null);
    setPortraitFile(file);
  }

  function handleFileInputChange(event: ChangeEvent<HTMLInputElement>) {
    handleSelectPortrait(event.target.files?.[0]);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    handleSelectPortrait(event.dataTransfer.files?.[0]);
  }

  function handleRemovePortrait() {
    setPortraitFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);

    if (
      !form.nom.trim() ||
      !form.sexe ||
      !form.adresse.trim() ||
      !form.telephone.trim() ||
      !form.typeTelephone ||
      !form.etablissement.trim() ||
      !form.cycle ||
      !form.niveauPrecision.trim() ||
      !form.age.trim()
    ) {
      setError("Veuillez renseigner tous les champs obligatoires avant d'envoyer votre inscription.");
      return;
    }

    const parsedAge = Number(form.age);
    if (!/^\d+$/.test(form.age) || !Number.isInteger(parsedAge) || parsedAge < 3 || parsedAge > 99) {
      setError("Veuillez entrer un âge valide uniquement en chiffres (entre 3 et 99 ans).");
      return;
    }

    if (!/^\d{7,10}$/.test(form.telephone)) {
      setError("Le numéro de téléphone doit contenir uniquement des chiffres (7 à 10 chiffres maximum).");
      return;
    }

    if (!portraitFile) {
      setError("Veuillez ajouter votre portrait en image pour finaliser votre dossier.");
      return;
    }

    const payload = new FormData();
    payload.append("nom", form.nom.trim());
    payload.append("sexe", form.sexe);
    payload.append("adresse", form.adresse.trim());
    payload.append("telephone", form.telephone.trim());
    payload.append("typeTelephone", form.typeTelephone);
    payload.append("etablissement", form.etablissement.trim());
    payload.append("niveauClasse", `${form.cycle} — ${form.niveauPrecision.trim()}`);
    payload.append("age", String(parsedAge));
    payload.append("portrait", portraitFile);

    setIsSubmitting(true);
    try {
      const response = await submitEventRegistration(payload);
      setSubmittedResult(response);
      panelRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Impossible d'envoyer votre inscription pour le moment."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div className="yms-reg-overlay" onClick={handleClose}>
      <div
        ref={panelRef}
        className="yms-reg-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="yms-reg-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="yms-reg-modal__glow" aria-hidden="true" />
        <div className="yms-reg-modal__top-bar" aria-hidden="true" />

        <button
          type="button"
          className="yms-reg-modal__close"
          onClick={handleClose}
          aria-label="Fermer le formulaire"
          disabled={isSubmitting}
        >
          <X size={18} strokeWidth={2.2} />
        </button>

        {!submittedResult ? (
          <div className="yms-reg-modal__content">
            <header className="yms-reg-modal__header">
              <span className="yms-reg-modal__eyebrow">
                <Sparkles size={14} strokeWidth={2.2} />
                ÉVÉNEMENT YMS · INSCRIPTION EN LIGNE
              </span>
              <h2 id="yms-reg-modal-title" className="yms-reg-modal__title">
                Inscription à <span>l&apos;Événement</span>
              </h2>
              <p className="yms-reg-modal__subtitle">
                Remplissez ce formulaire officiel pour soumettre votre candidature auprès de Youth Malagasy Service.
              </p>
            </header>

            <form className="yms-reg-form" onSubmit={handleSubmit} noValidate>
              {error && (
                <div className="yms-reg-alert" role="alert">
                  <span>{error}</span>
                </div>
              )}

              {/* Portrait en image */}
              <div
                className={`yms-reg-portrait-zone ${isDragging ? "yms-reg-portrait-zone--dragging" : ""} ${
                  portraitPreview ? "yms-reg-portrait-zone--filled" : ""
                }`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
              >
                <input
                  ref={fileInputRef}
                  id="reg-portrait"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="yms-reg-portrait-input"
                  onChange={handleFileInputChange}
                />

                <div className="yms-reg-portrait-preview">
                  {portraitPreview ? (
                    <img src={portraitPreview} alt="Aperçu du portrait" />
                  ) : (
                    <div className="yms-reg-portrait-placeholder">
                      <Camera size={28} strokeWidth={1.6} />
                    </div>
                  )}
                </div>

                <div className="yms-reg-portrait-info">
                  <div className="yms-reg-portrait-label">
                    Portrait en image <span className="yms-reg-required">*</span>
                  </div>
                  {portraitFile ? (
                    <>
                      <p className="yms-reg-portrait-filename">
                        {portraitFile.name} · <span>{formatFileSize(portraitFile.size)}</span>
                      </p>
                      <div className="yms-reg-portrait-actions">
                        <button
                          type="button"
                          className="yms-reg-portrait-btn"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <Upload size={14} />
                          Changer la photo
                        </button>
                        <button
                          type="button"
                          className="yms-reg-portrait-btn yms-reg-portrait-btn--danger"
                          onClick={handleRemovePortrait}
                        >
                          <Trash2 size={14} />
                          Retirer
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="yms-reg-portrait-hint">
                        Glissez votre photo portrait ici ou{" "}
                        <button
                          type="button"
                          className="yms-reg-portrait-browse"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          parcourez vos fichiers
                        </button>
                      </p>
                      <span className="yms-reg-portrait-formats">
                        Photo récente et nette (JPG, PNG, WebP · max 5 Mo)
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="yms-reg-grid">
                {/* Nom */}
                <div className="yms-reg-field yms-reg-field--full">
                  <label htmlFor="reg-nom">
                    Nom complet <span className="yms-reg-required">*</span>
                  </label>
                  <div className="yms-reg-input-wrap">
                    <User size={16} className="yms-reg-input-icon" aria-hidden="true" />
                    <input
                      id="reg-nom"
                      type="text"
                      placeholder="Ex : Rakotoarisoa Jean Michel"
                      value={form.nom}
                      onChange={(e) => setForm((prev) => ({ ...prev, nom: e.target.value }))}
                      required
                    />
                  </div>
                </div>

                {/* Sexe */}
                <div className="yms-reg-field">
                  <span className="yms-reg-label">
                    Sexe <span className="yms-reg-required">*</span>
                  </span>
                  <div className="yms-reg-sex-group" role="radiogroup" aria-label="Sexe">
                    {(["Homme", "Femme"] as const).map((option) => {
                      const isActive = form.sexe === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          role="radio"
                          aria-checked={isActive}
                          className={`yms-reg-sex-pill ${isActive ? "yms-reg-sex-pill--active" : ""}`}
                          onClick={() => setForm((prev) => ({ ...prev, sexe: option }))}
                        >
                          <span className="yms-reg-sex-dot" aria-hidden="true" />
                          <span>{option}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Âge */}
                <div className="yms-reg-field">
                  <label htmlFor="reg-age">
                    Âge <span className="yms-reg-required">*</span>
                  </label>
                  <div className="yms-reg-input-wrap">
                    <Calendar size={16} className="yms-reg-input-icon" aria-hidden="true" />
                    <input
                      id="reg-age"
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={2}
                      placeholder="Ex : 16"
                      value={form.age}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, age: sanitizeDigits(e.target.value, 2) }))
                      }
                      required
                    />
                    <span className="yms-reg-input-suffix">ans</span>
                  </div>
                </div>

                {/* Type de numéro : Parent ou Personnel */}
                <div className="yms-reg-field">
                  <span className="yms-reg-label">
                    Numéro de Parent ou Personnel <span className="yms-reg-required">*</span>
                  </span>
                  <div
                    className="yms-reg-sex-group"
                    role="radiogroup"
                    aria-label="Propriétaire du numéro de téléphone"
                  >
                    {(["Parent", "Personnel"] as const).map((option) => {
                      const isActive = form.typeTelephone === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          role="radio"
                          aria-checked={isActive}
                          className={`yms-reg-sex-pill ${isActive ? "yms-reg-sex-pill--active" : ""}`}
                          onClick={() => setForm((prev) => ({ ...prev, typeTelephone: option }))}
                        >
                          <span className="yms-reg-sex-dot" aria-hidden="true" />
                          <span>{option}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Numéro téléphone */}
                <div className="yms-reg-field">
                  <label htmlFor="reg-telephone">
                    Numéro de téléphone <span className="yms-reg-required">*</span>
                  </label>
                  <div className="yms-reg-input-wrap">
                    <Phone size={16} className="yms-reg-input-icon" aria-hidden="true" />
                    <input
                      id="reg-telephone"
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={10}
                      placeholder="Ex : 0341234567"
                      value={form.telephone}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          telephone: sanitizeDigits(e.target.value, 10),
                        }))
                      }
                      required
                    />
                  </div>
                </div>

                {/* Adresse */}
                <div className="yms-reg-field yms-reg-field--full">
                  <label htmlFor="reg-adresse">
                    Adresse <span className="yms-reg-required">*</span>
                  </label>
                  <div className="yms-reg-input-wrap">
                    <MapPin size={16} className="yms-reg-input-icon" aria-hidden="true" />
                    <input
                      id="reg-adresse"
                      type="text"
                      placeholder="Ex : Lot II M 45 Andrainjato, Fianarantsoa"
                      value={form.adresse}
                      onChange={(e) => setForm((prev) => ({ ...prev, adresse: e.target.value }))}
                      required
                    />
                  </div>
                </div>

                {/* Établissement */}
                <div className="yms-reg-field yms-reg-field--full">
                  <label htmlFor="reg-etablissement">
                    Établissement <span className="yms-reg-required">*</span>
                  </label>
                  <div className="yms-reg-input-wrap">
                    <Building2 size={16} className="yms-reg-input-icon" aria-hidden="true" />
                    <input
                      id="reg-etablissement"
                      type="text"
                      placeholder="Ex : Collège / Lycée / École..."
                      value={form.etablissement}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, etablissement: e.target.value }))
                      }
                      required
                    />
                  </div>
                </div>

                {/* Niveau de classe (Liste de choix : Primaire, Secondaire, Lycée) */}
                <div className="yms-reg-field">
                  <label htmlFor="reg-cycle">
                    Niveau de classe <span className="yms-reg-required">*</span>
                  </label>
                  <div className="yms-reg-input-wrap">
                    <GraduationCap size={16} className="yms-reg-input-icon" aria-hidden="true" />
                    <select
                      id="reg-cycle"
                      className={form.cycle ? "" : "is-placeholder"}
                      value={form.cycle}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          cycle: e.target.value as EducationCycle | "",
                          niveauPrecision: "",
                        }))
                      }
                      required
                    >
                      <option value="" disabled hidden>
                        Sélectionner un niveau...
                      </option>
                      {EDUCATION_CYCLES.map((cycle) => (
                        <option key={cycle} value={cycle}>
                          {cycle}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="yms-reg-select-chevron" aria-hidden="true" />
                  </div>
                </div>

                {/* Précision du niveau */}
                <div className="yms-reg-field">
                  <label htmlFor="reg-niveau-precision">
                    Précision du niveau <span className="yms-reg-required">*</span>
                  </label>
                  <div className="yms-reg-input-wrap">
                    <BookOpen size={16} className="yms-reg-input-icon" aria-hidden="true" />
                    <select
                      id="reg-niveau-precision"
                      className={form.niveauPrecision ? "" : "is-placeholder"}
                      value={form.niveauPrecision}
                      disabled={!form.cycle}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, niveauPrecision: e.target.value }))
                      }
                      required
                    >
                      <option value="" disabled hidden>
                        {form.cycle
                          ? "Sélectionner la classe..."
                          : "Choisir d'abord Primaire, Collège ou Lycée"}
                      </option>
                      {(form.cycle ? CYCLE_CLASS_OPTIONS[form.cycle] : []).map((classe) => (
                        <option key={classe} value={classe}>
                          {classe}
                        </option>
                      ))}
                    </select>
                    <ChevronDown size={16} className="yms-reg-select-chevron" aria-hidden="true" />
                  </div>
                </div>
              </div>

              <div className="yms-reg-form__footer">
                <p className="yms-reg-privacy">
                  <ShieldCheck size={15} aria-hidden="true" />
                  <span>Vos informations sont traitées confidentiellement par l&apos;administration YMS.</span>
                </p>

                <button type="submit" className="yms-reg-submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="yms-reg-spin" />
                      <span>Envoi du dossier en cours...</span>
                    </>
                  ) : (
                    <>
                      <span>Envoyer mon inscription</span>
                      <Send size={17} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="yms-reg-success">
            <div className="yms-reg-success__halo" aria-hidden="true" />
            <div className="yms-reg-success__badge-icon">
              <CheckCircle2 size={44} strokeWidth={1.8} />
            </div>

            <span className="yms-reg-success__ref">
              DOSSIER REÇU · RÉF. #YMS-{String(submittedResult.registration.id).padStart(4, "0")}
            </span>

            <h2 id="yms-reg-modal-title" className="yms-reg-success__title">
              Merci, <span>{submittedResult.registration.nom}</span> !
            </h2>

            <div className="yms-reg-success__message-box">
              <p className="yms-reg-success__lead">
                Votre inscription en ligne auprès de <strong>Youth Malagasy Service (YMS)</strong> a bien été reçue par notre administration.
              </p>
              <p className="yms-reg-success__detail">
                Votre dossier est actuellement en cours d&apos;analyse par notre équipe. Nous vous contacterons très prochainement au{" "}
                <strong>{submittedResult.registration.telephone}</strong> ({submittedResult.registration.typeTelephone}) pour la suite des démarches.
              </p>
            </div>

            <div className="yms-reg-success__recap">
              <img
                src={portraitPreview || resolveMediaUrl(submittedResult.registration.portraitUrl)}
                alt={`Portrait de ${submittedResult.registration.nom}`}
                className="yms-reg-success__portrait"
              />
              <div className="yms-reg-success__meta">
                <div>
                  <strong>{submittedResult.registration.nom}</strong>
                  <span>
                    {submittedResult.registration.sexe} · {submittedResult.registration.age} ans
                  </span>
                </div>
                <p>
                  {submittedResult.registration.etablissement} — {submittedResult.registration.niveauClasse}
                </p>
                <span className="yms-reg-success__status-pill">En attente d&apos;analyse</span>
              </div>
            </div>

            <div className="yms-reg-success__actions">
              <button
                type="button"
                className="yms-reg-success__secondary"
                onClick={resetAll}
              >
                Nouvelle inscription
              </button>
              <button
                type="button"
                className="yms-reg-success__primary"
                onClick={handleClose}
              >
                Fermer
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
