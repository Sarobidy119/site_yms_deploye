import { useState, type FormEvent } from "react";
import { CONTACT_INFO, MAP_COORDINATES } from "@/config/contactInfo";
import { sendContactMessage } from "@/services/contactService";
import { Reveal } from "@/components/Reveal/Reveal";
import "./Contact.css";

const addressEntry = CONTACT_INFO.find((entry) => entry.icon === "pin");
const phoneEntries = CONTACT_INFO.filter((entry) => entry.icon === "phone");
const emailEntry = CONTACT_INFO.find((entry) => entry.icon === "mail");

const mapEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${MAP_COORDINATES.lng - 0.05}%2C${MAP_COORDINATES.lat - 0.03}%2C${MAP_COORDINATES.lng + 0.05}%2C${MAP_COORDINATES.lat + 0.03}&layer=mapnik&marker=${MAP_COORDINATES.lat}%2C${MAP_COORDINATES.lng}`;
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
        <div className="dark-hero-overlay">
          <h1>Contact Us</h1>
        </div>
      </section>

      <div className="dark-container">
        {/* CARDS D'INFORMATIONS (3 COLONNES) */}
        <section className="contact-cards-section">
          <Reveal className="section-title-wrapper">
            <span className="watermark-title">Contact</span>
            <h2 className="section-title">Contact Information</h2>
          </Reveal>

          <div className="cards-grid">
            {/* Téléphone */}
            <Reveal className="info-card" delay={100}>
              <div className="icon-gold-box">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              </div>
              <h3>{phoneEntries[0]?.label ?? "+261 34 00 000 00"}</h3>
              <p>Une question ou un renseignement ? Appelez notre équipe directement.</p>
            </Reveal>

            {/* Email */}
            <Reveal className="info-card" delay={200}>
              <div className="icon-gold-box">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                  <polyline points="22,6 12,13 2,6"/>
                </svg>
              </div>
              <h3>{emailEntry?.label ?? "contact@yms.mg"}</h3>
              <p>Écrivez-nous par e-mail, réponse garantie sous 24h ouvrées.</p>
            </Reveal>

            {/* Adresse */}
            <Reveal className="info-card" delay={300}>
              <div className="icon-gold-box">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <h3>{addressEntry?.label ?? "Fianarantsoa 301, Madagascar"}</h3>
              <p>Nos bureaux sont ouverts du lundi au vendredi de 08h à 18h.</p>
            </Reveal>
          </div>
        </section>

        {/* SECTION FORMULAIRE */}
        <section className="contact-form-layout">
          <Reveal className="form-left-content">
            <span className="watermark-title watermark-title--left">Form</span>
            <h2 className="section-title text-left">Get In Touch !!</h2>
            <p className="form-description">
              Vous avez un projet en tête ou souhaitez collaborer avec le Youth Malagasy Service ?
              Remplissez le formulaire et notre équipe se fera un plaisir d'échanger avec vous.
            </p>
          </Reveal>

          <Reveal className="form-right-content" delay={150}>
            <form onSubmit={handleSubmit} className="dark-form">
              {error && <div className="form-alert error-alert">{error}</div>}
              {successMessage && <div className="form-alert success-alert">{successMessage}</div>}

              <div className="form-field">
                <input
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-field">
                <input
                  type="text"
                  placeholder="Name"
                  value={form.nom}
                  onChange={(e) => setForm({ ...form, nom: e.target.value })}
                  required
                />
              </div>

              <div className="form-field">
                <input
                  type="text"
                  placeholder="Sujet"
                  value={form.sujet}
                  onChange={(e) => setForm({ ...form, sujet: e.target.value })}
                />
              </div>

              <div className="form-field">
                <textarea
                  placeholder="Message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>

              <div className="form-btn-wrapper">
                <button type="submit" className="gold-pill-button" disabled={isSending}>
                  {isSending ? "Sending..." : "Submit Button"}
                </button>
              </div>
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