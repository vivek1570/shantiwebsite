"use client";

import Link from "next/link";
import Photo from "@/components/Photo";
import Timeline from "@/components/Timeline";
import { Icon, PageHero, SectionHeading } from "@/components/ui";
import { useLanguage } from "@/context/LanguageContext";
import { schoolInfo } from "@/data/siteData";

export default function StoryView() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        image="school-campus"
        eyebrow={t("Since 2002", "2002 മുതൽ")}
        title={t("Our Story", "ഞങ്ങളുടെ കഥ")}
        intro={t(
          "From a single room with seven children to a campus that serves the whole region — a story of community, compassion and education.",
          "ഏഴ് കുട്ടികളുള്ള ഒരു മുറിയിൽ നിന്ന് പ്രദേശത്തിനാകെ സേവനം നൽകുന്ന കാമ്പസിലേക്ക് — സമൂഹത്തിന്റെയും കരുണയുടെയും വിദ്യാഭ്യാസത്തിന്റെയും കഥ."
        )}
      />

      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading align="left" eyebrow={t("The need", "ആവശ്യം")} title={t("Why the school was started", "സ്‌കൂൾ തുടങ്ങാനുള്ള കാരണം")} />
            <div className="space-y-4 text-lg text-muted">
              <p>
                {t(
                  "In the early 2000s, families in Vettom raising children with disabilities had very few places to turn. Special education, therapy and day care were far away and out of reach for most.",
                  "2000-കളുടെ തുടക്കത്തിൽ, ഭിന്നശേഷി കുട്ടികളെ വളർത്തുന്ന വെട്ടത്തെ കുടുംബങ്ങൾക്ക് ആശ്രയിക്കാൻ ഇടങ്ങൾ വളരെ കുറവായിരുന്നു. സ്‌പെഷ്യൽ വിദ്യാഭ്യാസവും തെറാപ്പിയും ദൂരെയും മിക്കവർക്കും അപ്രാപ്യവുമായിരുന്നു."
                )}
              </p>
              <p>
                {t(
                  "Historical accounts describe how the struggles of one local family — with three children with disabilities — moved the community to act. Not out of pity, but out of a belief that every child can learn and grow.",
                  "മൂന്ന് ഭിന്നശേഷി കുട്ടികളുള്ള ഒരു പ്രാദേശിക കുടുംബത്തിന്റെ ബുദ്ധിമുട്ടുകൾ സമൂഹത്തെ പ്രവർത്തനത്തിലേക്ക് നയിച്ചുവെന്ന് ചരിത്ര രേഖകൾ പറയുന്നു. സഹതാപം കൊണ്ടല്ല, ഓരോ കുട്ടിക്കും പഠിക്കാനും വളരാനും കഴിയുമെന്ന വിശ്വാസം കൊണ്ട്."
                )}
              </p>
            </div>
          </div>
          <div>
            <SectionHeading align="left" tone="leaf" eyebrow={t("The beginning", "ആരംഭം")} title={t("Seven children, one room", "ഏഴ് കുട്ടികൾ, ഒരു മുറി")} />
            <div className="space-y-4 text-lg text-muted">
              <p>
                {t(
                  `On ${schoolInfo.foundedDate}, ${schoolInfo.historicalName} opened in a single room of the two-storey building of ${schoolInfo.organization}, with ${schoolInfo.initialStudents} children.`,
                  `${schoolInfo.foundedDateMl}-ന്, ${schoolInfo.organizationMl}-യുടെ ഇരുനില കെട്ടിടത്തിലെ ഒരു മുറിയിൽ ${schoolInfo.initialStudents} കുട്ടികളുമായി ${schoolInfo.historicalNameMl} ആരംഭിച്ചു.`
                )}
              </p>
              <p>
                {t(
                  `P. Balakrishnan Master, associated with the leadership of ${schoolInfo.organization}, played a central role in building the school. Today it carries his name in his memory.`,
                  `${schoolInfo.organizationMl}-യുടെ നേതൃത്വവുമായി ബന്ധപ്പെട്ട പി. ബാലകൃഷ്ണൻ മാസ്റ്റർ സ്‌കൂൾ കെട്ടിപ്പടുക്കുന്നതിൽ പ്രധാന പങ്ക് വഹിച്ചു. ഇന്ന് സ്‌കൂൾ അദ്ദേഹത്തിന്റെ സ്മരണയിൽ അദ്ദേഹത്തിന്റെ പേര് വഹിക്കുന്നു.`
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow={t("Milestones", "നാഴികക്കല്ലുകൾ")} title={t("How we grew", "ഞങ്ങൾ വളർന്ന വഴി")} />
          <Timeline />
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <Photo src="morning-assembly" alt={t("Students and staff at morning assembly", "പ്രഭാത അസംബ്ലിയിൽ വിദ്യാർത്ഥികളും ജീവനക്കാരും")} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift" />
          <div>
            <SectionHeading
              align="left"
              tone="sky"
              eyebrow={t("One school, two names", "ഒരു സ്‌കൂൾ, രണ്ട് പേരുകൾ")}
              title={t("Santhi / Shanti Special School → P. Balakrishnan Master Memorial", "ശാന്തി സ്‌പെഷ്യൽ സ്‌കൂൾ → പി. ബാലകൃഷ്ണൻ മാസ്റ്റർ മെമ്മോറിയൽ")}
            />
            <p className="text-lg text-muted">
              {t(
                "Many people in Vettom still know us as Shanti (Santhi) Special School. The school now carries the name of P. Balakrishnan Master, honouring his contribution to the children and the community. The mission has never changed.",
                "വെട്ടത്തെ പലർക്കും ഞങ്ങൾ ഇന്നും ശാന്തി സ്‌പെഷ്യൽ സ്‌കൂളാണ്. കുട്ടികൾക്കും സമൂഹത്തിനും നൽകിയ സംഭാവനയെ മാനിച്ച് സ്‌കൂൾ ഇപ്പോൾ പി. ബാലകൃഷ്ണൻ മാസ്റ്ററുടെ പേര് വഹിക്കുന്നു. ദൗത്യം ഒരിക്കലും മാറിയിട്ടില്ല."
              )}
            </p>
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                [t("Founded", "സ്ഥാപിതം"), schoolInfo.foundedDate],
                [t("Run by", "നടത്തിപ്പ്"), t(schoolInfo.organization, schoolInfo.organizationMl)],
                [t("Registration", "രജിസ്ട്രേഷൻ"), schoolInfo.registration],
                [t("Donations", "സംഭാവനകൾ"), "80G"],
              ].map(([k, v]) => (
                <div key={k} className="rounded-xl bg-white p-4 shadow-soft">
                  <dt className="text-sm text-muted">{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-brand-50 py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow={t("Our organisation", "ഞങ്ങളുടെ സംഘടന")} title={t("Built and run by the community", "സമൂഹം കെട്ടിപ്പടുത്ത്, സമൂഹം നടത്തുന്നു")} />
          <div className="mx-auto flex max-w-4xl flex-col items-stretch gap-3 md:flex-row md:items-center">
            {[
              [t(schoolInfo.organization, schoolInfo.organizationMl), "bg-brand text-white"],
              [t(schoolInfo.popularName, schoolInfo.popularNameMl), "bg-white text-brand"],
              [t("Students & families", "വിദ്യാർത്ഥികളും കുടുംബങ്ങളും"), "bg-white text-leaf-dark"],
              [t("The whole community", "സമൂഹം മുഴുവൻ"), "bg-white text-sky-dark"],
            ].map(([label, cls], i, arr) => (
              <div key={label} className="flex flex-1 flex-col items-center gap-3 md:flex-row">
                <div className={`w-full rounded-2xl px-5 py-4 text-center font-bold shadow-soft ${cls}`}>{label}</div>
                {i < arr.length - 1 && <span className="text-2xl text-brand md:-rotate-90" aria-hidden="true">↓</span>}
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/our-team/" className="btn bg-ink text-white hover:bg-brand-dark">
              {t("Meet our team", "ഞങ്ങളുടെ ടീം")} <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
