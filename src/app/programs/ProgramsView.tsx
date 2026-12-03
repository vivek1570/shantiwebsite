"use client";

import Link from "next/link";
import Photo from "@/components/Photo";
import { Icon, PageHero, SectionHeading } from "@/components/ui";
import { useLanguage } from "@/context/LanguageContext";
import { programs } from "@/data/siteData";

export default function ProgramsView() {
  const { t } = useLanguage();

  const groups = [
    { id: "education", en: "Education", ml: "വിദ്യാഭ്യാസം", photo: "classroom", tone: "bg-sun-50" },
    { id: "therapy", en: "Therapy", ml: "തെറാപ്പി", photo: "activities-collage", tone: "bg-sky-50" },
    { id: "vocational", en: "Vocational training", ml: "തൊഴിൽ പരിശീലനം", photo: "vocational-tailoring", tone: "bg-leaf-50" },
    { id: "activities", en: "Arts & activities", ml: "കലയും പ്രവർത്തനങ്ങളും", photo: "morning-assembly", tone: "bg-brand-50" },
    { id: "care", en: "Care & transport", ml: "പരിചരണവും യാത്രയും", photo: "school-buses", tone: "bg-sand" },
  ];

  return (
    <>
      <PageHero
        image="classroom"
        eyebrow={t("What we do", "ഞങ്ങൾ ചെയ്യുന്നത്")}
        title={t("Our Programs", "ഞങ്ങളുടെ പരിപാടികൾ")}
        intro={t("Nurturing abilities, building skills and growing independence — at each student’s own pace.", "ഓരോ വിദ്യാർത്ഥിയുടെയും വേഗതയിൽ — കഴിവുകൾ വളർത്തി, നൈപുണ്യം നൽകി, സ്വാശ്രയത്വത്തിലേക്ക്.")}
      />

      <section className="border-b border-line bg-leaf-50 py-10">
        <div className="container-x flex flex-col items-center gap-3 text-center">
          <p className="text-2xl font-heading font-semibold text-leaf-dark">{t("Education without a financial barrier", "സാമ്പത്തിക തടസ്സമില്ലാത്ത വിദ്യാഭ്യാസം")}</p>
          <p className="max-w-2xl text-lg text-muted">
            {t(
              "No fees are charged to families. Every program below is sustained by the community, donors and Vettam Kalasamskarika Vedi.",
              "കുടുംബങ്ങളിൽ നിന്ന് ഫീസ് ഈടാക്കുന്നില്ല. താഴെയുള്ള എല്ലാ പരിപാടികളും സമൂഹം, ദാതാക്കൾ, വെട്ടം കലാസാംസ്‌കാരിക വേദി എന്നിവരുടെ പിന്തുണയിലാണ്."
            )}
          </p>
        </div>
      </section>

      <div className="py-12 lg:py-20">
        {groups.map((g, gi) => {
          const items = programs.filter((p) => p.category === g.id);
          if (!items.length) return null;
          return (
            <section key={g.id} className="container-x py-10" aria-labelledby={`grp-${g.id}`}>
              <div className={`grid items-center gap-8 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-[1fr_1.4fr] ${g.tone}`}>
                <Photo src={g.photo} alt={t(g.en, g.ml)} sizes="(min-width: 1024px) 40vw, 100vw" className={`aspect-[4/3] w-full rounded-2xl object-cover ${gi % 2 ? "lg:order-2" : ""}`} />
                <div>
                  <h2 id={`grp-${g.id}`} className="text-3xl font-semibold">
                    {t(g.en, g.ml)}
                  </h2>
                  <div className="mt-6 grid gap-4">
                    {items.map((p) => (
                      <article key={p.name} className="flex gap-4 rounded-2xl bg-white p-5 shadow-soft">
                        <span className="text-3xl" aria-hidden="true">
                          {p.icon}
                        </span>
                        <div>
                          <h3 className="text-lg font-semibold">{t(p.name, p.nameMl)}</h3>
                          <p className="mt-1 text-muted">{t(p.description, p.descriptionMl)}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="bg-white py-20">
        <div className="container-x text-center">
          <SectionHeading title={t("Admissions", "പ്രവേശനം")} intro={t("Families who would like their child to join can call or visit the school. Our staff will guide you through the process.", "കുട്ടിയെ ചേർക്കാൻ ആഗ്രഹിക്കുന്ന കുടുംബങ്ങൾക്ക് സ്‌കൂളിനെ വിളിക്കുകയോ സന്ദർശിക്കുകയോ ചെയ്യാം. ജീവനക്കാർ നിങ്ങളെ സഹായിക്കും.")} />
          <Link href="/contact/" className="btn bg-brand text-white hover:bg-brand-dark">
            {t("Contact the school", "സ്‌കൂളുമായി ബന്ധപ്പെടുക")} <Icon name="arrow" />
          </Link>
        </div>
      </section>
    </>
  );
}
