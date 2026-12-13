"use client";

import { ArrowRight, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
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
        <EmeraldFrame>
          <div className="max-w-3xl space-y-6">
            <Badge
              variant="secondary"
              className="gap-1.5 border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-700 dark:text-emerald-300"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t.badge}
            </Badge>

            <div className="space-y-2.5">
              <h1
                id="hero-heading"
                className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl"
              >
                {t.name}
              </h1>
              <p className="font-mono text-base font-medium text-primary sm:text-lg">
                {t.role}
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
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
            </div>
          </div>
        </EmeraldFrame>
      </BlurFade>
    </section>
  );
}