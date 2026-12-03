"use client";

import FAQAccordion from "@/components/FAQAccordion";
import { Icon, PageHero, SectionHeading, useContact, WhatsAppIcon } from "@/components/ui";
import { useLanguage } from "@/context/LanguageContext";
import { management, schoolInfo } from "@/data/siteData";

export default function ContactView() {
  const { t } = useLanguage();
  const c = useContact();

  return (
    <>
      <PageHero
        image="school-entrance"
        eyebrow={t("We’d love to hear from you", "നിങ്ങളെ കേൾക്കാൻ ഞങ്ങൾ കാത്തിരിക്കുന്നു")}
        title={t("Contact & Visit", "ബന്ധപ്പെടുക & സന്ദർശിക്കുക")}
        intro={t("For admissions, visits, celebrations with our students, or to support the school.", "പ്രവേശനം, സന്ദർശനം, വിദ്യാർത്ഥികളോടൊപ്പമുള്ള ആഘോഷങ്ങൾ, അല്ലെങ്കിൽ സ്‌കൂളിനെ സഹായിക്കാൻ.")}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          {c.telHref && (
            <a href={c.telHref} className="btn bg-white text-ink">
              <Icon name="phone" /> {t("Call", "വിളിക്കൂ")}
            </a>
          )}
          {c.whatsapp && (
            <a href={c.waHref("Hello, I would like to know more about the school.")} target="_blank" rel="noopener noreferrer" className="btn bg-[#1f9d55] text-white">
              <WhatsAppIcon /> WhatsApp
            </a>
          )}
          <a href={schoolInfo.googleMapsLink} target="_blank" rel="noopener noreferrer" className="btn bg-sun text-ink">
            <Icon name="pin" /> {t("Directions", "വഴി")}
          </a>
        </div>
      </PageHero>

      <section className="py-16 lg:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="card p-6">
              <p className="eyebrow text-brand">{t("Address", "വിലാസം")}</p>
              <p className="mt-2 text-lg font-semibold">{t(schoolInfo.currentName, schoolInfo.currentNameMl)}</p>
              <address className="not-italic text-muted">{t(schoolInfo.fullAddress, schoolInfo.fullAddressMl)}</address>
            </div>
            <div className="card p-6">
              <p className="eyebrow text-brand">{t("Opening hours", "പ്രവർത്തന സമയം")}</p>
              <p className="mt-2 text-lg">{t(schoolInfo.openingHours, schoolInfo.openingHoursMl)}</p>
              <p className="mt-1 text-sm text-muted">{t("Please call before visiting.", "സന്ദർശിക്കുന്നതിന് മുമ്പ് വിളിക്കുക.")}</p>
            </div>
            <div className="card p-6">
              <p className="eyebrow text-brand">{t("Contact persons", "ബന്ധപ്പെടേണ്ടവർ")}</p>
              <ul className="mt-3 divide-y divide-line">
                {management.map((m) => (
                  <li key={m.name} className="flex flex-wrap items-center justify-between gap-3 py-3">
                    <div>
                      <p className="font-semibold">{t(m.name, m.nameMl)}</p>
                      <p className="text-sm text-muted">{t(m.position, m.positionMl)}</p>
                    </div>
                    {m.phone && (
                      <a href={`tel:+91${m.phone.replace(/\D/g, "")}`} className="btn min-h-11 border-2 border-line px-4 py-2 text-ink hover:bg-sand">
                        <Icon name="phone" className="size-4" /> {m.phone.replace(/(\d{5})(\d{5})/, "$1 $2")}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            {c.email && (
              <a href={`mailto:${c.email}`} className="card flex items-center gap-3 p-6 font-semibold hover:shadow-lift">
                <Icon name="mail" /> {c.email}
              </a>
            )}
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-line bg-sand shadow-soft">
            <iframe
              src={schoolInfo.googleMapsEmbed}
              className="h-full min-h-[24rem] w-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={t("Map showing the school in Vettom", "വെട്ടത്തെ സ്‌കൂൾ കാണിക്കുന്ന മാപ്പ്")}
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="FAQ" title={t("Frequently asked questions", "പതിവ് ചോദ്യങ്ങൾ")} />
          <FAQAccordion />
        </div>
      </section>
    </>
  );
}
