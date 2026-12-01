import { conference } from "../data/conference";

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export function conferenceDates(): string | null {
  if (!conference.startDate || !conference.endDate) return null;
  const formatter = new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  });
  return formatter
    .formatRange(
      new Date(`${conference.startDate}T00:00:00Z`),
      new Date(`${conference.endDate}T00:00:00Z`),
    )
    .replace(/\s*\u2013\s*/g, "-");
}
