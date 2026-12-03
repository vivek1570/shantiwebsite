"use client";

import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";

/** Thin banner at the very top. The admin sets its text in the Google Sheet → Settings → announcement. */
export default function NoticeBar() {
  const { settings } = useContent();
  const { t } = useLanguage();
  if (!settings.announcement) return null;
  return (
    <div className="bg-brand-dark px-4 py-2.5 text-center text-sm font-semibold text-white" role="status">
      <span aria-hidden="true">📢 </span>
      {t(settings.announcement, settings.announcementMl)}
    </div>
  );
}
