"use client";

import * as React from "react";
import { useMounted } from "@/components/use-mounted";
import { ThemeProvider as NextThemesProvider } from "next-themes";

export type Locale = "id" | "en";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}

const LanguageContext = React.createContext<LanguageContextValue | null>(null);

function storedLocale(): Locale {
  try {
    return localStorage.getItem("portfolio-language") === "en" ? "en" : "id";
  } catch {
    return "id";
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const mounted = useMounted();
  const [choice, setChoice] = React.useState<Locale>();
  const locale = choice ?? (mounted ? storedLocale() : "id");

  function setLocale(next: Locale) {
    setChoice(next);
    try {
      localStorage.setItem("portfolio-language", next);
    } catch {
      // Keep the session choice when browser storage is blocked.
    }
  }

  React.useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = React.useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      forcedTheme="dark"
      enableSystem={false}
    >
      <LanguageProvider>{children}</LanguageProvider>
    </NextThemesProvider>
  );
}