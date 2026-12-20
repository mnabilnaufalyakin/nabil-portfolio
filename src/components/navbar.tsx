"use client";

import Link from "next/link";
import { Globe } from "lucide-react";
import { useLanguage, type Locale } from "@/components/providers";
import { dictionary } from "@/data/dictionary";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "#about", key: "about" as const },
  { href: "#projects", key: "projects" as const },
  { href: "#certificates", key: "certificates" as const },
  { href: "#contact", key: "contact" as const },
];

export function Navbar({ mainId = "main-content" }: { mainId?: string }) {
  const { locale, setLocale } = useLanguage();
  const t = dictionary[locale].nav;

  const handleLocaleChange = (next: Locale) => {
    setLocale(next);
  };

  return (
    <header className="sticky top-0 pt-[env(safe-area-inset-top)] z-40 w-full border-b border-border/70 bg-background/80 backdrop-blur-md">
      <a
        href={`#${mainId}`}
        className="sr-only focus:not-sr-only focus:absolute focus:top-[env(safe-area-inset-top)] focus:left-2 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-md focus:bg-primary focus:px-4 focus:text-sm focus:text-primary-foreground focus:outline-2"
      >
        {locale === "id" ? "Lewati ke konten utama" : "Skip to main content"}
      </a>
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/#"
          className="py-3 select-none font-mono text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
        >
          nabil<span className="text-primary">.</span>dev
        </Link>

        <nav
          aria-label={locale === "id" ? "Navigasi utama" : "Primary navigation"}
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={`/${item.href}`}
              className="inline-flex min-h-11 min-w-11 items-center justify-center select-none text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {t[item.key]}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label={locale === "id" ? "Pilih bahasa" : "Language switcher"}
            className="inline-flex select-none shrink-0 items-center rounded-lg border border-border bg-muted/50 p-0.5"
          >
            <Globe
              aria-hidden="true"
              className="ml-2 mr-1 h-3.5 w-3.5 shrink-0 text-muted-foreground"
            />
            {(["id", "en"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                aria-pressed={locale === lang}
                onClick={() => handleLocaleChange(lang)}
                className={cn(
                  lang === "id" ? "after:right-0" : "after:left-0",
                  "relative after:absolute after:top-1/2 after:-translate-y-1/2 after:size-11 select-none shrink-0 whitespace-nowrap rounded-md px-2 py-1 font-mono text-xs font-medium uppercase transition-colors duration-150 ease-out",
                  locale === lang
                    ? "bg-primary text-primary-foreground shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {lang}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}