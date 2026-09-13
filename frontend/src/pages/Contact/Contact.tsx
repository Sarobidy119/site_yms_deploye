import { useState, type FormEvent } from "react";
import { CONTACT_INFO, MAP_COORDINATES } from "@/config/contactInfo";
import { sendContactMessage } from "@/services/contactService";
import { Reveal } from "@/components/Reveal/Reveal";
import "./Contact.css";

const addressEntry = CONTACT_INFO.find((entry) => entry.icon === "pin");
const phoneEntries = CONTACT_INFO.filter((entry) => entry.icon === "phone");
const emailEntry = CONTACT_INFO.find((entry) => entry.icon === "mail");

const mapEmbedUrl = `https://maps.google.com/maps?q=${MAP_COORDINATES.lat},${MAP_COORDINATES.lng}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${MAP_COORDINATES.lat},${MAP_COORDINATES.lng}`;

export function Contact() {
  const [form, setForm] = useState({ nom: "", email: "", sujet: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!form.nom.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Le nom, l'email et le message sont obligatoires.");
      return;
    }

    setIsSending(true);
    try {
      const result = await sendContactMessage(form);
      setSuccessMessage(result.message || "Votre message a bien été envoyé.");
      setForm({ nom: "", email: "", sujet: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'envoi du message.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <main className="contact-page-dark">
      {/* HERO SECTION */}
      <section className="dark-hero">
        <div className="hero-bg-blur"></div>
        <div className="dark-hero-overlay">
          <Reveal className="slide-down">
            <span className="hero-subtitle">RESTEZ CONNECTÉ</span>
            <h1>Contactez notre <span className="hero-title-accent">équipe</span></h1>
          </Reveal>
          <Reveal className="slide-up" delay={200}>
            <p className="hero-description">
              Nous sommes ravis de vous entendre ! Que vous ayez une idée de projet, une question ou simplement l'envie de discuter de notre mission, envoyez-nous un message. Suivez-nous également sur nos réseaux pour ne rien manquer !
            </p>
            <div className="hero-actions">
              <a href="#contact-form" className="btn-primary-hero">
                Envoyer un message
              </a>
              <a href="#contact-info" className="btn-secondary-hero">
                Nous suivre
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="dark-container">
        {/* MAIN CONTACT SECTION */}
        <section className="contact-main-layout">
          {/* GAUCHE: Informations */}
          <Reveal className="contact-info-side slide-right">
            <div id="contact-info"></div>
            <h2 className="section-title">Get In Touch</h2>
            <p className="contact-description">
              Vous avez un projet en tête ou souhaitez collaborer avec le Youth Malagasy Service ?
              Remplissez le formulaire et notre équipe se fera un plaisir d'échanger avec vous.
            </p>

            <div className="contact-info-grid">
              {/* Phone */}
              <div className="info-item">
                <div className="info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <div>
                  <h4>Phone</h4>
                  <p>{phoneEntries[0]?.label ?? "+261 34 00 000 00"}</p>
                </div>
              </div>

              {/* Email */}
              <div className="info-item">
                <div className="info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </div>
                <div>
                  <h4>Email</h4>
                  <p>{emailEntry?.label ?? "contact@yms.mg"}</p>
                </div>
              </div>

              {/* Address */}
              <div className="info-item">
                <div className="info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <h4>Address</h4>
                  <p>{addressEntry?.label ?? "Fianarantsoa 301, Madagascar"}</p>
                </div>
              </div>

              {/* Instagram */}
              <div className="info-item">
                <div className="info-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </div>
                <div>
                  <h4>Instagram</h4>
                  <p>yms.mg</p>
                </div>
              </div>
            </div>

            <div className="social-media-section">
              <h4>Social Media</h4>
              <div className="social-icons">
                <a href="#" aria-label="Facebook">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
                <a href="#" aria-label="Twitter">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
                </a>
                <a href="#" aria-label="YouTube">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
                </a>
              </div>
            </div>
          </Reveal>

          {/* DROITE: Formulaire */}
          <Reveal className="contact-form-side slide-left" delay={150}>
            <div id="contact-form"></div>
            <form onSubmit={handleSubmit} className="contact-form-card">
              {error && <div className="form-alert error-alert">{error}</div>}
              {successMessage && <div className="form-alert success-alert">{successMessage}</div>}

              <div className="form-row">
                <div className="form-field">
                  <label>Email</label>
                  <input
                    type="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div className="form-field">
                  <label>Name</label>
                  <input
                    type="text"
                    placeholder="Name"
                    value={form.nom}
                    onChange={(e) => setForm({ ...form, nom: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-field">
                <label>Sujet</label>
                <input
                  type="text"
                  placeholder="Sujet"
                  value={form.sujet}
                  onChange={(e) => setForm({ ...form, sujet: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label>Message</label>
                <textarea
                  placeholder="Message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>

              <button type="submit" className="submit-button" disabled={isSending}>
                {isSending ? "SENDING..." : "SUBMIT BUTTON"}
              </button>
            </form>
          </Reveal>
        </section>

       {/* CARTE INTERACTIVE OpenStreetMap */}
<section className="map-section">
  <Reveal>
    <div className="map-frame-wrapper">
      <iframe
        title="Localisation YMS - Andrainjato, Fianarantsoa"
        src={mapEmbedUrl}
        className="dark-map-iframe"
        loading="lazy"
      />
    </div>

    <div className="map-actions">
      <a
        className="map-directions-btn"
        href={directionsUrl}
        target="_blank"
        rel="noreferrer"
      >
        <svg 
          className="map-directions-btn__icon" 
          width="18" 
          height="18" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.2" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>

        <span>Voir l'itinéraire vers nos bureaux</span>

        <svg 
          className="map-directions-btn__arrow" 
          width="16" 
          height="16" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </a>
    </div>
  </Reveal>
</section>
      </div>
    </main>
  );
}