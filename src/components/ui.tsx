"use client";

import { ReactNode } from "react";
import Photo from "@/components/Photo";
import { useContent } from "@/context/ContentContext";
import { management, schoolInfo } from "@/data/siteData";

// ---------------------------------------------------------------------------
// Icons (inline SVG — no icon library, so nothing extra to download)
// ---------------------------------------------------------------------------
const paths = {
  phone: "M2.25 6.75c0 8.28 6.72 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.37c0-.52-.35-.97-.85-1.09l-4.42-1.1c-.44-.12-.9.05-1.17.41l-.97 1.29a1.13 1.13 0 0 1-1.21.38 12.04 12.04 0 0 1-7.14-7.14c-.16-.44 0-.92.38-1.21l1.3-.97c.36-.27.52-.73.4-1.17L6.97 3.6a1.13 1.13 0 0 0-1.09-.85H4.5A2.25 2.25 0 0 0 2.25 5v1.75Z",
  mail: "M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.24a2.25 2.25 0 0 1-1.07 1.92l-7.5 4.61a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.92v-.24",
  pin: "M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M19.5 10.5c0 7.14-7.5 11.25-7.5 11.25S4.5 17.64 4.5 10.5a7.5 7.5 0 1 1 15 0Z",
  arrow: "M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3",
  heart: "M21 8.25c0-2.49-2.1-4.5-4.69-4.5-1.93 0-3.6 1.13-4.31 2.73-.72-1.6-2.38-2.73-4.31-2.73C5.1 3.75 3 5.76 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z",
  menu: "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5",
  close: "M6 18 18 6M6 6l12 12",
  calendar: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5",
  bag: "M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.36-1.99 1.26 12c.07.67-.45 1.24-1.12 1.24H4.25a1.13 1.13 0 0 1-1.12-1.24l1.26-12A1.13 1.13 0 0 1 5.51 7.5h12.98c.58 0 1.06.43 1.12 1.01Z",
  bowl: "M3 11.25h18M4.5 11.25a7.5 7.5 0 0 0 15 0M8.25 18.75h7.5M9 3.75c0 1 .75 1.5.75 2.5S9 7.75 9 8.75m3-5c0 1 .75 1.5.75 2.5S12 7.75 12 8.75m3-5c0 1 .75 1.5.75 2.5S15 7.75 15 8.75",
  chevronL: "M15.75 19.5 8.25 12l7.5-7.5",
  chevronR: "m8.25 4.5 7.5 7.5-7.5 7.5",
  check: "m4.5 12.75 6 6 9-13.5",
  copy: "M15.75 17.25v3.38c0 .62-.5 1.12-1.12 1.12h-9.75a1.13 1.13 0 0 1-1.13-1.12V7.88c0-.63.5-1.13 1.13-1.13H6.75m9 10.5h3.38c.62 0 1.12-.5 1.12-1.12V11.25c0-4.46-3.24-8.16-7.5-8.87a9.06 9.06 0 0 0-1.5-.13H9.38c-.63 0-1.13.5-1.13 1.13v3.37m7.5 10.5h-7.5a1.13 1.13 0 0 1-1.12-1.12V7.5m10.5 3.75h-1.88a1.13 1.13 0 0 1-1.12-1.13V8.25",
  globe: "M12 21a9 9 0 1 0 0-18m0 18a9 9 0 1 1 0-18m0 18c2.49 0 4.5-4.03 4.5-9S14.49 3 12 3m0 18c-2.49 0-4.5-4.03-4.5-9S9.51 3 12 3M3.6 9h16.8M3.6 15h16.8",
  link: "M13.19 8.69a4.5 4.5 0 0 1 1.24 7.24l-4.5 4.5a4.5 4.5 0 0 1-6.36-6.36l1.76-1.76m13.35-.62 1.76-1.76a4.5 4.5 0 0 0-6.36-6.36l-4.5 4.5a4.5 4.5 0 0 0 1.24 7.24",
};
export type IconName = keyof typeof paths;

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35ZM12.04 21.5h-.01a9.45 9.45 0 0 1-4.82-1.32l-.35-.2-3.58.94.96-3.49-.23-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.22 4.25-9.47 9.48-9.47 2.53 0 4.91.99 6.7 2.78a9.41 9.41 0 0 1 2.77 6.7c0 5.22-4.25 9.46-9.47 9.46Zm8.06-17.53A11.33 11.33 0 0 0 12.04.63C5.76.63.65 5.74.65 12.02c0 2 .52 3.96 1.52 5.69L.55 23.63l6.05-1.59a11.4 11.4 0 0 0 5.44 1.38h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.34-8.06Z" />
    </svg>
  );
}

// ---------------------------------------------------------------------------
// Contact details: one place that decides which phone / WhatsApp to show
// ---------------------------------------------------------------------------
export function useContact() {
  const { settings } = useContent();
  const phoneRaw = schoolInfo.phone || settings.phone || management[0]?.phone || "";
  const phoneDigits = phoneRaw.replace(/\D/g, "").slice(-10);
  const wa = (settings.whatsapp || schoolInfo.whatsapp || (phoneDigits ? `91${phoneDigits}` : "")).replace(/\D/g, "");
  return {
    phone: phoneDigits,
    phoneDisplay: phoneDigits ? `+91 ${phoneDigits.slice(0, 5)} ${phoneDigits.slice(5)}` : "",
    telHref: phoneDigits ? `tel:+91${phoneDigits}` : "",
    whatsapp: wa,
    waHref: (text: string) => (wa ? `https://wa.me/${wa}?text=${encodeURIComponent(text)}` : ""),
    email: schoolInfo.email,
    upiId: settings.upiId,
    upiName: settings.upiName || schoolInfo.popularName,
  };
}

// ---------------------------------------------------------------------------
// Layout helpers
// ---------------------------------------------------------------------------
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  tone = "brand",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "center" | "left";
  tone?: "brand" | "leaf" | "sky" | "sun" | "light";
}) {
  const toneClass = {
    brand: "text-brand",
    leaf: "text-leaf-dark",
    sky: "text-sky-dark",
    sun: "text-sun-dark",
    light: "text-white/85",
  }[tone];
  return (
    <div className={`mb-10 lg:mb-14 ${align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}`}>
      {eyebrow && (
        <p className={`eyebrow mb-3 ${toneClass}`}>
          <span className="h-0.5 w-6 rounded bg-current" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 className={`text-3xl sm:text-4xl font-semibold ${tone === "light" ? "text-white" : "text-ink"}`}>{title}</h2>
      {intro && <p className={`mt-4 text-lg ${tone === "light" ? "text-white/80" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}

/** The banner at the top of every inner page */
export function PageHero({
  title,
  intro,
  image = "school-family",
  eyebrow,
  children,
}: {
  title: string;
  intro?: string;
  image?: string;
  eyebrow?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Photo src={image} alt="" priority sizes="100vw" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-40" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink/30" aria-hidden="true" />
      <div className="container-x py-16 sm:py-20 lg:py-24">
        {eyebrow && <p className="eyebrow mb-4 text-sun">{eyebrow}</p>}
        <h1 className="max-w-3xl text-4xl font-semibold sm:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg text-white/85 sm:text-xl">{intro}</p>}
        {children}
      </div>
      <div className="brand-stripe" />
    </section>
  );
}

export function Empty({ icon = "📭", text }: { icon?: string; text: string }) {
  return (
    <div className="card p-10 text-center text-muted">
      <div className="mb-3 text-4xl" aria-hidden="true">
        {icon}
      </div>
      <p>{text}</p>
    </div>
  );
}
