"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { useLanguage } from "@/components/providers";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { dictionary } from "@/data/dictionary";

const email = "mnabilnaufalyakin@gmail.com";

export function PrivacyContent() {
  const { locale } = useLanguage();
  const t = dictionary[locale].privacy;

  return (
    <div lang={locale} className="min-h-dvh overflow-x-clip">
      <Navbar mainId="privacy-main" />
      <main id="privacy-main" tabIndex={-1} className="mx-auto max-w-3xl scroll-mt-20 px-4 py-8 sm:px-6 sm:py-12">
        <Button asChild variant="ghost" className="-ml-2 min-h-11 gap-2">
          <Link href="/">
            <ArrowLeft aria-hidden="true" />
            {t.back}
          </Link>
        </Button>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          {t.title}
        </h1>
        <time dateTime="2026-12-19" className="mt-3 block font-mono text-xs text-emerald-300">
          {t.updated}
        </time>
        <Separator className="my-8 border-border/70" />
        <div className="space-y-8">
          {t.sections.map(({ heading, body }) => (
            <section key={heading}>
              <h2 className="mb-2 text-lg font-semibold">{heading}</h2>
              <p className="leading-relaxed text-zinc-300">{body}</p>
            </section>
          ))}
        </div>
        <a
          className="inline-flex min-h-11 max-w-full items-center text-sm font-medium text-emerald-300 underline underline-offset-4 [overflow-wrap:anywhere] hover:text-emerald-200"
          href={`mailto:${email}`}
        >
          {email}
        </a>
      </main>
      <Footer />
    </div>
  );
}
