"use client";

import React, { createContext, useContext, useState } from "react";
import { MotionConfig } from "motion/react";
import en from "@/messages/en.json";
import te from "@/messages/te.json";

export type Locale = "en" | "te";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  isTelugu: boolean;
  copy: typeof en;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "en",
  setLocale: () => {},
  toggleLocale: () => {},
  isTelugu: false,
  copy: en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");

  const toggleLocale = () => setLocale((prev) => (prev === "en" ? "te" : "en"));

  return (
    <MotionConfig reducedMotion="user">
      <LanguageContext.Provider
        value={{
          locale,
          setLocale,
          toggleLocale,
          isTelugu: locale === "te",
          copy: locale === "te" ? te : en,
        }}
      >
        {children}
      </LanguageContext.Provider>
    </MotionConfig>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
