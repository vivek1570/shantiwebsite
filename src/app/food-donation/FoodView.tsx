"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Icon, PageHero, useContact, WhatsAppIcon } from "@/components/ui";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";
import { apiGet, apiPost, isSheetConnected, Meal } from "@/lib/cms";
import { addDays, formatDate, monthGrid, weekday } from "@/lib/dates";
import { useToday } from "@/lib/useToday";

interface PublicBooking {
  date: string;
  meal: Meal;
  name: string; // sponsor's first name, or "" if they chose to stay anonymous
}

const MEALS: { id: Meal; en: string; ml: string; icon: string; time: string }[] = [
  { id: "breakfast", en: "Breakfast", ml: "പ്രാതൽ", icon: "🌅", time: "≈ 9:30 AM" },
  { id: "lunch", en: "Lunch", ml: "ഉച്ചഭക്ഷണം", icon: "☀️", time: "≈ 12:30 PM" },
];
const SCHOOL_CHOICE = "school_choice";

export default function FoodView() {
  const { t } = useLanguage();
  const today = useToday();
  return (
    <>
      <PageHero
        image="activity-hall"
        eyebrow={t("Sponsor a meal", "ഭക്ഷണം സ്‌പോൺസർ ചെയ്യൂ")}
        title={t("Share a meal with our students", "ഞങ്ങളുടെ കുട്ടികളോടൊപ്പം ഒരു നേരം")}
        intro={t(
          "Celebrate a birthday, an anniversary, or remember a loved one by sponsoring breakfast or lunch. Pick a free date below — the school will call you to arrange everything.",
          "ജന്മദിനം, വിവാഹ വാർഷികം, പ്രിയപ്പെട്ടവരുടെ ഓർമ്മ — പ്രാതലോ ഊണോ സ്‌പോൺസർ ചെയ്യൂ. താഴെ ഒഴിവുള്ള തീയതി തിരഞ്ഞെടുക്കൂ — സ്‌കൂൾ നിങ്ങളെ വിളിച്ച് ക്രമീകരിക്കും."
        )}
      />
      {/* The calendar depends on today's date, so it is drawn only in the browser */}
      {today ? <FoodBooking today={today} /> : <FoodSkeleton />}
    </>
  );
}

function FoodSkeleton() {
  return (
    <div className="container-x py-24" aria-busy="true">
      <div className="h-96 animate-pulse rounded-2xl bg-sand" />
    </div>
  );
}

function FoodBooking({ today }: { today: string }) {
  const { t, lang } = useLanguage();
  const { menu, holidays, settings } = useContent();
  const c = useContact();
  const connected = isSheetConnected();

  const [bookings, setBookings] = useState<PublicBooking[]>([]);
  const [loading, setLoading] = useState(connected);
  const [loadError, setLoadError] = useState("");
  const [meal, setMeal] = useState<Meal>("lunch");
  const [date, setDate] = useState("");
  const [items, setItems] = useState<string[]>([]);
  const [occasion, setOccasion] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [showName, setShowName] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ date: string; meal: Meal } | null>(null);

  // ---- which days can be booked (same rules are checked again in the Google Apps Script) ----
  const first = addDays(today, 1);
  const last = addDays(today, settings.bookingDaysAhead);
  const holidaySet = useMemo(() => new Set(holidays), [holidays]);
  const isOpenDay = useCallback(
    (d: string) => d >= first && d <= last && !settings.closedWeekdays.includes(weekday(d)) && !holidaySet.has(d),
    [first, last, settings.closedWeekdays, holidaySet]
  );
  const bookingFor = useCallback((d: string, m: Meal) => bookings.find((b) => b.date === d && b.meal === m), [bookings]);

  const loadBookings = useCallback(async () => {
    if (!connected) return;
    try {
      const res = await apiGet<{ bookings: PublicBooking[] }>({ action: "bookings" });
      setBookings(res.bookings);
      setLoadError("");
    } catch {
      setLoadError(t("Could not load the latest bookings. Please refresh the page.", "പുതിയ ബുക്കിംഗുകൾ ലോഡ് ചെയ്യാനായില്ല. പേജ് റിഫ്രഷ് ചെയ്യുക."));
    } finally {
      setLoading(false);
    }
  }, [connected, t]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fetch data from the Google Sheet when opened
    loadBookings();
  }, [loadBookings]);

  // ---- calendar month navigation ----
  const [ym, setYm] = useState(() => {
    const [y, m] = first.split("-").map(Number);
    return { y, m: m - 1 };
  });
  const cells = monthGrid(ym.y, ym.m);
  const monthKey = (y: number, m: number) => y * 12 + m;
  const [fy, fm] = first.split("-").map(Number);
  const [ly, lm] = last.split("-").map(Number);
  const canPrev = monthKey(ym.y, ym.m) > monthKey(fy, fm - 1);
  const canNext = monthKey(ym.y, ym.m) < monthKey(ly, lm - 1);
  const shiftMonth = (d: number) => setYm(({ y, m }) => ({ y: y + Math.floor((m + d) / 12), m: (((m + d) % 12) + 12) % 12 }));
  const monthLabel = new Intl.DateTimeFormat(lang === "ml" ? "ml-IN" : "en-IN", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(ym.y, ym.m, 1)));
  const weekdays = lang === "ml" ? ["ഞാ", "തി", "ചൊ", "ബു", "വ്യാ", "വെ", "ശ"] : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const mealMenu = menu.filter((m) => m.meal === meal);
  const phoneOk = /^[6-9]\d{9}$/.test(phone.replace(/\D/g, "").slice(-10)) && phone.replace(/\D/g, "").length >= 10;
  const slotTaken = date ? !!bookingFor(date, meal) : false;
  const ready = date && !slotTaken && items.length > 0 && name.trim().length >= 2 && phoneOk && !submitting;

  const menuNames = items.map((id) => (id === SCHOOL_CHOICE ? "Let the school decide" : menu.find((m) => m.id === id)?.name || id));
  const mealLabel = MEALS.find((m) => m.id === meal)!;

  const waMessage = `Hello, I would like to sponsor ${mealLabel.en.toLowerCase()} on ${formatDate(date)}.\nMenu: ${menuNames.join(", ")}\nOccasion: ${occasion || "-"}\nName: ${name}\nPhone: ${phone}`;

  async function submit() {
    if (!ready) return;
    setError("");
    if (!connected) {
      // No Google Sheet yet → send the booking request on WhatsApp instead
      window.open(c.waHref(waMessage), "_blank", "noopener");
      return;
    }
    setSubmitting(true);
    try {
      await apiPost({ action: "book", date, meal, menu: menuNames.join(", "), occasion: occasion.trim(), name: name.trim(), phone: phone.replace(/\D/g, "").slice(-10), showName });
      setDone({ date, meal });
      setDate("");
      setItems([]);
      setOccasion("");
      window.scrollTo({ top: 0, behavior: "smooth" });
      loadBookings();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      loadBookings();
    } finally {
      setSubmitting(false);
    }
  }

  const upcoming = bookings.filter((b) => b.date >= today).sort((a, b) => a.date.localeCompare(b.date) || a.meal.localeCompare(b.meal));

  return (
    <>

      <div className="bg-sand/60 py-12 lg:py-16">
        <div className="container-x">
          {done && (
            <div className="mb-8 flex flex-col gap-4 rounded-2xl border-2 border-leaf bg-leaf-50 p-6 sm:flex-row sm:items-center" role="status">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-leaf text-white">
                <Icon name="check" className="size-7" />
              </span>
              <div className="flex-1">
                <p className="text-xl font-semibold text-leaf-dark">{t("Thank you! Your slot is reserved.", "നന്ദി! നിങ്ങളുടെ സ്ലോട്ട് റിസർവ് ചെയ്തു.")}</p>
                <p className="text-muted">
                  {formatDate(done.date, lang, { weekday: "long", day: "numeric", month: "long", year: "numeric" })} · {t(MEALS.find((m) => m.id === done.meal)!.en, MEALS.find((m) => m.id === done.meal)!.ml)}.{" "}
                  {t("The school will call you within a day to confirm the details.", "വിശദാംശങ്ങൾ സ്ഥിരീകരിക്കാൻ ഒരു ദിവസത്തിനകം സ്‌കൂൾ നിങ്ങളെ വിളിക്കും.")}
                </p>
              </div>
              <button onClick={() => setDone(null)} className="btn border-2 border-leaf text-leaf-dark">
                {t("Book another", "മറ്റൊന്ന് ബുക്ക് ചെയ്യുക")}
              </button>
            </div>
          )}

          {!connected && (
            <div className="mb-8 rounded-2xl border border-sun bg-sun-50 p-5 text-ink">
              {t(
                "Online booking is being set up. You can still choose a date and send your request on WhatsApp, or call us.",
                "ഓൺലൈൻ ബുക്കിംഗ് സജ്ജമാക്കുന്നു. നിങ്ങൾക്ക് തീയതി തിരഞ്ഞെടുത്ത് WhatsApp-ൽ അഭ്യർത്ഥന അയയ്ക്കാം, അല്ലെങ്കിൽ ഞങ്ങളെ വിളിക്കാം."
              )}
            </div>
          )}

          <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
            <div className="space-y-6">
              {/* STEP 1 — meal */}
              <Step n={1} title={t("Breakfast or lunch?", "പ്രാതലോ ഊണോ?")}>
                <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label={t("Meal", "ഭക്ഷണം")}>
                  {MEALS.map((m) => (
                    <button
                      key={m.id}
                      role="radio"
                      aria-checked={meal === m.id}
                      onClick={() => {
                        setMeal(m.id);
                        setItems([]);
                        setError("");
                      }}
                      className={`rounded-2xl border-2 p-4 text-left transition-colors sm:p-5 ${meal === m.id ? "border-brand bg-brand-50" : "border-line bg-white hover:border-brand/40"}`}
                    >
                      <span className="text-3xl" aria-hidden="true">
                        {m.icon}
                      </span>
                      <span className="mt-1 block text-lg font-bold">{t(m.en, m.ml)}</span>
                      <span className="text-sm text-muted">{m.time}</span>
                    </button>
                  ))}
                </div>
              </Step>

              {/* STEP 2 — date */}
              <Step n={2} title={t("Pick a free date", "ഒഴിവുള്ള തീയതി തിരഞ്ഞെടുക്കുക")}>
                <div className="mb-4 flex items-center justify-between">
                  <button onClick={() => shiftMonth(-1)} disabled={!canPrev} className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-white disabled:opacity-30" aria-label={t("Previous month", "മുൻ മാസം")}>
                    <Icon name="chevronL" />
                  </button>
                  <p className="text-lg font-bold" aria-live="polite">
                    {monthLabel}
                  </p>
                  <button onClick={() => shiftMonth(1)} disabled={!canNext} className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-white disabled:opacity-30" aria-label={t("Next month", "അടുത്ത മാസം")}>
                    <Icon name="chevronR" />
                  </button>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center text-xs font-bold text-muted sm:gap-2 sm:text-sm">
                  {weekdays.map((w) => (
                    <div key={w} className="py-1">
                      {w}
                    </div>
                  ))}
                </div>
                <div className={`grid grid-cols-7 gap-1 sm:gap-2 ${loading ? "animate-pulse" : ""}`}>
                  {cells.map((d, i) => {
                    if (!d) return <div key={`e${i}`} />;
                    const open = isOpenDay(d);
                    const booked = bookingFor(d, meal);
                    const selected = d === date;
                    const day = Number(d.slice(8));
                    const label = `${formatDate(d, lang, { weekday: "long", day: "numeric", month: "long" })}: ${
                      !open ? t("not available", "ലഭ്യമല്ല") : booked ? t("already sponsored", "സ്‌പോൺസർ ചെയ്തു") : t("free", "ഒഴിവുണ്ട്")
                    }`;
                    let cls = "border-transparent bg-transparent text-muted/40";
                    if (open && booked) cls = "border-transparent bg-brand-50 text-brand";
                    else if (open) cls = "border-leaf/30 bg-white text-ink hover:border-leaf hover:bg-leaf-50";
                    if (selected) cls = "border-ink bg-ink text-white";
                    return (
                      <button
                        key={d}
                        disabled={!open || !!booked || loading}
                        onClick={() => {
                          setDate(d);
                          setError("");
                        }}
                        aria-label={label}
                        aria-pressed={selected}
                        title={booked ? (booked.name ? `${t("Sponsored by", "സ്‌പോൺസർ")}: ${booked.name}` : t("Sponsored", "സ്‌പോൺസർ ചെയ്തു")) : undefined}
                        className={`relative flex aspect-square flex-col items-center justify-center rounded-xl border-2 text-base font-bold transition-colors disabled:cursor-not-allowed sm:text-lg ${cls}`}
                      >
                        {day}
                        {open && !selected && <span className={`absolute bottom-1 size-1.5 rounded-full ${booked ? "bg-brand" : "bg-leaf"}`} aria-hidden="true" />}
                        {open && booked && <span className="sr-only">{t("sponsored", "സ്‌പോൺസർ ചെയ്തു")}</span>}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
                  <span className="inline-flex items-center gap-2">
                    <span className="size-3 rounded-full bg-leaf" /> {t("Free", "ഒഴിവുണ്ട്")}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="size-3 rounded-full bg-brand" /> {t("Already sponsored", "സ്‌പോൺസർ ചെയ്തു")}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="size-3 rounded-full bg-line" /> {t("Holiday / closed", "അവധി")}
                  </span>
                </div>
                {loadError && <p className="mt-3 text-sm font-semibold text-brand">{loadError}</p>}
              </Step>

              {/* STEP 3 — menu */}
              <Step n={3} title={t("Choose the menu", "മെനു തിരഞ്ഞെടുക്കുക")}>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[...mealMenu.map((m) => ({ id: m.id, label: t(m.name, m.nameMl) })), { id: SCHOOL_CHOICE, label: t("Let the school decide", "സ്‌കൂൾ തീരുമാനിക്കട്ടെ") }].map((m) => {
                    const on = items.includes(m.id);
                    return (
                      <button
                        key={m.id}
                        role="checkbox"
                        aria-checked={on}
                        onClick={() => setItems((p) => (on ? p.filter((x) => x !== m.id) : [...p, m.id]))}
                        className={`flex items-center justify-between gap-3 rounded-xl border-2 p-4 text-left font-semibold transition-colors ${on ? "border-brand bg-brand-50" : "border-line bg-white hover:border-brand/40"}`}
                      >
                        {m.label}
                        <span className={`grid size-6 shrink-0 place-items-center rounded-md border-2 ${on ? "border-brand bg-brand text-white" : "border-line"}`} aria-hidden="true">
                          {on && <Icon name="check" className="size-4" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <label className="mt-5 block">
                  <span className="mb-1 block font-semibold">{t("Occasion (optional)", "അവസരം (ഐച്ഛികം)")}</span>
                  <input value={occasion} onChange={(e) => setOccasion(e.target.value)} maxLength={120} className="field" placeholder={t("e.g. Daughter’s birthday, in memory of my father", "ഉദാ: മകളുടെ ജന്മദിനം, അച്ഛന്റെ ഓർമ്മയ്ക്ക്")} />
                </label>
              </Step>

              {/* STEP 4 — details */}
              <Step n={4} title={t("Your details", "നിങ്ങളുടെ വിവരങ്ങൾ")}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1 block font-semibold">{t("Your name", "നിങ്ങളുടെ പേര്")} *</span>
                    <input value={name} onChange={(e) => setName(e.target.value)} maxLength={80} autoComplete="name" className="field" />
                  </label>
                  <label className="block">
                    <span className="mb-1 block font-semibold">{t("Mobile number", "മൊബൈൽ നമ്പർ")} *</span>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={15}
                      className={`field ${phone && !phoneOk ? "!border-brand" : ""}`}
                      placeholder="98765 43210"
                      aria-invalid={!!phone && !phoneOk}
                    />
                    {phone && !phoneOk && <span className="mt-1 block text-sm text-brand">{t("Enter a valid 10-digit mobile number", "സാധുവായ 10 അക്ക മൊബൈൽ നമ്പർ നൽകുക")}</span>}
                  </label>
                </div>
                <label className="mt-4 flex items-start gap-3">
                  <input type="checkbox" checked={showName} onChange={(e) => setShowName(e.target.checked)} className="mt-1 size-5 accent-brand" />
                  <span>{t("Show my first name on the calendar as the sponsor", "സ്‌പോൺസറായി എന്റെ പേര് കലണ്ടറിൽ കാണിക്കുക")}</span>
                </label>
                <p className="mt-2 text-sm text-muted">{t("Your phone number is only seen by the school — never shown on the website.", "നിങ്ങളുടെ ഫോൺ നമ്പർ സ്‌കൂളിന് മാത്രം — വെബ്‌സൈറ്റിൽ കാണിക്കില്ല.")}</p>

                {error && (
                  <p className="mt-4 rounded-xl bg-brand-50 p-4 font-semibold text-brand" role="alert">
                    {error}
                  </p>
                )}

                <button onClick={submit} disabled={!ready} className={`btn mt-6 w-full py-4 text-lg ${connected ? "bg-brand text-white hover:bg-brand-dark" : "bg-[#1f9d55] text-white"}`}>
                  {submitting ? t("Booking…", "ബുക്ക് ചെയ്യുന്നു…") : connected ? <>{t("Confirm booking", "ബുക്കിംഗ് സ്ഥിരീകരിക്കുക")}</> : <><WhatsAppIcon /> {t("Send request on WhatsApp", "WhatsApp-ൽ അഭ്യർത്ഥന അയയ്ക്കുക")}</>}
                </button>
                {!ready && !submitting && (
                  <p className="mt-2 text-center text-sm text-muted">
                    {!date ? t("Pick a date to continue", "തുടരാൻ ഒരു തീയതി തിരഞ്ഞെടുക്കുക") : items.length === 0 ? t("Choose at least one menu option", "ഒരു മെനു എങ്കിലും തിരഞ്ഞെടുക്കുക") : t("Fill in your name and mobile number", "പേരും മൊബൈൽ നമ്പറും നൽകുക")}
                  </p>
                )}
              </Step>
            </div>

            {/* SIDEBAR */}
            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              <div className="card p-6">
                <p className="eyebrow text-brand">{t("Your booking", "നിങ്ങളുടെ ബുക്കിംഗ്")}</p>
                <dl className="mt-3 space-y-2">
                  <Row k={t("Meal", "ഭക്ഷണം")} v={`${mealLabel.icon} ${t(mealLabel.en, mealLabel.ml)}`} />
                  <Row k={t("Date", "തീയതി")} v={date ? formatDate(date, lang, { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "—"} />
                  <Row k={t("Menu", "മെനു")} v={items.length ? menuNames.join(", ") : "—"} />
                </dl>
              </div>

              {(settings.bookingNote || !connected) && (
                <div className="rounded-2xl bg-sun-50 p-6">
                  <p className="font-bold">{t("Good to know", "അറിയേണ്ടത്")}</p>
                  <p className="mt-1 text-muted">
                    {settings.bookingNote
                      ? t(settings.bookingNote, settings.bookingNoteMl)
                      : t("The school will share the number of students and the cost when they call you. You can pay the school directly or arrange the food yourself.", "വിദ്യാർത്ഥികളുടെ എണ്ണവും ചെലവും സ്‌കൂൾ വിളിക്കുമ്പോൾ അറിയിക്കും. പണം നേരിട്ട് നൽകാം, അല്ലെങ്കിൽ ഭക്ഷണം നിങ്ങൾ തന്നെ ഏർപ്പാടാക്കാം.")}
                  </p>
                </div>
              )}

              {connected && (
                <div className="card p-6">
                  <p className="eyebrow text-leaf-dark">{t("Upcoming sponsored meals", "വരാനിരിക്കുന്ന സ്‌പോൺസർ ഭക്ഷണങ്ങൾ")}</p>
                  {upcoming.length ? (
                    <ul className="mt-3 max-h-80 divide-y divide-line overflow-y-auto">
                      {upcoming.map((b) => (
                        <li key={b.date + b.meal} className="flex items-center justify-between gap-3 py-2.5">
                          <span>
                            <span className="block font-semibold">{formatDate(b.date, lang, { weekday: "short", day: "numeric", month: "short" })}</span>
                            <span className="text-sm text-muted">{b.name ? `${t("by", "")} ${b.name}` : t("A well-wisher", "ഒരു സുമനസ്സ്")}</span>
                          </span>
                          <span className="rounded-full bg-sand px-3 py-1 text-sm font-semibold">{MEALS.find((m) => m.id === b.meal)?.icon} {t(MEALS.find((m) => m.id === b.meal)!.en, MEALS.find((m) => m.id === b.meal)!.ml)}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-muted">{loading ? t("Loading…", "ലോഡ് ചെയ്യുന്നു…") : t("Be the first to sponsor a meal this month!", "ഈ മാസം ആദ്യമായി സ്‌പോൺസർ ചെയ്യുന്നത് നിങ്ങളാകട്ടെ!")}</p>
                  )}
                </div>
              )}

              <div className="rounded-2xl bg-ink p-6 text-white">
                <p className="font-bold">{t("Prefer to talk?", "സംസാരിക്കണോ?")}</p>
                <div className="mt-3 grid gap-2">
                  {c.telHref && (
                    <a href={c.telHref} className="btn bg-white text-ink">
                      <Icon name="phone" /> {c.phoneDisplay}
                    </a>
                  )}
                  {c.whatsapp && (
                    <a href={c.waHref("Hello, I would like to sponsor a meal for the students.")} target="_blank" rel="noopener noreferrer" className="btn bg-[#1f9d55] text-white">
                      <WhatsAppIcon /> WhatsApp
                    </a>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="card p-5 sm:p-7" aria-labelledby={`step-${n}`}>
      <h2 id={`step-${n}`} className="mb-5 flex items-center gap-3 text-2xl font-semibold">
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand font-body text-base font-bold text-white">{n}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{k}</dt>
      <dd className="text-right font-semibold">{v}</dd>
    </div>
  );
}
