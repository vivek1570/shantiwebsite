"use client";

import { useState } from "react";
import { NewsCard } from "@/components/Cards";
import { Empty, PageHero, SectionHeading } from "@/components/ui";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";
import { sortNews } from "@/lib/sortNews";
import { useToday } from "@/lib/useToday";
import type { NewsType } from "@/lib/cms";

export default function NewsView() {
  const { t } = useLanguage();
  const today = useToday();
  const { news } = useContent();
  const [filter, setFilter] = useState<"all" | NewsType>("all");
  const { upcoming, past } = sortNews(news, today);
  const shown = past.filter((n) => filter === "all" || n.type === filter);

  const filters: { id: "all" | NewsType; en: string; ml: string }[] = [
    { id: "all", en: "All", ml: "എല്ലാം" },
    { id: "event", en: "Events", ml: "പരിപാടികൾ" },
    { id: "news", en: "News", ml: "വാർത്തകൾ" },
    { id: "achievement", en: "Achievements", ml: "നേട്ടങ്ങൾ" },
  ];

  return (
    <>
      <PageHero
        image="morning-assembly"
        eyebrow={t("Stay in touch", "വിശേഷങ്ങൾ അറിയാം")}
        title={t("News & Events", "വാർത്തകളും പരിപാടികളും")}
        intro={t("Celebrations, visits, achievements and upcoming programs at our school.", "ഞങ്ങളുടെ സ്‌കൂളിലെ ആഘോഷങ്ങൾ, സന്ദർശനങ്ങൾ, നേട്ടങ്ങൾ, വരാനിരിക്കുന്ന പരിപാടികൾ.")}
      />

      {upcoming.length > 0 && (
        <section className="bg-sky-50 py-16 lg:py-20">
          <div className="container-x">
            <SectionHeading tone="sky" align="left" eyebrow={t("Coming up", "വരാനിരിക്കുന്നത്")} title={t("Upcoming events", "വരാനിരിക്കുന്ന പരിപാടികൾ")} />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {upcoming.map((n, i) => (
                <NewsCard key={n.id} item={n} priority={i === 0} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 lg:py-20">
        <div className="container-x">
          <div className="mb-8 flex gap-2 overflow-x-auto no-scrollbar" role="group" aria-label={t("Filter", "ഫിൽട്ടർ")}>
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
                className={`btn min-h-11 shrink-0 px-5 py-2 ${filter === f.id ? "bg-ink text-white" : "border border-line bg-white text-ink hover:bg-sand"}`}
              >
                {t(f.en, f.ml)}
              </button>
            ))}
          </div>
          {shown.length ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {shown.map((n) => (
                <NewsCard key={n.id} item={n} />
              ))}
            </div>
          ) : (
            <Empty text={t("Nothing here yet — check back soon!", "ഇവിടെ ഇതുവരെ ഒന്നുമില്ല — ഉടൻ വരും!")} />
          )}
        </div>
      </section>
    </>
  );
}
