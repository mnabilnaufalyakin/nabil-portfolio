"use client";

import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CV_URL } from "@/lib/site";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/providers";
import { dictionary } from "@/data/dictionary";
import { BlurFade, EmeraldFrame } from "@/components/motion-primitives";

export function Hero() {
  const { locale } = useLanguage();
  const t = dictionary[locale].hero;

  return (
    <section
      aria-labelledby="hero-heading"
      className="mx-auto max-w-5xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24"
    >
      <BlurFade inView={false} delay={0.05}>
        <EmeraldFrame className="px-5 sm:px-8">
          <div className="max-w-3xl">
            <Badge
              variant="secondary"
              className="mb-4 h-auto max-w-full whitespace-normal text-balance gap-1.5 border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.badge}</span>
            </Badge>

            <div>
              <h1
                id="hero-heading"
                className="mb-2 text-[2rem] sm:text-5xl md:text-6xl font-semibold leading-[1.1] tracking-tight text-balance text-foreground"
              >
                {t.name}
              </h1>
              <p className="mb-4 text-base sm:text-lg text-zinc-300 tracking-normal">
                {t.role}
              </p>
            </div>

            <p className="mb-7 text-[15px] sm:text-base leading-relaxed text-zinc-400 max-w-[34ch] sm:max-w-[52ch] text-pretty">
              {t.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="gap-2">
                <a href="#projects">
                  {t.primaryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2">
                <a href="#contact">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {t.secondaryCta}
                </a>
              </Button>
              {CV_URL && (
                <Button asChild variant="outline" size="lg" className="min-h-11">
                  <a href={CV_URL} download>
                    {locale === "id" ? "Unduh CV" : "Download CV"}
                  </a>
                </Button>
              )}
            </div>
          </div>
        </EmeraldFrame>
      </BlurFade>
    </section>
  );
}