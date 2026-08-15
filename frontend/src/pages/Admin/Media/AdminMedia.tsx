import { useEffect, useState, ReactNode } from "react";
import { fetchMedia, deleteMedia } from "@/services/mediaService";
import type { Media, MediaType } from "@/interfaces/media.types";
import { MEDIA_FILTERS } from "@/interfaces/media.types";
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog";
import "./AdminMedia.css";

function formatSize(bytes: number | null): string {
  if (!bytes) return "—";
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} Ko`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} Mo`;
}

export function AdminMedia() {
  const [media, setMedia] = useState<Media[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [activeFilter, setActiveFilter] = useState<MediaType | "ALL">("ALL");
  const [search, setSearch] = useState("");

  const [previewTarget, setPreviewTarget] = useState<Media | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Media | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  function loadMedia() {
    setIsLoading(true);
    setError(null);
    const typeParam = activeFilter === "ALL" ? undefined : activeFilter;
    fetchMedia(typeParam)
      .then(setMedia)
      .catch((err) => setError(err instanceof Error ? err.message : "Erreur de chargement."))
      .finally(() => setIsLoading(false));
  }

  useEffect(loadMedia, [activeFilter]);

  const filteredMedia = media.filter((item) =>
    item.url.toLowerCase().includes(search.toLowerCase())
  );

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    setDeleteError(null);
    try {
      await deleteMedia(deleteTarget.id);
      setDeleteTarget(null);
      loadMedia();
    } catch (err) {
      // Cas particulier : le backend renvoie 409 si le média est utilisé
      setDeleteError(
        err instanceof Error ? err.message : "Erreur lors de la suppression."
      );
    }
  }

  function renderTypeBadge(type: MediaType): ReactNode {
    if (type === "PHOTO") {
      return (
        <span className="admin-media__card-type">
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
          </svg>
          Photo
        </span>
      );
    }
    if (type === "VIDEO_UPLOAD") {
      return (
        <span className="admin-media__card-type">
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z" />
          </svg>
          Vidéo
        </span>
      );
    }
    return (
      <span className="admin-media__card-type">
        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
        </svg>
        YouTube
      </span>
    );
  }

  return (
    <div className="admin-media">
      {/* Header section */}
      <div className="admin-media__header">
        <h1>Médiathèque</h1>
      </div>

      {/* Toolbar & Filter Bar */}
      <div className="admin-media__toolbar">
        <div className="admin-media__filters">
          {MEDIA_FILTERS.map((filter) => (
            <button
              key={filter.value}
              className={
                activeFilter === filter.value
                  ? "admin-media__filter-btn admin-media__filter-btn--active"
                  : "admin-media__filter-btn"
              }
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <input
          type="text"
          className="admin-media__search"
          placeholder="Rechercher un média..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {isLoading && <p style={{ color: "var(--am-gold-light)" }}>Chargement des médias...</p>}
      {error && <p className="admin-media__error">{error}</p>}

      {!isLoading && !error && (
        <>
          {filteredMedia.length === 0 ? (
            <p className="admin-media__empty">Aucun média trouvé.</p>
          ) : (
            <div className="admin-media__grid">
              {filteredMedia.map((item) => (
                <div className="admin-media__card" key={item.id}>
                  <div
                    className="admin-media__card-thumb"
                    onClick={() => setPreviewTarget(item)}
                  >
                    {item.type === "PHOTO" && (
                      <img src={`http://localhost:4000${item.url}`} alt="" />
                    )}
                    {item.type === "VIDEO_UPLOAD" && (
                      <video src={`http://localhost:4000${item.url}`} muted />
                    )}
                    {item.type === "VIDEO_YOUTUBE" && (
                      <div className="admin-media__youtube-thumb">
                        <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
                        </svg>
                      </div>
                    )}
                  </div>

                  <div className="admin-media__card-info">
                    {renderTypeBadge(item.type)}
                    <span className="admin-media__card-size">{formatSize(item.taille)}</span>
                  </div>

                  {item.eventId && (
                    <span className="admin-media__card-linked">
                      <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
                      </svg>
                      Lié à un événement
                    </span>
                  )}

                  <div className="admin-media__card-actions">
                    <button onClick={() => setPreviewTarget(item)}>Voir</button>
                    <button
                      className="admin-media__card-delete"
                      onClick={() => {
                        setDeleteError(null);
                        setDeleteTarget(item);
                      }}
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* --- Modale d'aperçu détaillé (Noir & Or) --- */}
      {previewTarget && (
        <div className="admin-media__preview-overlay" onClick={() => setPreviewTarget(null)}>
          <div className="admin-media__preview-modal" onClick={(e) => e.stopPropagation()}>
            <button className="admin-media__preview-close" onClick={() => setPreviewTarget(null)}>
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>

            {previewTarget.type === "PHOTO" && (
              <img src={`http://localhost:4000${previewTarget.url}`} alt="" />
            )}
            {previewTarget.type === "VIDEO_UPLOAD" && (
              <video src={`http://localhost:4000${previewTarget.url}`} controls autoPlay />
            )}
            {previewTarget.type === "VIDEO_YOUTUBE" && (
              <div className="admin-media__preview-youtube">
                <a href={previewTarget.url} target="_blank" rel="noreferrer">
                  Ouvrir sur YouTube : {previewTarget.url}
                </a>
              </div>
            )}

            <div className="admin-media__preview-details">
              <p>
                <strong>Type :</strong> {previewTarget.type}
              </p>
              <p>
                <strong>Format :</strong> {previewTarget.format ?? "—"}
              </p>
              <p>
                <strong>Taille :</strong> {formatSize(previewTarget.taille)}
              </p>
              <p>
                <strong>Ajouté le :</strong>{" "}
                {new Date(previewTarget.createdAt).toLocaleString("fr-FR")}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* --- Dialogue de confirmation de suppression --- */}
      {deleteTarget && !deleteError && (
        <ConfirmDialog
          message="Supprimer ce média ? Cette action est irréversible."
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      {/* --- Erreur de suppression (si média lié à un événement) --- */}
      {deleteError && (
        <div className="admin-media__delete-error-overlay" onClick={() => setDeleteError(null)}>
          <div className="admin-media__delete-error-modal" onClick={(e) => e.stopPropagation()}>
            <p>{deleteError}</p>
            <button onClick={() => setDeleteError(null)}>Fermer</button>
          </div>
        </div>
      )}
    </div>
  );
}