// ============================================================================
// CMS — reads the website's changing content from the Google Sheet
// (through the Apps Script web app in google-apps-script/Code.gs).
// No database, no server: the Sheet IS the database.
// ============================================================================

import { siteConfig } from "@/data/siteConfig";
import {
  fallbackGallery,
  fallbackHolidays,
  fallbackMenu,
  fallbackNews,
  fallbackProducts,
} from "@/data/siteData";

export type NewsType = "news" | "event" | "achievement";
export type Meal = "breakfast" | "lunch";

export interface NewsItem {
  id: string;
  date: string; // YYYY-MM-DD or ""
  type: NewsType;
  title: string;
  titleMl: string;
  summary: string;
  summaryMl: string;
  image: string;
  location: string;
  link: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  category: string;
  caption: string;
  captionMl: string;
}

export interface Product {
  id: string;
  name: string;
  nameMl: string;
  description: string;
  descriptionMl: string;
  price: string;
  image: string;
  inStock: boolean;
}

export interface MenuItem {
  id: string;
  meal: Meal;
  name: string;
  nameMl: string;
}

export interface Settings {
  announcement: string;
  announcementMl: string;
  whatsapp: string;
  phone: string;
  upiId: string;
  upiName: string;
  bookingDaysAhead: number;
  closedWeekdays: number[]; // 0 = Sunday … 6 = Saturday
  bookingNote: string;
  bookingNoteMl: string;
  studentsCount: string;
  staffCount: string;
}

export interface SiteContent {
  news: NewsItem[];
  gallery: GalleryItem[];
  products: Product[];
  menu: MenuItem[];
  holidays: string[];
  settings: Settings;
  /** "sheet" when loaded from Google Sheets, "fallback" when using built-in sample content */
  source: "sheet" | "fallback";
}

export const defaultSettings: Settings = {
  announcement: "",
  announcementMl: "",
  whatsapp: "",
  phone: "",
  upiId: "",
  upiName: "",
  bookingDaysAhead: 60,
  closedWeekdays: [0, 6],
  bookingNote: "",
  bookingNoteMl: "",
  studentsCount: "",
  staffCount: "",
};

export const fallbackContent: SiteContent = {
  news: fallbackNews as NewsItem[],
  gallery: fallbackGallery,
  products: fallbackProducts,
  menu: fallbackMenu as MenuItem[],
  holidays: fallbackHolidays,
  settings: defaultSettings,
  source: "fallback",
};

export const isSheetConnected = () => Boolean(siteConfig.sheetsApiUrl);

// ---------------------------------------------------------------------------
// Normalising rows coming from the Sheet (people type things in many ways)
// ---------------------------------------------------------------------------
type Row = Record<string, unknown>;
const str = (v: unknown) => (v === null || v === undefined ? "" : String(v).trim());
const bool = (v: unknown, dflt = true) => {
  const s = str(v).toLowerCase();
  if (!s) return dflt;
  return !["false", "no", "0", "n", "hide", "hidden"].includes(s);
};

function normalizeNews(r: Row): NewsItem {
  const t = str(r.type).toLowerCase();
  return {
    id: str(r.id),
    date: str(r.date).slice(0, 10),
    type: (["news", "event", "achievement"].includes(t) ? t : "news") as NewsType,
    title: str(r.title),
    titleMl: str(r.title_ml),
    summary: str(r.summary),
    summaryMl: str(r.summary_ml),
    image: str(r.image),
    location: str(r.location),
    link: str(r.link),
  };
}

function normalizeSettings(r: Row): Settings {
  const closed = str(r.closed_weekdays);
  const days = Number(str(r.booking_days_ahead));
  return {
    announcement: str(r.announcement),
    announcementMl: str(r.announcement_ml),
    whatsapp: str(r.whatsapp).replace(/\D/g, ""),
    phone: str(r.phone),
    upiId: str(r.upi_id),
    upiName: str(r.upi_name),
    bookingDaysAhead: days > 0 && days <= 365 ? days : defaultSettings.bookingDaysAhead,
    closedWeekdays: closed
      ? closed
          .split(/[,\s]+/)
          .map(Number)
          .filter((n) => n >= 0 && n <= 6)
      : defaultSettings.closedWeekdays,
    bookingNote: str(r.booking_note),
    bookingNoteMl: str(r.booking_note_ml),
    studentsCount: str(r.students_count),
    staffCount: str(r.staff_count),
  };
}

export function normalizeContent(raw: Row): SiteContent {
  const list = (k: string) => (Array.isArray(raw[k]) ? (raw[k] as Row[]) : []);
  return {
    news: list("news").map(normalizeNews).filter((n) => n.title),
    gallery: list("gallery")
      .map((r) => ({
        id: str(r.id),
        image: str(r.image),
        category: str(r.category).toLowerCase() || "students",
        caption: str(r.caption),
        captionMl: str(r.caption_ml),
      }))
      .filter((g) => g.image),
    products: list("products")
      .map((r) => ({
        id: str(r.id),
        name: str(r.name),
        nameMl: str(r.name_ml),
        description: str(r.description),
        descriptionMl: str(r.description_ml),
        price: str(r.price),
        image: str(r.image),
        inStock: bool(r.in_stock),
      }))
      .filter((p) => p.name),
    menu: list("menu")
      .map((r) => ({
        id: str(r.id),
        meal: (str(r.meal).toLowerCase() === "lunch" ? "lunch" : "breakfast") as Meal,
        name: str(r.name),
        nameMl: str(r.name_ml),
      }))
      .filter((m) => m.name),
    holidays: list("holidays")
      .map((r) => str(r.date).slice(0, 10))
      .filter(Boolean),
    settings: normalizeSettings((raw.settings as Row) || {}),
    source: "sheet",
  };
}

/** Fetch content from the Google Sheet. Works at build time (server) and in the browser. */
export async function fetchContent(timeoutMs = 10000): Promise<SiteContent> {
  if (!siteConfig.sheetsApiUrl) return fallbackContent;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    // At build time Next.js fetches once per build (its default); in the browser always get the latest.
    const res = await fetch(`${siteConfig.sheetsApiUrl}?action=content`, {
      signal: ctrl.signal,
      ...(typeof window === "undefined" ? {} : { cache: "no-store" as const }),
    });
    const json = await res.json();
    if (!json.ok) throw new Error(json.error || "Sheet error");
    const content = normalizeContent(json);
    // Never show an empty menu: fall back to the default menu if the tab is empty
    if (content.menu.length === 0) content.menu = fallbackContent.menu;
    // The school's built-in photos (from /photos) always stay in the gallery, after the uploaded ones
    content.gallery = [...content.gallery, ...fallbackGallery];
    return content;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * POST to the Apps Script web app.
 * Content-Type text/plain avoids a CORS "preflight" request, which Apps Script cannot answer.
 */
export async function apiPost<T = Record<string, unknown>>(body: Record<string, unknown>): Promise<T> {
  if (!siteConfig.sheetsApiUrl) throw new Error("The Google Sheet is not connected yet.");
  const res = await fetch(siteConfig.sheetsApiUrl, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(body),
  });
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || "Something went wrong. Please try again.");
  return json as T;
}

export async function apiGet<T = Record<string, unknown>>(params: Record<string, string>): Promise<T> {
  if (!siteConfig.sheetsApiUrl) throw new Error("The Google Sheet is not connected yet.");
  const qs = new URLSearchParams(params).toString();
  const res = await fetch(`${siteConfig.sheetsApiUrl}?${qs}`, { cache: "no-store" });
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || "Something went wrong.");
  return json as T;
}
