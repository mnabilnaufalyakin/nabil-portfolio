"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Globe, Menu } from "lucide-react";
import {
  Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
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
  const destination = useRef<string | null>(null);
  const menuLabel = locale === "id" ? "Menu navigasi" : "Navigation menu";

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
          aria-label={locale === "id" ? "Nabil - Beranda" : "Nabil - Home"}
          className="group inline-flex size-11 shrink-0 select-none items-center justify-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
        >
          <Image
            src="/brand/nabil-inverse.svg"
            alt="Nabil"
            width={27}
            height={36}
            unoptimized
            className="motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:-rotate-6 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:-rotate-6"
          />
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
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                aria-label={menuLabel}
                className="inline-flex size-11 items-center justify-center rounded-lg border border-border md:hidden"
              >
                <Menu size={20} aria-hidden="true" />
              </button>
            </DialogTrigger>
            <DialogContent
              aria-describedby={undefined}
              closeLabel={locale === "id" ? "Tutup menu" : "Close menu"}
              className="max-h-[80dvh] overflow-y-auto overscroll-contain"
              onCloseAutoFocus={(event) => {
                const hash = destination.current;
                destination.current = null;
                if (!hash) return;
                const section = document.querySelector<HTMLElement>(hash);
                if (section?.getClientRects().length) {
                  event.preventDefault();
                  section.focus({ preventScroll: true });
                }
              }}
            >
              <DialogTitle className="pr-10">{menuLabel}</DialogTitle>
              <nav aria-label={menuLabel} className="grid gap-1">
                {NAV_ITEMS.map(({ href, key }) => (
                  <DialogClose key={href} asChild>
                    <Link
                      href={`/${href}`}
                      onNavigate={() => { destination.current = href; }}
                      className="flex min-h-11 select-none items-center rounded-md px-3 hover:bg-muted"
                    >
                      {t[key]}
                    </Link>
                  </DialogClose>
                ))}
              </nav>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}