"use client";

import { useState } from "react";
import Photo from "@/components/Photo";
import { Icon, useContact, WhatsAppIcon } from "@/components/ui";
import { useLanguage } from "@/context/LanguageContext";
import { formatDate } from "@/lib/dates";
import { useToday } from "@/lib/useToday";
import type { NewsItem, Product } from "@/lib/cms";
import { bankDetails, schoolInfo } from "@/data/siteData";

const typeStyle = {
  event: { en: "Event", ml: "പരിപാടി", cls: "bg-sky-50 text-sky-dark", emoji: "🎉", bg: "bg-sky-50" },
  news: { en: "News", ml: "വാർത്ത", cls: "bg-leaf-50 text-leaf-dark", emoji: "📰", bg: "bg-leaf-50" },
  achievement: { en: "Achievement", ml: "നേട്ടം", cls: "bg-sun-50 text-sun-dark", emoji: "🏆", bg: "bg-sun-50" },
};

export function NewsCard({ item, priority = false }: { item: NewsItem; priority?: boolean }) {
  const { t, lang } = useLanguage();
  const s = typeStyle[item.type];
  const today = useToday();
  const upcoming = today && item.type === "event" && item.date && item.date >= today;

  return (
    <article id={item.id} className="card group flex scroll-mt-28 flex-col overflow-hidden transition-shadow hover:shadow-lift">
      <div className={`relative aspect-[16/10] overflow-hidden ${s.bg}`}>
        {item.image ? (
          <Photo src={item.image} alt={t(item.title, item.titleMl)} priority={priority} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="grid h-full place-items-center text-6xl" aria-hidden="true">
            {s.emoji}
          </div>
        )}
        {upcoming && <span className="absolute left-3 top-3 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white shadow">{t("Upcoming", "വരാനിരിക്കുന്നത്")}</span>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-sm">
          <span className={`rounded-full px-2.5 py-0.5 font-bold ${s.cls}`}>{t(s.en, s.ml)}</span>
          {item.date && (
            <time dateTime={item.date} className="text-muted">
              {formatDate(item.date, lang)}
            </time>
          )}
        </div>
        <h3 className="text-xl font-semibold">{t(item.title, item.titleMl)}</h3>
        <p className="mt-2 flex-1 text-muted">{t(item.summary, item.summaryMl)}</p>
        {(item.location || item.link) && (
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
            {item.location && (
              <span className="inline-flex items-center gap-1 text-muted">
                <Icon name="pin" className="size-4" /> {item.location}
              </span>
            )}
            {item.link && (
              <a href={item.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-brand hover:underline">
                <Icon name="link" className="size-4" /> {t("More details", "കൂടുതൽ വിവരങ്ങൾ")}
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function ProductCard({ p }: { p: Product }) {
  const { t } = useLanguage();
  const c = useContact();
  const msg = `Hello, I would like to order "${p.name}"${p.price ? ` (${p.price})` : ""} from ${schoolInfo.popularName}. Quantity: `;

  return (
    <article className="card flex flex-col overflow-hidden">
      <div className="relative aspect-square overflow-hidden bg-sand">
        {p.image ? (
          <Photo src={p.image} alt={t(p.name, p.nameMl)} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="h-full w-full object-cover" />
        ) : (
          <div className="grid h-full place-items-center text-6xl" aria-hidden="true">
            🎁
          </div>
        )}
        {!p.inStock && <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">{t("Out of stock", "സ്റ്റോക്കില്ല")}</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold">{t(p.name, p.nameMl)}</h3>
        {p.description && <p className="mt-1 flex-1 text-sm text-muted">{t(p.description, p.descriptionMl)}</p>}
        <p className="mt-3 text-xl font-bold text-brand">{p.price || t("Price on request", "വില ചോദിക്കുക")}</p>
        <div className="mt-4 grid gap-2">
          {c.whatsapp && p.inStock && (
            <a href={c.waHref(msg)} target="_blank" rel="noopener noreferrer" className="btn bg-[#1f9d55] text-white hover:bg-[#178048]">
              <WhatsAppIcon /> {t("Order on WhatsApp", "WhatsApp-ൽ ഓർഡർ")}
            </a>
          )}
          {c.telHref && (
            <a href={c.telHref} className="btn border-2 border-line text-ink hover:bg-sand">
              <Icon name="phone" /> {t("Call to order", "വിളിച്ച് ഓർഡർ ചെയ്യൂ")}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(value).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1500);
        });
      }}
      className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-muted hover:bg-sand hover:text-ink"
      aria-label={`Copy ${label}`}
      title={`Copy ${label}`}
    >
      <Icon name={done ? "check" : "copy"} className="size-4" />
    </button>
  );
}

/** Bank accounts + optional UPI. Used on the Support and Shop pages. */
export function DonateBox({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();
  const c = useContact();
  const upiLink = c.upiId ? `upi://pay?pa=${encodeURIComponent(c.upiId)}&pn=${encodeURIComponent(c.upiName)}&cu=INR` : "";

  return (
    <div className={`grid gap-5 ${compact ? "" : "md:grid-cols-2"}`}>
      {c.upiId && (
        <div className="card p-6 md:col-span-2">
          <p className="eyebrow text-leaf-dark">UPI · GPay · PhonePe · Paytm</p>
          <div className="mt-2 flex items-center gap-2">
            <p className="break-all font-mono text-xl font-bold">{c.upiId}</p>
            <CopyButton value={c.upiId} label="UPI ID" />
          </div>
          <a href={upiLink} className="btn mt-4 bg-leaf text-white hover:bg-leaf-dark sm:hidden">
            {t("Pay with a UPI app", "UPI ആപ്പ് വഴി പണമടയ്ക്കുക")}
          </a>
        </div>
      )}
      {bankDetails.map((b) => (
        <div key={b.accountNumber} className="card p-6">
          <h3 className="text-lg font-semibold text-brand">{b.bankName}</h3>
          <dl className="mt-4 divide-y divide-line">
            {[
              [t("Account number", "അക്കൗണ്ട് നമ്പർ"), b.accountNumber],
              ["IFSC", b.ifscCode],
              ...(b.accountName && !b.accountName.startsWith("[") ? [[t("Account name", "അക്കൗണ്ട് പേര്"), b.accountName]] : []),
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-3 py-2.5">
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="flex items-center gap-1 font-mono font-bold">
                  {v}
                  <CopyButton value={v} label={k} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
