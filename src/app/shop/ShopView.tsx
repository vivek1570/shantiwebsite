"use client";

import { DonateBox, ProductCard } from "@/components/Cards";
import { Empty, Icon, PageHero, SectionHeading, useContact, WhatsAppIcon } from "@/components/ui";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";

export default function ShopView() {
  const { t } = useLanguage();
  const { products } = useContent();
  const c = useContact();
  const sorted = [...products].sort((a, b) => Number(b.inStock) - Number(a.inStock));

  return (
    <>
      <PageHero
        image="vocational-tailoring"
        eyebrow={t("Made with pride", "അഭിമാനത്തോടെ നിർമ്മിച്ചത്")}
        title={t("Shop — made by our students", "ഷോപ്പ് — വിദ്യാർത്ഥികൾ നിർമ്മിച്ചത്")}
        intro={t(
          "Products from our vocational unit. Every purchase gives our students income, confidence and the pride of real work.",
          "ഞങ്ങളുടെ തൊഴിൽ യൂണിറ്റിലെ ഉൽപ്പന്നങ്ങൾ. ഓരോ വാങ്ങലും വിദ്യാർത്ഥികൾക്ക് വരുമാനവും ആത്മവിശ്വാസവും യഥാർത്ഥ ജോലിയുടെ അഭിമാനവും നൽകുന്നു."
        )}
      />

      <section className="py-16 lg:py-20">
        <div className="container-x">
          <ol className="mb-12 grid gap-4 md:grid-cols-3">
            {[
              { icon: "bag" as const, en: "Choose a product", ml: "ഉൽപ്പന്നം തിരഞ്ഞെടുക്കുക" },
              { icon: "phone" as const, en: "Order on WhatsApp or call", ml: "WhatsApp-ൽ ഓർഡർ ചെയ്യുക / വിളിക്കുക" },
              { icon: "heart" as const, en: "Pay by UPI / bank, or cash on pickup", ml: "UPI / ബാങ്ക് വഴി, അല്ലെങ്കിൽ നേരിട്ട് പണം നൽകുക" },
            ].map((s, i) => (
              <li key={s.en} className="flex items-center gap-4 rounded-2xl bg-leaf-50 p-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-leaf font-bold text-white">{i + 1}</span>
                <span className="font-semibold">{t(s.en, s.ml)}</span>
              </li>
            ))}
          </ol>

          {sorted.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {sorted.map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
          ) : (
            <Empty icon="🛍️" text={t("New products are coming soon.", "പുതിയ ഉൽപ്പന്നങ്ങൾ ഉടൻ വരുന്നു.")} />
          )}

          <div className="mt-12 flex flex-col items-center gap-4 rounded-[2rem] bg-white p-8 text-center shadow-soft">
            <p className="font-heading text-2xl font-semibold">{t("Bulk orders, gifting or events?", "ബൾക്ക് ഓർഡർ, സമ്മാനങ്ങൾ, പരിപാടികൾ?")}</p>
            <p className="max-w-xl text-muted">
              {t("Offices, shops and families can place larger orders — talk to us and we will plan it with the students.", "ഓഫീസുകൾക്കും കടകൾക്കും കുടുംബങ്ങൾക്കും വലിയ ഓർഡറുകൾ നൽകാം — ഞങ്ങളോട് സംസാരിക്കൂ.")}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              {c.whatsapp && (
                <a href={c.waHref("Hello, I would like to place a bulk order of student-made products.")} target="_blank" rel="noopener noreferrer" className="btn bg-[#1f9d55] text-white hover:bg-[#178048]">
                  <WhatsAppIcon /> WhatsApp
                </a>
              )}
              {c.telHref && (
                <a href={c.telHref} className="btn border-2 border-line hover:bg-sand">
                  <Icon name="phone" /> {c.phoneDisplay}
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="container-x max-w-4xl">
          <SectionHeading
            tone="leaf"
            eyebrow={t("Paying for your order", "പണമടയ്ക്കൽ")}
            title={t("How to pay", "എങ്ങനെ പണമടയ്ക്കാം")}
            intro={t(
              "After we confirm your order on WhatsApp or phone, pay by UPI or bank transfer and send us a screenshot — or simply pay cash when you collect.",
              "WhatsApp-ലോ ഫോണിലോ ഓർഡർ സ്ഥിരീകരിച്ച ശേഷം UPI / ബാങ്ക് ട്രാൻസ്ഫർ വഴി പണമടച്ച് സ്‌ക്രീൻഷോട്ട് അയയ്ക്കുക — അല്ലെങ്കിൽ കൈപ്പറ്റുമ്പോൾ പണം നൽകുക."
            )}
          />
          <DonateBox />
        </div>
      </section>
    </>
  );
}
