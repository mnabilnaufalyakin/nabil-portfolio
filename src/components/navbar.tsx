"use client";

import * as React from "react";
import { Moon, Sun, Globe } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useLanguage, type Locale } from "@/components/providers";
import { dictionary } from "@/data/dictionary";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "#about", key: "about" as const },
  { href: "#projects", key: "projects" as const },
  { href: "#certificates", key: "certificates" as const },
  { href: "#contact", key: "contact" as const },
];

export function Navbar() {
  const { locale, setLocale } = useLanguage();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const t = dictionary[locale].nav;
  const isDark = mounted && resolvedTheme === "dark";

  const handleLocaleChange = (next: Locale) => {
    setLocale(next);
  };

  const handleToggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#"
          className="font-mono text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
        >
          nabil<span className="text-primary">.</span>dev
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {t[item.key]}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div
            role="group"
            aria-label="Language Switcher"
            className="inline-flex shrink-0 items-center rounded-lg border border-border bg-muted/50 p-0.5"
          >
            <Globe
              aria-hidden="true"
              className="ml-2 mr-1 h-3.5 w-3.5 shrink-0 text-muted-foreground"
            />
            {(["id", "en"] as const).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => handleLocaleChange(lang)}
                className={cn(
                  "shrink-0 whitespace-nowrap rounded-md px-2 py-1 font-mono text-xs font-medium uppercase transition-colors duration-150 ease-out",
                  locale === lang
                    ? "bg-primary text-primary-foreground shadow-2xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {lang}
              </button>
            ))}
          </div>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={handleToggleTheme}
            aria-label={isDark ? t.themeToLight : t.themeToDark}
            title={isDark ? t.themeToLight : t.themeToDark}
            className="h-8 w-8 shrink-0 rounded-lg transition-colors duration-150 ease-out"
          >
            {mounted ? (
              isDark ? (
                <Sun className="h-4 w-4 text-emerald-400" />
              ) : (
                <Moon className="h-4 w-4 text-emerald-700" />
              )
            ) : (
              <Sun className="h-4 w-4 opacity-50" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}