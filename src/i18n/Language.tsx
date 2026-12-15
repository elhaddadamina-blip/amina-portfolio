"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import french from "./fr.json";
import { seo } from "./seo";

type Language = keyof typeof seo;
const storageKey = "portfolio-language";

// English source messages double as dictionary keys. Proper names stay unchanged.
const translations = new Map(Object.entries(french));
const translate = {
  fr: (message: string) => translations.get(message) ?? message,
  en: (message: string) => message,
};

const LanguageContext = createContext<{
  language: Language;
  setLanguage: (language: Language) => void;
  t: (message: string) => string;
} | null>(null);

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("Missing LanguageProvider");
  return context;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, select] = useState<Language>("fr");

  useEffect(() => {
    try {
      if (localStorage.getItem(storageKey) === "en") select("en");
    } catch { /* Storage may be disabled. */ }
  }, []);

  function setLanguage(next: Language) {
    select(next);
    try {
      localStorage.setItem(storageKey, next);
    } catch { /* Keep the in-memory preference. */ }
  }

  useEffect(() => {
    const meta = seo[language];
    document.documentElement.lang = language;
    // Next can replace the server-rendered title after the preference is restored.
    const syncTitle = () => {
      if (document.title !== meta.title) document.title = meta.title;
    };
    syncTitle();
    const observer = new MutationObserver(syncTitle);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    const values = {
      description: meta.description,
      keywords: meta.keywords,
      "og:title": meta.title,
      "og:description": meta.summary,
      "og:site_name": meta.site,
      "og:locale": meta.locale,
      "og:image:alt": meta.title,
      "twitter:title": meta.title,
      "twitter:description": meta.summary,
      "twitter:image:alt": meta.title,
    };
    for (const [key, value] of Object.entries(values)) {
      document.querySelectorAll<HTMLMetaElement>(
        `meta[name="${key}"],meta[property="${key}"]`
      ).forEach(tag => { tag.content = value; });
    }
    return () => observer.disconnect();
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translate[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function SkipLink() {
  const { t } = useLanguage();
  return (
    <a href="#main-content" className="skip-link fixed left-4 z-[9999] rounded-lg bg-[#6b162c] px-4 py-2 text-sm font-semibold text-white">
      {t("Skip to main content")}
    </a>
  );
}
