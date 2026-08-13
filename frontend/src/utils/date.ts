/** Formate une date ISO (AAAA-MM-JJ) en libellé long français : « 20 septembre 2026 ». */
export function formatDateLong(iso: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${iso}T00:00:00`));
}

/** Formate une date ISO en libellé court pour les badges : « 20 SEPT. ». */
export function formatDateBadge(iso: string): { day: string; month: string } {
  const date = new Date(`${iso}T00:00:00`);
  return {
    day: new Intl.DateTimeFormat("fr-FR", { day: "numeric" }).format(date),
    month: new Intl.DateTimeFormat("fr-FR", { month: "short" }).format(date).replace(".", ""),
  };
}

/** Un événement est « à venir » s'il tombe aujourd'hui ou après. */
export function isUpcoming(iso: string): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(`${iso}T00:00:00`) >= today;
}
