"use client";

import Link from "next/link";
import { DonateBox } from "@/components/Cards";
import { Icon, PageHero, SectionHeading, useContact, WhatsAppIcon } from "@/components/ui";
import { useLanguage } from "@/context/LanguageContext";
import { schoolInfo } from "@/data/siteData";

export default function SupportView() {
  const { t } = useLanguage();
  const c = useContact();

  const ways = [
    { icon: "🍽️", en: "Sponsor a meal", ml: "ഭക്ഷണം സ്‌പോൺസർ ചെയ്യുക", d: "Book breakfast or lunch online for a day of your choice.", dm: "ഇഷ്ടമുള്ള ദിവസത്തേക്ക് പ്രാതലോ ഊണോ ഓൺലൈനായി ബുക്ക് ചെയ്യൂ.", href: "/food-donation/" },
    { icon: "🛍️", en: "Buy student products", ml: "വിദ്യാർത്ഥികളുടെ ഉൽപ്പന്നങ്ങൾ വാങ്ങുക", d: "Bags, mats and cleaning products from our vocational unit.", dm: "തൊഴിൽ യൂണിറ്റിലെ സഞ്ചികൾ, ചവിട്ടികൾ, ശുചീകരണ ഉൽപ്പന്നങ്ങൾ.", href: "/shop/" },
    { icon: "🎁", en: "Donate equipment", ml: "ഉപകരണങ്ങൾ നൽകുക", d: "Therapy equipment, wheelchairs, learning materials, sewing machines.", dm: "തെറാപ്പി ഉപകരണങ്ങൾ, വീൽചെയറുകൾ, പഠന സാമഗ്രികൾ, തയ്യൽ മെഷീനുകൾ." },
    { icon: "🚌", en: "Support transport", ml: "യാത്രയ്ക്ക് സഹായം", d: "Fuel and maintenance for the buses that bring students to school.", dm: "വിദ്യാർത്ഥികളെ കൊണ്ടുവരുന്ന ബസുകളുടെ ഇന്ധനവും അറ്റകുറ്റപ്പണിയും." },
    { icon: "🤝", en: "Volunteer", ml: "സന്നദ്ധസേവനം", d: "Teach a skill, help at events, or bring your professional expertise.", dm: "ഒരു കഴിവ് പഠിപ്പിക്കുക, പരിപാടികളിൽ സഹായിക്കുക, പ്രൊഫഷണൽ സേവനം നൽകുക." },
    { icon: "🏢", en: "CSR partnership", ml: "CSR പങ്കാളിത്തം", d: "Companies can support programs, infrastructure or a full year of meals.", dm: "കമ്പനികൾക്ക് പരിപാടികൾ, കെട്ടിടങ്ങൾ, ഒരു വർഷത്തെ ഭക്ഷണം എന്നിവ സ്‌പോൺസർ ചെയ്യാം." },
  ];

  return (
    <>
      <PageHero
        image="school-family"
        eyebrow={t("100% community supported", "പൂർണ്ണമായും സമൂഹ പിന്തുണയിൽ")}
        title={t("Help us continue the journey", "ഈ യാത്ര തുടരാൻ സഹായിക്കൂ")}
        intro={t(
          "The school charges no fees and takes no money from families. Your support keeps classrooms, therapy, meals and buses running.",
          "സ്‌കൂൾ ഫീസ് ഈടാക്കുന്നില്ല, കുടുംബങ്ങളിൽ നിന്ന് പണം വാങ്ങുന്നില്ല. നിങ്ങളുടെ പിന്തുണയാണ് ക്ലാസുകളും തെറാപ്പിയും ഭക്ഷണവും ബസുകളും നടത്തുന്നത്."
        )}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#donate" className="btn bg-brand-bright text-white hover:bg-brand">
            <Icon name="heart" /> {t("Donate now", "ഇപ്പോൾ സംഭാവന ചെയ്യൂ")}
          </a>
          <Link href="/food-donation/" className="btn bg-sun text-ink">
            <Icon name="bowl" /> {t("Sponsor a meal", "ഭക്ഷണം സ്‌പോൺസർ ചെയ്യൂ")}
          </Link>
        </div>
      </PageHero>

      <section id="donate" className="scroll-mt-24 py-16 lg:py-24">
        <div className="container-x max-w-4xl">
          <SectionHeading eyebrow={t("Give directly", "നേരിട്ട് നൽകാം")} title={t("Donate by bank transfer or UPI", "ബാങ്ക് ട്രാൻസ്ഫർ / UPI വഴി സംഭാവന")} />
          <DonateBox />
          <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-sun-50 p-6 sm:flex-row sm:items-center">
            <span className="text-3xl" aria-hidden="true">
              🧾
            </span>
            <div className="flex-1">
              <p className="font-bold">{t("80G tax exemption & receipts", "80G നികുതി ഇളവും രസീതും")}</p>
              <p className="text-muted">
                {t(
                  `Donations are eligible for Income Tax 80G exemption (Reg. ${schoolInfo.registration}). After donating, send your name, PAN and transaction details on WhatsApp to receive a receipt.`,
                  `സംഭാവനകൾക്ക് 80G ആദായ നികുതി ഇളവുണ്ട് (രജി. ${schoolInfo.registration}). സംഭാവന നൽകിയ ശേഷം രസീതിനായി പേര്, PAN, ഇടപാട് വിവരങ്ങൾ WhatsApp-ൽ അയയ്ക്കുക.`
                )}
              </p>
            </div>
            {c.whatsapp && (
              <a href={c.waHref("Hello, I have made a donation. Name: , PAN: , Amount: , Transaction ID: ")} target="_blank" rel="noopener noreferrer" className="btn shrink-0 bg-[#1f9d55] text-white">
                <WhatsAppIcon /> {t("Send details", "വിവരങ്ങൾ അയയ്ക്കൂ")}
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-x">
          <SectionHeading eyebrow={t("More ways", "മറ്റ് വഴികൾ")} title={t("Other ways you can help", "സഹായിക്കാനുള്ള മറ്റ് വഴികൾ")} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ways.map((w) => {
              const inner = (
                <>
                  <span className="text-4xl" aria-hidden="true">
                    {w.icon}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold">{t(w.en, w.ml)}</h3>
                  <p className="mt-1 flex-1 text-muted">{t(w.d, w.dm)}</p>
                  <span className="mt-4 inline-flex items-center gap-1 font-bold text-brand">
                    {w.href ? t("Open", "തുറക്കുക") : t("Talk to us", "ഞങ്ങളോട് സംസാരിക്കൂ")} <Icon name="arrow" className="size-4" />
                  </span>
                </>
              );
              return (
                <Link key={w.en} href={w.href || "/contact/"} className="card flex flex-col p-6 transition-shadow hover:shadow-lift">
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-x max-w-4xl">
          <SectionHeading tone="leaf" eyebrow={t("Transparency", "സുതാര്യത")} title={t("Where your support goes", "നിങ്ങളുടെ പിന്തുണ എവിടേക്ക്")} />
          <div className="flex flex-wrap justify-center gap-3">
            {[
              ["📚", "Education", "വിദ്യാഭ്യാസം"],
              ["🩺", "Therapy", "തെറാപ്പി"],
              ["🍽️", "Meals", "ഭക്ഷണം"],
              ["🚌", "Transport", "യാത്ര"],
              ["🧵", "Vocational unit", "തൊഴിൽ യൂണിറ്റ്"],
              ["👩‍🏫", "Staff salaries", "ജീവനക്കാരുടെ ശമ്പളം"],
              ["🏗️", "Building & upkeep", "കെട്ടിടവും പരിപാലനവും"],
              ["🎨", "Activities", "പ്രവർത്തനങ്ങൾ"],
            ].map(([i, en, ml]) => (
              <span key={en} className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-5 py-3 font-semibold">
                <span aria-hidden="true">{i}</span> {t(en, ml)}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
