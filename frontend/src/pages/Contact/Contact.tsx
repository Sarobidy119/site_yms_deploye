import { useState, type FormEvent } from "react";
import { CONTACT_INFO, MAP_COORDINATES } from "@/config/contactInfo";
import { ContactIcon } from "@/components/icons/ContactIcon";
import { sendContactMessage } from "@/services/contactService";
import "./Contact.css";

const addressEntry = CONTACT_INFO.find(
  (entry) => entry.icon === "pin"
);

const phoneEntries = CONTACT_INFO.filter(
  (entry) => entry.icon === "phone"
);

const emailEntry = CONTACT_INFO.find(
  (entry) => entry.icon === "mail"
);

const mapFullUrl = `https://www.openstreetmap.org/?mlat=${MAP_COORDINATES.lat}&mlon=${MAP_COORDINATES.lng}#map=14/${MAP_COORDINATES.lat}/${MAP_COORDINATES.lng}`;

export function Contact() {
  const [form, setForm] = useState({
    nom: "",
    email: "",
    sujet: "",
    message: "",
  });

  const [isSending, setIsSending] = useState(false);

  const [successMessage, setSuccessMessage] =
    useState<string | null>(null);

  const [error, setError] =
    useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    setError(null);
    setSuccessMessage(null);

    if (
      !form.nom.trim() ||
      !form.email.trim() ||
      !form.message.trim()
    ) {
      setError(
        "Le nom, l'email et le message sont obligatoires."
      );
      return;
    }

    setIsSending(true);

    try {
      const result = await sendContactMessage(form);

      setSuccessMessage(
        result.message ||
          "Votre message a bien été envoyé."
      );

      setForm({
        nom: "",
        email: "",
        sujet: "",
        message: "",
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Erreur lors de l'envoi du message."
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <main className="contact-page">

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="contact-hero">
        <div className="contact-hero-lines" />

        <div className="contact-container contact-hero-content">

          <span className="contact-hero-label">
            Contact
          </span>

          <h1>
            Contactez-nous
          </h1>

          <span className="contact-hero-divider" />

          <p>
            Une question, un projet de partenariat, ou
            simplement envie d'en savoir plus sur nos
            actions ? Écrivez-nous, notre équipe vous
            répondra rapidement.
          </p>

        </div>
      </section>

      {/* =====================================================
          GET IN TOUCH
      ===================================================== */}

      <section className="contact-get-in-touch">

        <div className="contact-container contact-get-in-touch-inner">

          <div className="contact-get-in-touch-title">

            <span className="contact-eyebrow">
              // Contact us
            </span>

            <h2>
              GET IN
              <br />
              TOUCH
            </h2>

          </div>

          <div className="contact-cards">

            {/* =================================================
                LOCALISATION
            ================================================= */}

            <div className="contact-card">

              <div className="contact-card-icon">
                {addressEntry && (
                  <ContactIcon
                    icon={addressEntry.icon}
                  />
                )}
              </div>

              <h3>
                Localisation
              </h3>

              <p>
                {addressEntry?.label ??
                  "Fianarantsoa, Madagascar"}
              </p>

              <a
                className="contact-card-link"
                href={mapFullUrl}
                target="_blank"
                rel="noreferrer"
              >
                Itinéraire
                <span>→</span>
              </a>

            </div>

            {/* =================================================
                HORAIRES
            ================================================= */}

            <div className="contact-card">

              <div className="contact-card-icon">
                🕒
              </div>

              <h3>
                Horaires
              </h3>

              <p>
                Lun - Ven : 08h00 - 18h00
                <br />
                Sam : 08h00 - 13h00
              </p>

              <span className="contact-card-link contact-card-link--static">
                Nous rendre visite
                <span>→</span>
              </span>

            </div>

            {/* =================================================
                COMMUNICATION
            ================================================= */}

            <div className="contact-card">

              <div className="contact-card-icon">

                {phoneEntries[0] && (
                  <ContactIcon
                    icon={phoneEntries[0].icon}
                  />
                )}

              </div>

              <h3>
                Communication
              </h3>

              {phoneEntries.map((entry) => (
                <p key={entry.label}>

                  {entry.href ? (
                    <a
                      href={entry.href}
                    >
                      {entry.label}
                    </a>
                  ) : (
                    entry.label
                  )}

                </p>
              ))}

              {emailEntry && (
                <a
                  className="contact-card-link"
                  href={emailEntry.href}
                >
                  Nous écrire
                  <span>→</span>
                </a>
              )}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          CONTACT FORM
      ===================================================== */}

      <section className="contact-form-section">

        <div className="contact-container contact-form-inner">

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            {/* ERROR MESSAGE */}

            {error && (
              <div className="contact-form-message contact-form-message--error">
                {error}
              </div>
            )}

            {/* SUCCESS MESSAGE */}

            {successMessage && (
              <div className="contact-form-message contact-form-message--success">
                {successMessage}
              </div>
            )}

            {/* NOM */}

            <input
              type="text"
              placeholder="Votre nom"
              value={form.nom}
              onChange={(e) =>
                setForm((previous) => ({
                  ...previous,
                  nom: e.target.value,
                }))
              }
              required
            />

            {/* EMAIL */}

            <input
              type="email"
              placeholder="Votre email"
              value={form.email}
              onChange={(e) =>
                setForm((previous) => ({
                  ...previous,
                  email: e.target.value,
                }))
              }
              required
            />

            {/* SUJET */}

            <input
              type="text"
              placeholder="Sujet (facultatif)"
              value={form.sujet}
              onChange={(e) =>
                setForm((previous) => ({
                  ...previous,
                  sujet: e.target.value,
                }))
              }
            />

            {/* MESSAGE */}

            <textarea
              placeholder="Votre message"
              rows={5}
              value={form.message}
              onChange={(e) =>
                setForm((previous) => ({
                  ...previous,
                  message: e.target.value,
                }))
              }
              required
            />

            {/* SUBMIT */}

            <button
              type="submit"
              disabled={isSending}
            >
              {isSending
                ? "Envoi en cours..."
                : "Envoyer le message"}
            </button>

          </form>

          {/* =================================================
              FORM SIDE
          ================================================= */}

          <div className="contact-form-side">

            <span className="contact-eyebrow">
              Une question ?
            </span>

            <h2>
              Contactez-nous
            </h2>

            <p>
              Que vous soyez un jeune à la recherche
              d'opportunités, une entreprise souhaitant
              devenir partenaire, ou simplement curieux
              d'en savoir plus sur YMS, notre équipe est
              à votre écoute.
            </p>

          </div>

        </div>

      </section>

    </main>
  );
}