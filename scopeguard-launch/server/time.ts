import "server-only";
import type { DateText, LocalTime } from "@/lib/types";

export const MINUTE = 60_000, HOUR = 60 * MINUTE, DAY = 24 * HOUR;
export const fromNow = (ms: number) => new Date(Date.now() + ms);

export function isZone(zone: string | undefined): zone is string {
  if (!zone || zone.length > 60) return false;
  try { new Intl.DateTimeFormat("en", { timeZone: zone }); return true; } catch { return false; }
}

/** A moment, as the clock on the wall shows it in that time zone. */
export function toLocal(date: Date, zone: string): LocalTime {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: zone, dateStyle: "short", timeStyle: "short" }).format(date).replace(" ", "T");
}
export const localOrNull = (date: Date | null, zone: string) => date && toLocal(date, zone);
export const todayIn = (zone: string): DateText => toLocal(new Date(), zone).slice(0, 10);
