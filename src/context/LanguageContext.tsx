"use client";

import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from "react";

type Language = "en" | "ml";

interface LanguageContextType {
  lang: Language;
  toggleLang: () => void;
  t: (en: string, ml: string) => string;
  largeText: boolean;
  toggleLargeText: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  toggleLang: () => {},
  t: (en: string) => en,
  largeText: false,
  toggleLargeText: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("en");
  const [largeText, setLargeText] = useState(false);

  // Restore the visitor's choices from their last visit
  useEffect(() => {
    try {
      /* eslint-disable react-hooks/set-state-in-effect -- reading browser storage after hydration */
      if (localStorage.getItem("lang") === "ml") setLang("ml");
      if (localStorage.getItem("largeText") === "1") setLargeText(true);
      /* eslint-enable react-hooks/set-state-in-effect */
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "ml" ? "ml" : "en";
    document.documentElement.classList.toggle("large-text", largeText);
  }, [lang, largeText]);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next = prev === "en" ? "ml" : "en";
      try {
        localStorage.setItem("lang", next);
      } catch {}
      return next;
    });
  }, []);

  const toggleLargeText = useCallback(() => {
    setLargeText((prev) => {
      try {
        localStorage.setItem("largeText", prev ? "0" : "1");
      } catch {}
      return !prev;
    });
  }, []);

  // Falls back to English when a Malayalam translation is missing
  const t = useCallback((en: string, ml: string) => (lang === "ml" && ml ? ml : en), [lang]);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t, largeText, toggleLargeText }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
