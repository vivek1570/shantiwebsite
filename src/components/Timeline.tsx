"use client";

import { useLanguage } from "@/context/LanguageContext";
import { timeline } from "@/data/siteData";

const dots = ["bg-sun", "bg-leaf", "bg-sky", "bg-brand-bright"];

export default function Timeline() {
  const { t } = useLanguage();
  return (
    <ol className="relative mx-auto max-w-3xl">
      <span className="absolute left-[1.1rem] top-2 bottom-2 w-0.5 bg-line sm:left-1/2 sm:-translate-x-1/2" aria-hidden="true" />
      {timeline.map((item, i) => (
        <li key={i} className={`reveal relative mb-10 pl-12 last:mb-0 sm:w-1/2 sm:pl-0 ${i % 2 ? "sm:ml-auto sm:pl-10" : "sm:pr-10 sm:text-right"}`}>
          <span
            className={`absolute left-2 top-1.5 size-5 rounded-full border-4 border-cream ${dots[i % 4]} sm:top-1.5 ${i % 2 ? "sm:-left-2.5" : "sm:left-auto sm:-right-2.5"}`}
            aria-hidden="true"
          />
          <p className="eyebrow text-brand">{item.year}</p>
          <h3 className="mt-1 text-xl font-semibold">{t(item.title, item.titleMl)}</h3>
          <p className="mt-2 text-muted">{t(item.description, item.descriptionMl)}</p>
        </li>
      ))}
    </ol>
  );
}
