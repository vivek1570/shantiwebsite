"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Photo from "@/components/Photo";
import { Icon } from "@/components/ui";
import { useContent } from "@/context/ContentContext";
import { siteConfig } from "@/data/siteConfig";
import { galleryCategories } from "@/data/siteData";
import { apiPost, isSheetConnected } from "@/lib/cms";
import { formatDate, todayIST } from "@/lib/dates";
import { resizeImage } from "@/lib/image";

// ============================================================================
// What can be edited. `key` must match the column header in the Google Sheet.
// ============================================================================
type FieldType = "text" | "textarea" | "date" | "select" | "image" | "checkbox";
interface Field {
  key: string;
  label: string;
  type?: FieldType;
  options?: { value: string; label: string }[];
  required?: boolean;
  help?: string;
  wide?: boolean;
  default?: string | boolean;
}
type Row = Record<string, string | boolean> & { id?: string };
interface Section {
  sheet: string;
  label: string;
  icon: string;
  intro: string;
  fields: Field[];
  card: (r: Row) => { title: string; sub: string; image?: string; hidden?: boolean; badge?: string };
  sort?: (a: Row, b: Row) => number;
}

/** Blank counts as "yes" — same rule as the public website */
const yes = (v: unknown) => v === true || (v !== false && !["false", "no", "0", "n", "hide", "hidden"].includes(String(v ?? "").trim().toLowerCase()));
const published: Field = { key: "published", label: "Show on website", type: "checkbox", default: true };
const byDateDesc = (a: Row, b: Row) => String(b.date || "").localeCompare(String(a.date || ""));
const fmt = (d: unknown) => (d ? formatDate(String(d).slice(0, 10), "en", { day: "numeric", month: "short", year: "numeric" }) : "");

const SECTIONS: Section[] = [
  {
    sheet: "News",
    label: "News & Events",
    icon: "📰",
    intro: "Add events (upcoming or past), news and achievements. Upcoming events are shown at the top of the News page.",
    fields: [
      { key: "type", label: "Type", type: "select", required: true, default: "event", options: [ { value: "event", label: "Event" }, { value: "news", label: "News" }, { value: "achievement", label: "Achievement" } ] },
      { key: "date", label: "Date", type: "date", help: "For an upcoming event, the day it will happen." },
      { key: "title", label: "Title (English)", required: true, wide: true },
      { key: "title_ml", label: "Title (Malayalam) — optional", wide: true },
      { key: "summary", label: "Description (English)", type: "textarea", required: true, wide: true },
      { key: "summary_ml", label: "Description (Malayalam) — optional", type: "textarea", wide: true },
      { key: "image", label: "Photo", type: "image", wide: true },
      { key: "location", label: "Place" },
      { key: "link", label: "Link (newspaper / YouTube) — optional" },
      published,
    ],
    card: (r) => ({ title: String(r.title || ""), sub: [String(r.type || ""), fmt(r.date)].filter(Boolean).join(" · "), image: String(r.image || ""), hidden: !yes(r.published) }),
    sort: byDateDesc,
  },
  {
    sheet: "Gallery",
    label: "Gallery",
    icon: "🖼️",
    intro: "Upload photos for the Gallery page. Only upload photos of students where the family has given permission.",
    fields: [
      { key: "image", label: "Photo", type: "image", required: true, wide: true },
      { key: "caption", label: "Caption (English)", wide: true },
      { key: "caption_ml", label: "Caption (Malayalam) — optional", wide: true },
      { key: "category", label: "Category", type: "select", default: "events", options: galleryCategories.filter((c) => c.id !== "all").map((c) => ({ value: c.id, label: c.label })) },
      { key: "date", label: "Date", type: "date" },
      published,
    ],
    card: (r) => ({ title: String(r.caption || "(no caption)"), sub: [String(r.category || ""), fmt(r.date)].filter(Boolean).join(" · "), image: String(r.image || ""), hidden: !yes(r.published) }),
    sort: byDateDesc,
  },
  {
    sheet: "Products",
    label: "Shop items",
    icon: "🛍️",
    intro: "Products made by the students. Visitors order on WhatsApp or by phone; there is no online payment to manage.",
    fields: [
      { key: "name", label: "Product name (English)", required: true, wide: true },
      { key: "name_ml", label: "Product name (Malayalam) — optional", wide: true },
      { key: "price", label: "Price", help: "e.g. ₹150, ₹80 per litre. Leave empty for “Price on request”." },
      { key: "in_stock", label: "In stock", type: "checkbox", default: true },
      { key: "description", label: "Description (English)", type: "textarea", wide: true },
      { key: "description_ml", label: "Description (Malayalam) — optional", type: "textarea", wide: true },
      { key: "image", label: "Photo", type: "image", wide: true },
      published,
    ],
    card: (r) => ({ title: String(r.name || ""), sub: [String(r.price || "Price on request"), yes(r.in_stock) ? "In stock" : "Out of stock"].join(" · "), image: String(r.image || ""), hidden: !yes(r.published) }),
  },
  {
    sheet: "Bookings",
    label: "Meal bookings",
    icon: "🍽️",
    intro: "Bookings made on the website appear here as “new”. Call the sponsor, then mark them “confirmed”. Mark “cancelled” to free the slot. You can also add bookings taken by phone.",
    fields: [
      { key: "date", label: "Date", type: "date", required: true },
      { key: "meal", label: "Meal", type: "select", required: true, default: "lunch", options: [ { value: "breakfast", label: "Breakfast" }, { value: "lunch", label: "Lunch" } ] },
      { key: "name", label: "Sponsor name", required: true },
      { key: "phone", label: "Phone", required: true },
      { key: "menu", label: "Menu", wide: true },
      { key: "occasion", label: "Occasion", wide: true },
      { key: "status", label: "Status", type: "select", default: "confirmed", options: [ { value: "new", label: "New — call the sponsor" }, { value: "confirmed", label: "Confirmed" }, { value: "done", label: "Done (meal served)" }, { value: "cancelled", label: "Cancelled (slot is free again)" } ] },
      { key: "show_name", label: "Show first name on website", type: "checkbox", default: true },
      { key: "notes", label: "Office notes (never shown on website)", type: "textarea", wide: true },
    ],
    card: (r) => ({
      title: `${fmt(r.date)} · ${String(r.meal || "") === "breakfast" ? "🌅 Breakfast" : "☀️ Lunch"}`,
      sub: `${r.name || ""} · ${r.phone || ""}${r.menu ? ` · ${r.menu}` : ""}${r.occasion ? ` · ${r.occasion}` : ""}`,
      badge: String(r.status || "new"),
      hidden: String(r.status) === "cancelled",
    }),
    sort: (a, b) => String(a.date || "").localeCompare(String(b.date || "")),
  },
  {
    sheet: "Menu",
    label: "Meal menu",
    icon: "🍛",
    intro: "Menu options donors can choose from when booking a meal.",
    fields: [
      { key: "meal", label: "Meal", type: "select", required: true, default: "lunch", options: [ { value: "breakfast", label: "Breakfast" }, { value: "lunch", label: "Lunch" } ] },
      { key: "name", label: "Dish (English)", required: true },
      { key: "name_ml", label: "Dish (Malayalam) — optional" },
      published,
    ],
    card: (r) => ({ title: String(r.name || ""), sub: String(r.meal || ""), hidden: !yes(r.published) }),
    sort: (a, b) => String(a.meal).localeCompare(String(b.meal)),
  },
  {
    sheet: "Holidays",
    label: "Holidays",
    icon: "📅",
    intro: "Days the school is closed — meals cannot be booked on these days. (Closed weekdays like Sunday are set in Settings.)",
    fields: [
      { key: "date", label: "Date", type: "date", required: true },
      { key: "name", label: "Holiday name" },
    ],
    card: (r) => ({ title: fmt(r.date), sub: String(r.name || "") }),
    sort: (a, b) => String(a.date || "").localeCompare(String(b.date || "")),
  },
];

const SETTINGS_FIELDS: Field[] = [
  { key: "announcement", label: "Announcement banner (English)", wide: true, help: "Shown at the very top of every page. Leave empty to hide." },
  { key: "announcement_ml", label: "Announcement banner (Malayalam)", wide: true },
  { key: "phone", label: "School phone number", help: "10-digit mobile / landline shown on the website." },
  { key: "whatsapp", label: "WhatsApp number", help: "With country code, e.g. 919447830972. Used for shop orders." },
  { key: "upi_id", label: "UPI ID for donations & shop", help: "e.g. schoolname@sbi. Leave empty to hide." },
  { key: "upi_name", label: "UPI account name" },
  { key: "students_count", label: "Number of students today", help: "Shown on the home page if filled, e.g. 85" },
  { key: "staff_count", label: "Number of teachers & staff", help: "e.g. 20" },
  { key: "booking_days_ahead", label: "Meal booking: how many days ahead", help: "Default 60" },
  { key: "closed_weekdays", label: "Meal booking: closed weekdays", help: "0 = Sunday … 6 = Saturday. e.g. “0” or “0,6”" },
  { key: "booking_note", label: "Meal booking note (English)", type: "textarea", wide: true, help: "e.g. approximate cost per meal, number of students." },
  { key: "booking_note_ml", label: "Meal booking note (Malayalam)", type: "textarea", wide: true },
  { key: "notify_email", label: "Email me when a meal is booked", help: "Optional. Leave empty for no emails." },
];

// ============================================================================
export default function AdminView() {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restore login from this browser tab
    setToken(sessionStorage.getItem("admin-token"));
  }, []);

  const logout = () => {
    sessionStorage.removeItem("admin-token");
    setToken(null);
  };

  if (!isSheetConnected()) return <NotConnected />;
  if (!token) return <Login onLogin={(t) => { sessionStorage.setItem("admin-token", t); setToken(t); }} />;
  return <Dashboard token={token} onLogout={logout} />;
}

function Shell({ children }: { children: React.ReactNode }) {
  return <div className="min-h-[80vh] bg-sand/50 py-10">{children}</div>;
}

function NotConnected() {
  return (
    <Shell>
      <div className="container-x max-w-2xl">
        <div className="card p-8">
          <h1 className="text-3xl font-semibold">Admin panel</h1>
          <p className="mt-4 text-muted">
            The Google Sheet is not connected yet. Follow <b>WEBSITE_GUIDE.md → Part 2: Google Sheet setup</b> and set
            <code className="mx-1 rounded bg-sand px-1">NEXT_PUBLIC_SHEETS_API_URL</code>. Then this page lets the school log in and update the website.
          </p>
        </div>
      </div>
    </Shell>
  );
}

function Login({ onLogin }: { onLogin: (token: string) => void }) {
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await apiPost<{ token: string }>({ action: "login", password });
      onLogin(res.token);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Shell>
      <form onSubmit={submit} className="card mx-auto max-w-md p-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo-sm.webp" alt="" className="mx-auto size-16 rounded-2xl" />
        <h1 className="mt-4 text-center text-3xl font-semibold">School admin</h1>
        <p className="mt-2 text-center text-muted">Log in to update news, photos, shop items and meal bookings.</p>
        <label className="mt-6 block">
          <span className="mb-1 block font-semibold">Password</span>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="field" autoComplete="current-password" autoFocus required />
        </label>
        {error && <p className="mt-3 rounded-lg bg-brand-50 p-3 font-semibold text-brand" role="alert">{error}</p>}
        <button disabled={busy || !password} className="btn mt-6 w-full bg-brand text-white hover:bg-brand-dark">
          {busy ? "Checking…" : "Log in"}
        </button>
        <p className="mt-4 text-center text-sm text-muted">Forgot the password? It can be changed in the Google Apps Script → Project Settings → Script properties.</p>
      </form>
    </Shell>
  );
}

function Dashboard({ token, onLogout }: { token: string; onLogout: () => void }) {
  const [tab, setTab] = useState<string>("News");
  const { refresh } = useContent();
  const section = SECTIONS.find((s) => s.sheet === tab);

  return (
    <Shell>
      <div className="container-x">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-semibold">School admin</h1>
            <p className="text-muted">Changes appear on the website within a minute.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {siteConfig.googleSheetUrl && (
              <a href={siteConfig.googleSheetUrl} target="_blank" rel="noopener noreferrer" className="btn min-h-11 border border-line bg-white py-2 text-ink">
                📊 Open Google Sheet
              </a>
            )}
            <Link href="/" className="btn min-h-11 border border-line bg-white py-2 text-ink">
              View website
            </Link>
            <button onClick={onLogout} className="btn min-h-11 bg-ink py-2 text-white">
              Log out
            </button>
          </div>
        </div>

        <div className="mb-6 flex gap-2 overflow-x-auto no-scrollbar" role="tablist">
          {[...SECTIONS.map((s) => ({ id: s.sheet, label: `${s.icon} ${s.label}` })), { id: "Settings", label: "⚙️ Settings" }].map((s) => (
            <button key={s.id} role="tab" aria-selected={tab === s.id} onClick={() => setTab(s.id)} className={`btn min-h-11 shrink-0 py-2 ${tab === s.id ? "bg-brand text-white" : "border border-line bg-white text-ink"}`}>
              {s.label}
            </button>
          ))}
        </div>

        {section ? (
          <SheetEditor key={section.sheet} section={section} token={token} onLogout={onLogout} onChanged={refresh} />
        ) : (
          <SettingsEditor token={token} onLogout={onLogout} onChanged={refresh} />
        )}
      </div>
    </Shell>
  );
}

/** Calls the API with the login token; logs out automatically if the session expired. */
function useApi(token: string, onLogout: () => void) {
  return useCallback(
    async <T,>(body: Record<string, unknown>) => {
      try {
        return await apiPost<T>({ ...body, token });
      } catch (e) {
        if (e instanceof Error && /log in again|session/i.test(e.message)) onLogout();
        throw e;
      }
    },
    [token, onLogout]
  );
}

function SheetEditor({ section, token, onLogout, onChanged }: { section: Section; token: string; onLogout: () => void; onChanged: () => void }) {
  const api = useApi(token, onLogout);
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<Row | null>(null);
  const [filter, setFilter] = useState<"upcoming" | "all">("upcoming");
  const isBookings = section.sheet === "Bookings";

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api<{ rows: Row[] }>({ action: "list", sheet: section.sheet });
      setRows(res.rows);
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }, [api, section.sheet]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch data from the Google Sheet when opened
    load();
  }, [load]);

  const visible = useMemo(() => {
    let r = [...rows];
    if (isBookings && filter === "upcoming") r = r.filter((x) => String(x.date || "") >= todayIST());
    return section.sort ? r.sort(section.sort) : r;
  }, [rows, section, isBookings, filter]);

  const blank = (): Row => Object.fromEntries(section.fields.map((f) => [f.key, f.default ?? ""]));

  async function remove(r: Row) {
    if (!confirm("Delete this permanently?")) return;
    try {
      await api({ action: "delete", sheet: section.sheet, id: r.id });
      await load();
      onChanged();
    } catch (e) {
      alert(e instanceof Error ? e.message : String(e));
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,28rem)]">
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <p className="max-w-xl text-muted">{section.intro}</p>
          <button onClick={() => setEditing(blank())} className="btn bg-leaf text-white hover:bg-leaf-dark">
            + Add new
          </button>
        </div>
        {isBookings && (
          <div className="mb-4 flex gap-2">
            {(["upcoming", "all"] as const).map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`btn min-h-10 py-1.5 text-sm ${filter === f ? "bg-ink text-white" : "border border-line bg-white"}`}>
                {f === "upcoming" ? "Upcoming" : "All (incl. past)"}
              </button>
            ))}
          </div>
        )}
        {error && <p className="mb-4 rounded-xl bg-brand-50 p-4 font-semibold text-brand">{error}</p>}
        {loading ? (
          <div className="space-y-3">{[0, 1, 2].map((i) => <div key={i} className="h-20 animate-pulse rounded-2xl bg-white" />)}</div>
        ) : visible.length === 0 ? (
          <div className="card p-10 text-center text-muted">Nothing here yet. Click “+ Add new”.</div>
        ) : (
          <ul className="space-y-3">
            {visible.map((r) => {
              const c = section.card(r);
              return (
                <li key={String(r.id)} className={`card flex items-center gap-4 p-3 sm:p-4 ${c.hidden ? "opacity-55" : ""}`}>
                  {c.image !== undefined &&
                    (c.image ? <Photo src={c.image} alt="" sizes="80px" className="size-16 shrink-0 rounded-xl object-cover" /> : <div className="size-16 shrink-0 rounded-xl bg-sand" />)}
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{c.title}</p>
                    <p className="truncate text-sm text-muted">{c.sub}</p>
                    {c.badge && <StatusBadge status={c.badge} />}
                    {c.hidden && !c.badge && <span className="text-xs font-bold uppercase text-muted">Hidden</span>}
                  </div>
                  <div className="flex shrink-0 gap-1">
                    {isBookings && r.phone && (
                      <a href={`tel:${String(r.phone).replace(/[^\d+]/g, "")}`} className="btn min-h-10 border border-line px-3 py-1.5 text-sm" aria-label="Call">
                        <Icon name="phone" className="size-4" />
                      </a>
                    )}
                    <button onClick={() => setEditing({ ...r })} className="btn min-h-10 border border-line px-3 py-1.5 text-sm">
                      Edit
                    </button>
                    <button onClick={() => remove(r)} className="btn min-h-10 px-3 py-1.5 text-sm text-brand hover:bg-brand-50" aria-label="Delete">
                      ✕
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {editing && (
        <RowForm
          section={section}
          row={editing}
          api={api}
          onClose={() => setEditing(null)}
          onSaved={async () => {
            setEditing(null);
            await load();
            onChanged();
          }}
        />
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const cls: Record<string, string> = {
    new: "bg-sun text-ink",
    confirmed: "bg-leaf text-white",
    done: "bg-sky-50 text-sky-dark",
    cancelled: "bg-line text-muted",
  };
  return <span className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold uppercase ${cls[status] || cls.new}`}>{status}</span>;
}

type Api = <T>(body: Record<string, unknown>) => Promise<T>;

function RowForm({ section, row, api, onClose, onSaved }: { section: Section; row: Row; api: Api; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState<Row>(row);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = (k: string, v: string | boolean) => setForm((f) => ({ ...f, [k]: v }));

  async function save(e: FormEvent) {
    e.preventDefault();
    const missing = section.fields.find((f) => f.required && !String(form[f.key] ?? "").trim());
    if (missing) return setError(`Please fill in “${missing.label}”.`);
    setBusy(true);
    setError("");
    try {
      await api({ action: "save", sheet: section.sheet, row: form });
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={save} className="card h-fit p-6 lg:sticky lg:top-28">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-semibold">{row.id ? "Edit" : "Add new"}</h2>
        <button type="button" onClick={onClose} className="inline-flex size-10 items-center justify-center rounded-full hover:bg-sand" aria-label="Close">
          <Icon name="close" />
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {section.fields.map((f) => (
          <FieldInput key={f.key} field={f} value={form[f.key]} onChange={(v) => set(f.key, v)} api={api} />
        ))}
      </div>
      {error && <p className="mt-4 rounded-xl bg-brand-50 p-3 font-semibold text-brand" role="alert">{error}</p>}
      <div className="mt-6 flex gap-3">
        <button disabled={busy} className="btn flex-1 bg-brand text-white hover:bg-brand-dark">
          {busy ? "Saving…" : "Save"}
        </button>
        <button type="button" onClick={onClose} className="btn border border-line">
          Cancel
        </button>
      </div>
    </form>
  );
}

function FieldInput({ field: f, value, onChange, api }: { field: Field; value: unknown; onChange: (v: string | boolean) => void; api: Api }) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const v = value === undefined || value === null ? "" : value;
  const span = f.wide || f.type === "textarea" || f.type === "image" ? "sm:col-span-2" : "";

  if (f.type === "checkbox") {
    return (
      <label className={`flex items-center gap-3 self-end py-3 ${span}`}>
        <input type="checkbox" checked={yes(v)} onChange={(e) => onChange(e.target.checked)} className="size-5 accent-brand" />
        <span className="font-semibold">{f.label}</span>
      </label>
    );
  }

  async function upload(file: File) {
    setUploading(true);
    setUploadError("");
    try {
      const img = await resizeImage(file);
      const res = await api<{ url: string }>({ action: "upload", ...img });
      onChange(res.url);
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : String(e));
    } finally {
      setUploading(false);
    }
  }

  return (
    <label className={`block ${span}`}>
      <span className="mb-1 block font-semibold">
        {f.label}
        {f.required && " *"}
      </span>
      {f.type === "textarea" ? (
        <textarea value={String(v)} onChange={(e) => onChange(e.target.value)} rows={4} className="field" />
      ) : f.type === "select" ? (
        <select value={String(v)} onChange={(e) => onChange(e.target.value)} className="field">
          {f.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : f.type === "image" ? (
        <div className="space-y-2">
          {v ? <Photo src={String(v)} alt="" sizes="400px" className="max-h-48 rounded-xl object-cover" /> : null}
          <div className="flex flex-wrap gap-2">
            <span className="btn relative min-h-11 cursor-pointer border-2 border-dashed border-line py-2">
              {uploading ? "Uploading…" : v ? "Change photo" : "📷 Choose photo"}
              <input type="file" accept="image/*" className="absolute inset-0 cursor-pointer opacity-0" disabled={uploading} onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
            </span>
            {v ? (
              <button type="button" onClick={() => onChange("")} className="btn min-h-11 py-2 text-brand">
                Remove
              </button>
            ) : null}
          </div>
          <input value={String(v)} onChange={(e) => onChange(e.target.value)} className="field text-sm" placeholder="…or paste a Google Drive / image link" />
          {uploadError && <span className="block text-sm text-brand">{uploadError}</span>}
        </div>
      ) : (
        <input type={f.type === "date" ? "date" : "text"} value={String(v).slice(0, f.type === "date" ? 10 : undefined)} onChange={(e) => onChange(e.target.value)} className="field" />
      )}
      {f.help && <span className="mt-1 block text-sm text-muted">{f.help}</span>}
    </label>
  );
}

function SettingsEditor({ token, onLogout, onChanged }: { token: string; onLogout: () => void; onChanged: () => void }) {
  const api = useApi(token, onLogout);
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api<{ rows: { key: string; value: string }[] }>({ action: "list", sheet: "Settings" })
      .then((res) => setValues(Object.fromEntries(res.rows.map((r) => [r.key, String(r.value ?? "")]))))
      .catch((e) => setMsg(e.message))
      .finally(() => setLoading(false));
  }, [api]);

  async function save(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    try {
      await api({ action: "saveSettings", settings: values });
      setMsg("✓ Saved");
      onChanged();
    } catch (err) {
      setMsg(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <div className="h-96 animate-pulse rounded-2xl bg-white" />;

  return (
    <form onSubmit={save} className="card max-w-3xl p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        {SETTINGS_FIELDS.map((f) => (
          <label key={f.key} className={`block ${f.wide ? "sm:col-span-2" : ""}`}>
            <span className="mb-1 block font-semibold">{f.label}</span>
            {f.type === "textarea" ? (
              <textarea rows={3} value={values[f.key] || ""} onChange={(e) => setValues((s) => ({ ...s, [f.key]: e.target.value }))} className="field" />
            ) : (
              <input value={values[f.key] || ""} onChange={(e) => setValues((s) => ({ ...s, [f.key]: e.target.value }))} className="field" />
            )}
            {f.help && <span className="mt-1 block text-sm text-muted">{f.help}</span>}
          </label>
        ))}
      </div>
      <div className="mt-6 flex items-center gap-4">
        <button disabled={busy} className="btn bg-brand text-white hover:bg-brand-dark">
          {busy ? "Saving…" : "Save settings"}
        </button>
        {msg && <span className="font-semibold">{msg}</span>}
      </div>
    </form>
  );
}
