import type { EventRegistrationItem } from "./eventRegistration.types";

export type ContactMessageStatus = "UNREAD" | "READ" | "REPLIED";

export interface ContactMessageItem {
  id: number;
  nom: string;
  email: string;
  sujet: string | null;
  message: string;
  statut: ContactMessageStatus;
  createdAt: string;
  updatedAt: string;
}

export const CONTACT_STATUS_LABELS: Record<ContactMessageStatus, string> = {
  UNREAD: "Non lu",
  READ: "Lu",
  REPLIED: "Traité",
};

export interface AdminDashboardData {
  registrations: {
    total: number;
    pending: number;
    reviewed: number;
    approved: number;
    rejected: number;
  };
  contacts: {
    total: number;
    unread: number;
    read: number;
    replied: number;
  };
  recentRegistrations: EventRegistrationItem[];
  recentContacts: ContactMessageItem[];
}
