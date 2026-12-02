import { useEffect, useMemo, useState } from "react";
import {
  deleteContactMessage,
  fetchContactMessages,
  updateContactMessageStatus,
} from "@/services/contactService";
import {
  CONTACT_STATUS_LABELS,
  type ContactMessageItem,
  type ContactMessageStatus,
} from "@/interfaces/contactMessage.types";
import { ConfirmDialog } from "@/components/ConfirmDialog/ConfirmDialog";
import "./AdminContacts.css";

const CONTACT_STATUS_OPTIONS: ContactMessageStatus[] = ["UNREAD", "READ", "REPLIED"];

export function AdminContacts() {
  const [messages, setMessages] = useState<ContactMessageItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ContactMessageStatus | "ALL">("ALL");
  const [selectedMessage, setSelectedMessage] = useState<ContactMessageItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ContactMessageItem | null>(null);

  function loadMessages() {
    setIsLoading(true);
    setError(null);
    fetchContactMessages()
      .then(setMessages)
      .catch((err) => setError(err instanceof Error ? err.message : "Erreur de chargement."))
      .finally(() => setIsLoading(false));
  }

  useEffect(loadMessages, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return messages.filter((item) => {
      const matchesStatus = statusFilter === "ALL" || item.statut === statusFilter;
      const matchesQuery =
        !query ||
        `${item.nom} ${item.email} ${item.sujet ?? ""} ${item.message}`
          .toLowerCase()
          .includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [messages, search, statusFilter]);

  const unreadCount = useMemo(
    () => messages.filter((item) => item.statut === "UNREAD").length,
    [messages]
  );

  async function handleStatusChange(id: number, statut: ContactMessageStatus) {
    try {
      const updated = await updateContactMessageStatus(id, statut);
      setMessages((prev) => prev.map((item) => (item.id === id ? updated : item)));
      if (selectedMessage?.id === id) {
        setSelectedMessage(updated);
      }
      window.dispatchEvent(new Event("yms:admin-counts-refresh"));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la mise à jour.");
    }
  }

  async function handleOpenMessage(item: ContactMessageItem) {
    setSelectedMessage(item);
    if (item.statut === "UNREAD") {
      await handleStatusChange(item.id, "READ");
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteTarget) return;
    try {
      await deleteContactMessage(deleteTarget.id);
      if (selectedMessage?.id === deleteTarget.id) {
        setSelectedMessage(null);
      }
      setDeleteTarget(null);
      window.dispatchEvent(new Event("yms:admin-counts-refresh"));
      loadMessages();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la suppression.");
      setDeleteTarget(null);
    }
  }

  return (
    <div className="admin-contacts">
      <div className="admin-contacts__header">
        <div>
          <h1>Messages Contact</h1>
          <p>Messages envoyés depuis le formulaire de contact du site.</p>
        </div>
        <span className="admin-contacts__count">
          {messages.length} {messages.length > 1 ? "messages" : "message"}
          {unreadCount > 0 ? ` · ${unreadCount} non lu${unreadCount > 1 ? "s" : ""}` : ""}
        </span>
      </div>

      <div className="admin-contacts__toolbar">
        <input
          type="text"
          className="admin-contacts__search"
          placeholder="Rechercher par nom, email, sujet ou message..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="admin-contacts__filter"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as ContactMessageStatus | "ALL")}
        >
          <option value="ALL">Tous les statuts</option>
          {CONTACT_STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {CONTACT_STATUS_LABELS[status]}
            </option>
          ))}
        </select>
      </div>

      {isLoading && <p className="admin-contacts__state">Chargement des messages...</p>}
      {error && <p className="admin-contacts__error">{error}</p>}

      {!isLoading && !error && (
        <div className="admin-contacts__table-wrap">
          <table className="admin-contacts__table">
            <thead>
              <tr>
                <th>Expéditeur</th>
                <th>Sujet & Aperçu</th>
                <th>Date</th>
                <th>Statut</th>
                <th style={{ textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="admin-contacts__empty">
                    Aucun message trouvé.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr
                    key={item.id}
                    className={item.statut === "UNREAD" ? "admin-contacts__row--unread" : ""}
                  >
                    <td>
                      <strong className="admin-contacts__sender">{item.nom}</strong>
                      <div className="admin-contacts__sub">{item.email}</div>
                    </td>
                    <td>
                      <div className="admin-contacts__subject">
                        {item.sujet || "Sans sujet"}
                      </div>
                      <div className="admin-contacts__sub">
                        {item.message.slice(0, 90)}
                        {item.message.length > 90 ? "..." : ""}
                      </div>
                    </td>
                    <td>{new Date(item.createdAt).toLocaleDateString("fr-FR")}</td>
                    <td>
                      <select
                        value={item.statut}
                        className={`admin-contacts__status admin-contacts__status--${item.statut.toLowerCase()}`}
                        onChange={(e) =>
                          handleStatusChange(item.id, e.target.value as ContactMessageStatus)
                        }
                      >
                        {CONTACT_STATUS_OPTIONS.map((status) => (
                          <option key={status} value={status}>
                            {CONTACT_STATUS_LABELS[status]}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <div className="admin-contacts__actions">
                        <button type="button" onClick={() => handleOpenMessage(item)}>
                          Lire
                        </button>
                        {item.statut !== "REPLIED" && (
                          <button
                            type="button"
                            className="admin-contacts__reply-mark"
                            onClick={() => handleStatusChange(item.id, "REPLIED")}
                          >
                            ✓ Traité
                          </button>
                        )}
                        <button
                          type="button"
                          className="admin-contacts__delete"
                          onClick={() => setDeleteTarget(item)}
                        >
                          Supprimer
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {selectedMessage && (
        <div className="admin-contacts__modal-overlay" onClick={() => setSelectedMessage(null)}>
          <div className="admin-contacts__modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="admin-contacts__modal-close"
              onClick={() => setSelectedMessage(null)}
              aria-label="Fermer"
            >
              ✕
            </button>

            <span className="admin-contacts__modal-tag">
              MESSAGE #{String(selectedMessage.id).padStart(4, "0")} ·{" "}
              {CONTACT_STATUS_LABELS[selectedMessage.statut]}
            </span>
            <h2>{selectedMessage.sujet || "Message de contact"}</h2>
            <p className="admin-contacts__modal-meta">
              De <strong>{selectedMessage.nom}</strong> ({selectedMessage.email}) ·{" "}
              {new Date(selectedMessage.createdAt).toLocaleString("fr-FR")}
            </p>

            <div className="admin-contacts__modal-body">{selectedMessage.message}</div>

            <div className="admin-contacts__modal-footer">
              <a
                href={`mailto:${selectedMessage.email}?subject=${encodeURIComponent(
                  `Re: ${selectedMessage.sujet || "Votre message sur Youth Malagasy Service"}`
                )}`}
                className="admin-contacts__mailto"
              >
                Répondre par email
              </a>
              {selectedMessage.statut !== "REPLIED" && (
                <button
                  type="button"
                  className="admin-contacts__reply-mark"
                  onClick={() => handleStatusChange(selectedMessage.id, "REPLIED")}
                >
                  ✓ Marquer comme traité
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {deleteTarget && (
        <ConfirmDialog
          message={`Supprimer le message de "${deleteTarget.nom}" ?`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
