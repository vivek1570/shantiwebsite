import type { NewsItem } from "@/lib/cms";

/** Upcoming events first (soonest first), then everything else newest first, undated last. */
/** Pass `today` from useToday(); when it is "" (during build) nothing is treated as upcoming. */
export function sortNews(items: NewsItem[], today: string): { upcoming: NewsItem[]; past: NewsItem[] } {
  const upcoming = items
    .filter((n) => today && n.type === "event" && n.date && n.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date));
  const past = items
    .filter((n) => !upcoming.includes(n))
    .sort((a, b) => (b.date || "0000").localeCompare(a.date || "0000"));
  return { upcoming, past };
}
