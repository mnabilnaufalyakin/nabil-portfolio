"use client";

import { useMounted } from "./use-mounted";
import { useLanguage } from "@/components/providers";
import { dictionary } from "@/data/dictionary";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  const { locale } = useLanguage();
  const t = dictionary[locale].footer;
  const mounted = useMounted();
  const year = mounted ? new Date().getFullYear() : 2026;

  return (
    <footer className="mx-auto max-w-5xl px-4 pt-6 pb-12 sm:px-6">
      <Separator className="mb-6 bg-border/70" />
      <div className="flex flex-col items-start justify-between gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:text-sm">
        <p>
          © {year} {t.rights}
        </p>
        <p className="font-mono text-xs">{t.builtWith}</p>
      </div>
    </footer>
  );
}