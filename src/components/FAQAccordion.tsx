"use client";

import { useLanguage } from "@/context/LanguageContext";
import { faqItems } from "@/data/siteData";

/** Uses native <details> — works without JavaScript and with screen readers */
export default function FAQAccordion() {
  const { t } = useLanguage();
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {faqItems.map((item, i) => (
        <details key={i} className="card group p-0 open:shadow-lift">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
            {t(item.question, item.questionMl)}
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand transition-transform group-open:rotate-45" aria-hidden="true">
              +
            </span>
          </summary>
          <p className="px-6 pb-6 text-muted">{t(item.answer, item.answerMl)}</p>
        </details>
      ))}
    </div>
  );
}
