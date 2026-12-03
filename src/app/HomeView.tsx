"use client";

import Link from "next/link";
import Photo from "@/components/Photo";
import { NewsCard, ProductCard } from "@/components/Cards";
import { Icon, IconName, SectionHeading } from "@/components/ui";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";
import { programs, schoolInfo, statistics, testimonials } from "@/data/siteData";
import { sortNews } from "@/lib/sortNews";
import { useToday } from "@/lib/useToday";

export default function HomeView() {
  const { t } = useLanguage();
  const today = useToday();
  const { news, products, gallery, settings } = useContent();
  const { upcoming, past } = sortNews(news, today);
  const latest = [...upcoming, ...past].slice(0, 3);
  const stats = [
    ...statistics,
    ...(settings.studentsCount ? [{ value: settings.studentsCount, label: "Students today", labelMl: "ഇന്നത്തെ വിദ്യാർത്ഥികൾ" }] : []),
    ...(settings.staffCount ? [{ value: settings.staffCount, label: "Teachers & staff", labelMl: "അധ്യാപകരും ജീവനക്കാരും" }] : []),
  ];
  const verifiedTestimonials = testimonials.filter((x) => x.verified);

  const actions: { href: string; icon: IconName; title: string; text: string; cls: string }[] = [
    {
      href: "/food-donation/",
      icon: "bowl",
      title: t("Sponsor a meal", "ഒരു നേരത്തെ ഭക്ഷണം"),
      text: t("Book breakfast or lunch for our students on your special day.", "നിങ്ങളുടെ പ്രത്യേക ദിവസം വിദ്യാർത്ഥികൾക്ക് പ്രാതലോ ഊണോ നൽകൂ."),
      cls: "bg-sun text-ink",
    },
    {
      href: "/shop/",
      icon: "bag",
      title: t("Buy student-made products", "വിദ്യാർത്ഥികളുടെ ഉൽപ്പന്നങ്ങൾ"),
      text: t("Bags, mats, cleaning products and crafts from our vocational unit.", "തൊഴിൽ യൂണിറ്റിലെ സഞ്ചികൾ, ചവിട്ടികൾ, ശുചീകരണ ഉൽപ്പന്നങ്ങൾ."),
      cls: "bg-leaf text-white",
    },
    {
      href: "/support/",
      icon: "heart",
      title: t("Donate", "സംഭാവന ചെയ്യൂ"),
      text: t("Bank transfer or UPI. Eligible for 80G tax exemption.", "ബാങ്ക് ട്രാൻസ്ഫർ അല്ലെങ്കിൽ UPI. 80G നികുതി ഇളവ്."),
      cls: "bg-brand text-white",
    },
    {
      href: "/news-events/",
      icon: "calendar",
      title: t("News & events", "വാർത്തകളും പരിപാടികളും"),
      text: t("Celebrations, visits and achievements at school.", "സ്‌കൂളിലെ ആഘോഷങ്ങൾ, സന്ദർശനങ്ങൾ, നേട്ടങ്ങൾ."),
      cls: "bg-sky text-white",
    },
  ];

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Photo
          src="school-family"
          alt={t("Students, teachers and staff of Shanti Special School in front of the school", "ശാന്തി സ്‌പെഷ്യൽ സ്‌കൂളിലെ വിദ്യാർത്ഥികളും അധ്യാപകരും ജീവനക്കാരും")}
          priority
          sizes="100vw"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_40%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/20 lg:bg-gradient-to-r lg:from-ink lg:via-ink/75 lg:to-transparent" aria-hidden="true" />
        <div className="container-x flex min-h-[min(78svh,46rem)] flex-col justify-end pb-32 pt-24 lg:min-h-[min(84svh,50rem)] lg:justify-center lg:pb-40">
          <p className="eyebrow animate-fade-up text-sun">
            {t("Free special school · Vettom, Tirur · Since 2002", "സൗജന്യ സ്‌പെഷ്യൽ സ്‌കൂൾ · വെട്ടം, തിരൂർ · 2002 മുതൽ")}
          </p>
          <h1 className="mt-4 max-w-2xl animate-fade-up text-[2.6rem] font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            {t("Every ability deserves a chance to shine.", "ഓരോ കഴിവിനും തിളങ്ങാൻ ഒരവസരം.")}
          </h1>
          <p className="mt-6 max-w-xl animate-fade-up text-lg text-white/85 sm:text-xl">
            {t(
              `${schoolInfo.currentName} — lovingly known as ${schoolInfo.popularName} — gives differently-abled children education, therapy and skills for life. Completely free, for every family.`,
              `${schoolInfo.currentNameMl} — എല്ലാവർക്കും പരിചിതമായ ${schoolInfo.popularNameMl} — ഭിന്നശേഷി കുട്ടികൾക്ക് വിദ്യാഭ്യാസവും തെറാപ്പിയും ജീവിത നൈപുണ്യവും നൽകുന്നു. എല്ലാ കുടുംബങ്ങൾക്കും പൂർണ്ണമായും സൗജന്യം.`
            )}
          </p>
          <div className="mt-8 flex animate-fade-up flex-col gap-3 sm:flex-row">
            <Link href="/food-donation/" className="btn bg-sun px-7 text-lg text-ink hover:bg-[#ffb52e]">
              <Icon name="bowl" /> {t("Sponsor a Meal", "ഭക്ഷണം സ്‌പോൺസർ ചെയ്യൂ")}
            </Link>
            <Link href="/our-story/" className="btn border-2 border-white/60 px-7 text-lg text-white hover:bg-white hover:text-ink">
              {t("Read our story", "ഞങ്ങളുടെ കഥ")} <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ QUICK ACTIONS ============ */}
      <section className="relative z-10 -mt-20 lg:-mt-24" aria-label={t("Ways to help", "സഹായിക്കാനുള്ള വഴികൾ")}>
        <div className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {actions.map((a) => (
            <Link key={a.href} href={a.href} className="card group flex flex-col p-6 transition-all hover:-translate-y-1 hover:shadow-lift">
              <span className={`grid size-12 place-items-center rounded-2xl ${a.cls}`}>
                <Icon name={a.icon} className="size-6" />
              </span>
              <span className="mt-4 font-heading text-xl font-semibold">{a.title}</span>
              <span className="mt-1 flex-1 text-muted">{a.text}</span>
              <span className="mt-4 inline-flex items-center gap-1 font-bold text-brand">
                {t("Go", "തുറക്കുക")} <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ============ STORY ============ */}
      <section className="py-20 lg:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal relative">
            <Photo src="school-campus" alt={t("The school campus in Vettom", "വെട്ടത്തെ സ്‌കൂൾ കാമ്പസ്")} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-lift sm:aspect-[4/3] lg:aspect-[4/5]" />
            <div className="absolute -bottom-6 right-4 rounded-2xl bg-white p-5 shadow-lift sm:right-8">
              <p className="font-heading text-4xl font-semibold text-brand">2002</p>
              <p className="text-sm text-muted">{t("Began with 7 children in one room", "ഒരു മുറിയിൽ 7 കുട്ടികളുമായി തുടക്കം")}</p>
            </div>
          </div>
          <div className="reveal">
            <SectionHeading
              align="left"
              eyebrow={t("Our beginning", "ഞങ്ങളുടെ തുടക്കം")}
              title={t("A journey that began with seven children", "ഏഴ് കുട്ടികളിൽ നിന്ന് തുടങ്ങിയ യാത്ര")}
            />
            <div className="space-y-4 text-lg text-muted">
              <p>
                {t(
                  `On ${schoolInfo.foundedDate}, in a single room of the ${schoolInfo.organization} building, ${schoolInfo.historicalName} opened its doors to seven children whose families had nowhere else to turn.`,
                  `${schoolInfo.foundedDateMl}-ന്, ${schoolInfo.organizationMl} കെട്ടിടത്തിലെ ഒരു മുറിയിൽ, മറ്റൊരു ആശ്രയവുമില്ലാതിരുന്ന ഏഴ് കുട്ടികൾക്കായി ${schoolInfo.historicalNameMl} വാതിൽ തുറന്നു.`
                )}
              </p>
              <p>
                {t(
                  "Today, named in memory of P. Balakrishnan Master, it is a full campus with classrooms, therapy, a vocational unit and school buses — still run by the community, still free for every child.",
                  "ഇന്ന്, പി. ബാലകൃഷ്ണൻ മാസ്റ്ററുടെ സ്മരണയിൽ, ക്ലാസ് മുറികളും തെറാപ്പിയും തൊഴിൽ യൂണിറ്റും സ്‌കൂൾ ബസുകളുമുള്ള കാമ്പസാണ് — ഇന്നും സമൂഹം നടത്തുന്നത്, ഇന്നും എല്ലാ കുട്ടികൾക്കും സൗജന്യം."
                )}
              </p>
            </div>
            <Link href="/our-story/" className="btn mt-8 bg-ink text-white hover:bg-brand-dark">
              {t("Read the full story", "മുഴുവൻ കഥ വായിക്കൂ")} <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="bg-brand text-white" aria-label={t("At a glance", "ഒറ്റനോട്ടത്തിൽ")}>
        <div className="container-x grid grid-cols-2 gap-y-8 py-12 text-center md:grid-cols-4 lg:flex lg:justify-around">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-heading text-4xl font-semibold sm:text-5xl">{s.value}</p>
              <p className="mt-1 text-white/80">{t(s.label, s.labelMl)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ PROGRAMS ============ */}
      <section className="bg-white py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading
            eyebrow={t("What we do", "ഞങ്ങൾ ചെയ്യുന്നത്")}
            title={t("Learning, therapy and skills for life", "പഠനം, തെറാപ്പി, ജീവിത നൈപുണ്യം")}
            intro={t("Every student has an individual plan. Here is what a week at our school looks like.", "ഓരോ വിദ്യാർത്ഥിക്കും വ്യക്തിഗത പദ്ധതി. ഞങ്ങളുടെ സ്‌കൂളിലെ ഒരു ആഴ്ച ഇങ്ങനെയാണ്.")}
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {programs.map((p, i) => (
              <div key={p.name} className={`reveal rounded-2xl border border-line bg-cream p-6 ${i >= 4 ? "hidden sm:block" : ""}`}>
                <span className={`grid size-12 place-items-center rounded-xl text-2xl ${["bg-sun-50", "bg-leaf-50", "bg-sky-50", "bg-brand-50"][i % 4]}`} aria-hidden="true">
                  {p.icon}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{t(p.name, p.nameMl)}</h3>
                <p className="mt-1 text-muted">{t(p.description, p.descriptionMl)}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/programs/" className="btn border-2 border-ink text-ink hover:bg-ink hover:text-white">
              {t("All programs", "എല്ലാ പരിപാടികളും")} <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ NEWS ============ */}
      {latest.length > 0 && (
        <section className="py-20 lg:py-28">
          <div className="container-x">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <SectionHeading align="left" tone="sky" eyebrow={t("News & events", "വാർത്തകളും പരിപാടികളും")} title={t("What’s happening at school", "സ്‌കൂളിലെ വിശേഷങ്ങൾ")} />
              <Link href="/news-events/" className="mb-10 inline-flex items-center gap-1 font-bold text-brand hover:underline lg:mb-14">
                {t("See all", "എല്ലാം കാണുക")} <Icon name="arrow" className="size-4" />
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {latest.map((n) => (
                <NewsCard key={n.id} item={n} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ MEAL SPONSORSHIP BAND ============ */}
      <section className="bg-sun-50 py-20 lg:py-24">
        <div className="container-x grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="reveal">
            <p className="eyebrow text-sun-dark">{t("Sponsor a meal", "ഭക്ഷണം സ്‌പോൺസർ ചെയ്യൂ")}</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              {t("Celebrate your special day with our students", "നിങ്ങളുടെ പ്രത്യേക ദിനം ഞങ്ങളുടെ കുട്ടികളോടൊപ്പം")}
            </h2>
            <p className="mt-4 text-lg text-muted">
              {t(
                "Birthdays, anniversaries, or in memory of a loved one — choose a free breakfast or lunch slot on our calendar and the school will call you to arrange everything.",
                "ജന്മദിനം, വിവാഹ വാർഷികം, പ്രിയപ്പെട്ടവരുടെ ഓർമ്മ — കലണ്ടറിൽ ഒഴിവുള്ള പ്രാതൽ/ഊണ് സ്ലോട്ട് തിരഞ്ഞെടുക്കൂ; ബാക്കി സ്‌കൂൾ വിളിച്ച് ക്രമീകരിക്കും."
              )}
            </p>
            <ol className="mt-6 grid gap-3 sm:grid-cols-3">
              {[t("Pick a date", "തീയതി"), t("Choose the menu", "മെനു"), t("We call to confirm", "സ്ഥിരീകരണം")].map((s, i) => (
                <li key={s} className="flex items-center gap-3 rounded-xl bg-white p-3 font-semibold shadow-soft">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-sun font-bold text-ink">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
            <Link href="/food-donation/" className="btn mt-8 bg-ink px-7 text-lg text-white hover:bg-brand-dark">
              <Icon name="calendar" /> {t("See free slots", "ഒഴിവുള്ള സ്ലോട്ടുകൾ കാണുക")}
            </Link>
          </div>
          <Photo src="activity-hall" alt={t("The school dining and activity hall", "സ്‌കൂളിലെ ഭക്ഷണ-പ്രവർത്തന ഹാൾ")} sizes="(min-width: 1024px) 45vw, 100vw" className="reveal aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift" />
        </div>
      </section>

      {/* ============ SHOP ============ */}
      {products.length > 0 && (
        <section className="bg-white py-20 lg:py-28">
          <div className="container-x">
            <SectionHeading
              tone="leaf"
              eyebrow={t("Made with pride", "അഭിമാനത്തോടെ നിർമ്മിച്ചത്")}
              title={t("Products made by our students", "ഞങ്ങളുടെ വിദ്യാർത്ഥികൾ നിർമ്മിച്ച ഉൽപ്പന്നങ്ങൾ")}
              intro={t("Every purchase supports the vocational unit and the students who work in it.", "ഓരോ വാങ്ങലും തൊഴിൽ യൂണിറ്റിനെയും അതിലെ വിദ്യാർത്ഥികളെയും സഹായിക്കുന്നു.")}
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.slice(0, 4).map((p) => (
                <ProductCard key={p.id} p={p} />
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link href="/shop/" className="btn bg-leaf text-white hover:bg-leaf-dark">
                <Icon name="bag" /> {t("Visit the shop", "ഷോപ്പ് സന്ദർശിക്കൂ")}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* ============ GALLERY STRIP ============ */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading eyebrow={t("Life at school", "സ്‌കൂൾ ജീവിതം")} title={t("Moments from our days", "ഞങ്ങളുടെ ദിവസങ്ങളിലെ നിമിഷങ്ങൾ")} />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {gallery.slice(0, 8).map((g, i) => (
              <Link key={g.id} href="/gallery/" className={`group overflow-hidden rounded-2xl ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
                <Photo src={g.image} alt={t(g.caption, g.captionMl)} sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} className="aspect-square h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/gallery/" className="btn border-2 border-ink text-ink hover:bg-ink hover:text-white">
              {t("Open the gallery", "ഗാലറി തുറക്കൂ")} <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS (only verified ones) ============ */}
      {verifiedTestimonials.length > 0 && (
        <section className="bg-white py-20">
          <div className="container-x">
            <SectionHeading eyebrow={t("Voices", "അനുഭവങ്ങൾ")} title={t("From our community", "ഞങ്ങളുടെ സമൂഹത്തിൽ നിന്ന്")} />
            <div className="grid gap-6 md:grid-cols-2">
              {verifiedTestimonials.map((q) => (
                <figure key={q.author} className="card p-8">
                  <blockquote className="font-heading text-xl italic">“{t(q.quote, q.quoteMl)}”</blockquote>
                  <figcaption className="mt-4 font-semibold">
                    {q.author} · <span className="text-muted">{t(q.role, q.roleMl)}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ FINAL CTA ============ */}
      <section className="relative isolate overflow-hidden bg-ink py-20 text-white lg:py-28">
        <Photo src="morning-assembly" alt="" sizes="100vw" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25" />
        <div className="container-x text-center">
          <h2 className="mx-auto max-w-3xl text-3xl font-semibold sm:text-5xl">{t("Be part of the journey", "ഈ യാത്രയുടെ ഭാഗമാകൂ")}</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-white/85">
            {t(
              "The school takes no fees and receives no money from families. Every meal, every therapy session and every bus trip is possible because people like you care.",
              "സ്‌കൂൾ ഫീസ് വാങ്ങുന്നില്ല. ഓരോ ഭക്ഷണവും ഓരോ തെറാപ്പി സെഷനും ഓരോ ബസ് യാത്രയും സാധ്യമാകുന്നത് നിങ്ങളെപ്പോലുള്ളവരുടെ കരുതൽ കൊണ്ടാണ്."
            )}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/support/" className="btn bg-brand-bright px-8 text-lg text-white hover:bg-brand">
              <Icon name="heart" /> {t("Donate now", "ഇപ്പോൾ സംഭാവന ചെയ്യൂ")}
            </Link>
            <Link href="/contact/" className="btn border-2 border-white/60 px-8 text-lg text-white hover:bg-white hover:text-ink">
              {t("Visit the school", "സ്‌കൂൾ സന്ദർശിക്കൂ")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
