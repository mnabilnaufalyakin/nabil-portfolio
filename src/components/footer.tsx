"use client";

import Link from "next/link";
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
      <div className="flex flex-col items-start justify-between gap-2 text-xs text-muted-foreground md:flex-row md:items-center sm:text-sm">
        <p>
          © {year} {t.rights}
        </p>
        <Link
          href="/privacy"
          className="inline-flex min-h-11 shrink-0 items-center text-foreground underline-offset-4 hover:underline"
        >
          {dictionary[locale].privacy.title}
        </Link>
        <p className="font-mono text-xs">{t.builtWith}</p>
      </div>
    </footer>
  );
}