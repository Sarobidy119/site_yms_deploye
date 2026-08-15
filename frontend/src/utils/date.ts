/** Accepte les dates courtes des mocks et les dates ISO complètes de Prisma. */
function parseDate(value: string): Date | null {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Formate une date en libellé long français. */
export function formatDateLong(iso: string): string {
  const date = parseDate(iso);
  if (!date) return "Date à confirmer";
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/** Formate une date en libellé court pour les badges. */
export function formatDateBadge(iso: string): { day: string; month: string } {
  const date = parseDate(iso);
  if (!date) return { day: "--", month: "À VENIR" };
  return {
    day: new Intl.DateTimeFormat("fr-FR", { day: "numeric" }).format(date),
    month: new Intl.DateTimeFormat("fr-FR", { month: "short" }).format(date).replace(".", ""),
  };
}

/** Un événement est à venir s'il tombe aujourd'hui ou après. */
export function isUpcoming(iso: string): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = parseDate(iso);
  return date ? date >= today : false;
}
