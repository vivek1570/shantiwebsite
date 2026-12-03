"use client";

import { useCallback, useEffect, useState } from "react";
import Photo from "@/components/Photo";
import { Empty, Icon, PageHero } from "@/components/ui";
import { useContent } from "@/context/ContentContext";
import { useLanguage } from "@/context/LanguageContext";
import { galleryCategories } from "@/data/siteData";

export default function GalleryView() {
  const { t } = useLanguage();
  const { gallery } = useContent();
  const [cat, setCat] = useState("all");
  const [open, setOpen] = useState<number | null>(null);

  const items = gallery.filter((g) => cat === "all" || g.category === cat);
  // Show only categories that actually have photos (plus any new category typed in the Sheet)
  const cats = [
    ...galleryCategories.filter((c) => c.id === "all" || gallery.some((g) => g.category === c.id)),
    ...[...new Set(gallery.map((g) => g.category))]
      .filter((id) => !galleryCategories.some((c) => c.id === id))
      .map((id) => ({ id, label: id[0].toUpperCase() + id.slice(1), labelMl: "" })),
  ];

  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, step]);

  const current = open !== null ? items[open] : null;

  return (
    <>
      <PageHero
        image="activities-collage"
        eyebrow={t("Life at school", "സ്‌കൂൾ ജീവിതം")}
        title={t("Gallery", "ഗാലറി")}
        intro={t("Everyday moments, celebrations and achievements.", "ദൈനംദിന നിമിഷങ്ങൾ, ആഘോഷങ്ങൾ, നേട്ടങ്ങൾ.")}
      />

      <section className="py-14 lg:py-20">
        <div className="container-x">
          <div className="mb-8 flex gap-2 overflow-x-auto no-scrollbar" role="group" aria-label={t("Filter photos", "ഫോട്ടോകൾ ഫിൽട്ടർ ചെയ്യുക")}>
            {cats.map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                aria-pressed={cat === c.id}
                className={`btn min-h-11 shrink-0 px-5 py-2 ${cat === c.id ? "bg-ink text-white" : "border border-line bg-white text-ink hover:bg-sand"}`}
              >
                {t(c.label, c.labelMl)}
              </button>
            ))}
          </div>

          {items.length ? (
            <div className="columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
              {items.map((g, i) => (
                <button key={g.id || i} onClick={() => setOpen(i)} className="group relative mb-3 block w-full overflow-hidden rounded-2xl break-inside-avoid sm:mb-4" aria-label={`${t("Open photo", "ഫോട്ടോ തുറക്കുക")}: ${t(g.caption, g.captionMl)}`}>
                  <Photo src={g.image} alt={t(g.caption, g.captionMl)} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" className="w-full transition-transform duration-500 group-hover:scale-105" />
                  {g.caption && (
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 pt-8 text-left text-sm font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      {t(g.caption, g.captionMl)}
                    </span>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <Empty icon="🖼️" text={t("No photos in this category yet.", "ഈ വിഭാഗത്തിൽ ഇതുവരെ ഫോട്ടോകളില്ല.")} />
          )}
        </div>
      </section>

      {current && (
        <div className="fixed inset-0 z-50 flex flex-col bg-ink/95" role="dialog" aria-modal="true" aria-label={t(current.caption, current.captionMl)} onClick={() => setOpen(null)}>
          <div className="flex items-center justify-between p-4 text-white">
            <span className="text-sm text-white/70">
              {(open ?? 0) + 1} / {items.length}
            </span>
            <button onClick={() => setOpen(null)} className="inline-flex size-12 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label={t("Close", "അടയ്ക്കുക")}>
              <Icon name="close" className="size-6" />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-2 sm:px-16" onClick={(e) => e.stopPropagation()}>
            <Photo src={current.image} alt={t(current.caption, current.captionMl)} sizes="100vw" className="max-h-[78svh] w-auto max-w-full rounded-lg object-contain" />
            {items.length > 1 && (
              <>
                <button onClick={() => step(-1)} className="absolute left-2 inline-flex size-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30 sm:left-4" aria-label={t("Previous", "മുമ്പത്തേത്")}>
                  <Icon name="chevronL" className="size-6" />
                </button>
                <button onClick={() => step(1)} className="absolute right-2 inline-flex size-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30 sm:right-4" aria-label={t("Next", "അടുത്തത്")}>
                  <Icon name="chevronR" className="size-6" />
                </button>
              </>
            )}
          </div>
          <p className="p-5 text-center text-lg text-white">{t(current.caption, current.captionMl)}</p>
        </div>
      )}
    </>
  );
}
