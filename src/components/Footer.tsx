"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { navLinks, schoolInfo } from "@/data/siteData";
import { Icon, useContact, WhatsAppIcon } from "@/components/ui";

export default function Footer() {
  const { t } = useLanguage();
  const c = useContact();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-white/80">
      <div className="brand-stripe" />
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-sm.webp" alt="" width={56} height={55} loading="lazy" className="size-14 rounded-xl object-cover" />
            <div>
              <p className="font-heading text-xl font-semibold text-white">{t(schoolInfo.popularName, schoolInfo.popularNameMl)}</p>
              <p className="text-sm">{t(schoolInfo.currentName, schoolInfo.currentNameMl)}</p>
            </div>
          </div>
          <p className="mt-5 max-w-md">
            {t(
              `A free, charitable special school in Vettom since 2002, run by ${schoolInfo.organization}. No fees are taken from any family — the school runs entirely on community support.`,
              `2002 മുതൽ വെട്ടത്ത് പ്രവർത്തിക്കുന്ന, ${schoolInfo.organizationMl} നടത്തുന്ന സൗജന്യ ജീവകാരുണ്യ സ്‌പെഷ്യൽ സ്‌കൂൾ. ഒരു കുടുംബത്തിൽ നിന്നും ഫീസ് വാങ്ങുന്നില്ല — സമൂഹ പിന്തുണയിലാണ് പ്രവർത്തനം.`
            )}
          </p>
          <p className="mt-4 font-heading italic text-sun">“{t(schoolInfo.motto, schoolInfo.mottoMl)}”</p>
        </div>

        <div>
          <h2 className="mb-4 font-body text-sm font-bold uppercase tracking-wider text-white">{t("Explore", "പേജുകൾ")}</h2>
          <ul className="space-y-2">
            {[...navLinks, { href: "/our-team/", label: "Our Team", labelMl: "ഞങ്ങളുടെ ടീം" }, { href: "/food-donation/", label: "Sponsor a Meal", labelMl: "ഭക്ഷണം സ്‌പോൺസർ ചെയ്യൂ" }, { href: "/support/", label: "Donate", labelMl: "സംഭാവന" }].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white hover:underline">
                  {t(l.label, l.labelMl)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-body text-sm font-bold uppercase tracking-wider text-white">{t("Reach us", "ബന്ധപ്പെടുക")}</h2>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <Icon name="pin" className="mt-1 size-5 shrink-0 text-sun" />
              <a href={schoolInfo.googleMapsLink} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                {t(schoolInfo.fullAddress, schoolInfo.fullAddressMl)}
              </a>
            </li>
            {c.telHref && (
              <li className="flex gap-3">
                <Icon name="phone" className="mt-1 size-5 shrink-0 text-sun" />
                <a href={c.telHref} className="hover:text-white">
                  {c.phoneDisplay}
                </a>
              </li>
            )}
            {c.whatsapp && (
              <li className="flex gap-3">
                <WhatsAppIcon className="mt-1 size-5 shrink-0 text-sun" />
                <a href={c.waHref("Hello, I would like to know more about the school.")} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  WhatsApp
                </a>
              </li>
            )}
            {c.email && (
              <li className="flex gap-3">
                <Icon name="mail" className="mt-1 size-5 shrink-0 text-sun" />
                <a href={`mailto:${c.email}`} className="break-all hover:text-white">
                  {c.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {schoolInfo.organization}. {t(`Reg. ${schoolInfo.registration} · 80G tax exemption`, `രജി. ${schoolInfo.registration} · 80G നികുതി ഇളവ്`)}
          </p>
          <Link href="/admin/" className="text-white/40 hover:text-white" rel="nofollow">
            {t("Staff login", "സ്റ്റാഫ് ലോഗിൻ")}
          </Link>
        </div>
      </div>
    </footer>
  );
}
