"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { navLinks, schoolInfo } from "@/data/siteData";
import { Icon, useContact } from "@/components/ui";

function Brand() {
  const { t } = useLanguage();
  return (
    <Link href="/" className="flex min-w-0 items-center gap-3" aria-label={`${schoolInfo.popularName} — home`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/logo-sm.webp" alt="" width={48} height={47} className="size-12 shrink-0 rounded-xl object-cover shadow-sm" />
      <span className="min-w-0 leading-tight">
        <span className="block truncate font-heading text-lg font-semibold text-ink sm:text-xl xl:overflow-visible xl:whitespace-nowrap xl:text-lg 2xl:text-xl">{t(schoolInfo.popularName, schoolInfo.popularNameMl)}</span>
        <span className="block truncate text-xs text-muted sm:text-[0.8rem]">
          {t("P. Balakrishnan Master Memorial · Vettom", "പി. ബാലകൃഷ്ണൻ മാസ്റ്റർ മെമ്മോറിയൽ · വെട്ടം")}
        </span>
      </span>
    </Link>
  );
}

function Toggles({ dark = false }: { dark?: boolean }) {
  const { lang, toggleLang, largeText, toggleLargeText, t } = useLanguage();
  const base = `inline-flex h-8 min-w-8 items-center justify-center rounded-full border px-3 text-sm font-bold transition-colors ${
    dark ? "border-white/30 text-white hover:bg-white/10" : "border-line text-ink hover:bg-sand"
  }`;
  return (
    <div className="flex items-center gap-2">
      <button onClick={toggleLang} className={base} aria-label={t("Switch to Malayalam", "Switch to English")} lang={lang === "en" ? "ml" : "en"}>
        {lang === "en" ? "മലയാളം" : "English"}
      </button>
      <button
        onClick={toggleLargeText}
        className={base}
        aria-pressed={largeText}
        aria-label={t("Larger text", "വലിയ അക്ഷരം")}
        title={t("Larger text", "വലിയ അക്ഷരം")}
      >
        A<span className="text-xs">{largeText ? "−" : "+"}</span>
      </button>
    </div>
  );
}

/** Slim bar above the menu: phone + language + text size (always visible, also on phones) */
function UtilityBar() {
  const { t } = useLanguage();
  const c = useContact();
  return (
    <div className="bg-ink text-white/85">
      <div className="container-x flex h-11 items-center justify-between gap-3 text-sm">
        <p className="flex min-w-0 items-center gap-4">
          {c.telHref && (
            <a href={c.telHref} className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-white">
              <Icon name="phone" className="size-4 text-sun" /> {c.phoneDisplay}
            </a>
          )}
          <span className="hidden truncate sm:inline">{t("Vettom, Tirur · Free for every family", "വെട്ടം, തിരൂർ · എല്ലാ കുടുംബങ്ങൾക്കും സൗജന്യം")}</span>
        </p>
        <Toggles dark />
      </div>
    </div>
  );
}

export default function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when the page changes; lock page scroll while it is open
  // eslint-disable-next-line react-hooks/set-state-in-effect -- reset menu on navigation
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname === href.replace(/\/$/, "");

  return (
    <>
      <UtilityBar />
      <header className={`sticky top-0 z-40 bg-white/95 backdrop-blur transition-shadow ${scrolled ? "shadow-soft" : ""}`}>
        <nav className="container-x flex h-[4.5rem] items-center justify-between gap-4" aria-label="Main">
          <Brand />

          <ul className="hidden items-center gap-0.5 xl:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={`whitespace-nowrap rounded-full px-2.5 py-2 text-[0.92rem] font-semibold transition-colors ${
                    isActive(l.href) ? "bg-brand-50 text-brand" : "text-ink hover:bg-sand"
                  }`}
                >
                  {t(l.label, l.labelMl)}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <Link href="/food-donation/" className="btn bg-sun text-ink hover:bg-[#ffb52e]">
              <Icon name="bowl" className="hidden size-5 2xl:block" />
              {t("Sponsor a Meal", "ഭക്ഷണം നൽകാം")}
            </Link>
            <Link href="/support/" className="btn bg-brand text-white hover:bg-brand-dark">
              <Icon name="heart" className="hidden size-5 2xl:block" />
              {t("Donate", "സംഭാവന")}
            </Link>
          </div>

          <button
            className="inline-flex size-12 items-center justify-center rounded-full border border-line xl:hidden"
            onClick={() => setOpen(true)}
            aria-label={t("Open menu", "മെനു തുറക്കുക")}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Icon name="menu" className="size-6" />
          </button>
        </nav>
        <div className="brand-stripe" />

        {/* Mobile menu */}
        {open && (
          <div
            id="mobile-menu"
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink text-white xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="container-x flex h-[4.5rem] items-center justify-between">
              <span className="font-heading text-xl">{t(schoolInfo.popularName, schoolInfo.popularNameMl)}</span>
              <button
                onClick={() => setOpen(false)}
                className="inline-flex size-12 items-center justify-center rounded-full border border-white/30"
                aria-label={t("Close menu", "മെനു അടയ്ക്കുക")}
              >
                <Icon name="close" className="size-6" />
              </button>
            </div>
            <ul className="container-x flex-1 py-4">
              {[{ href: "/", label: "Home", labelMl: "ഹോം" }, ...navLinks, { href: "/our-team/", label: "Our Team", labelMl: "ഞങ്ങളുടെ ടീം" }].map((l) => (
                <li key={l.href} className="border-b border-white/10">
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`flex items-center justify-between py-4 text-xl font-semibold ${isActive(l.href) ? "text-sun" : ""}`}
                  >
                    {t(l.label, l.labelMl)}
                    <Icon name="chevronR" className="size-5 opacity-50" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="container-x space-y-3 pb-8">
              <Link href="/food-donation/" className="btn w-full bg-sun text-ink">
                <Icon name="bowl" /> {t("Sponsor a Meal", "ഭക്ഷണം സ്‌പോൺസർ ചെയ്യൂ")}
              </Link>
              <Link href="/support/" className="btn w-full bg-brand-bright text-white">
                <Icon name="heart" /> {t("Donate", "സംഭാവന ചെയ്യൂ")}
              </Link>
              <div className="flex justify-center pt-2">
                <Toggles dark />
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
