"use client";

import { GraduationCap, Cpu, Layers, Compass } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/providers";
import { dictionary } from "@/data/dictionary";
import { BlurFade } from "@/components/motion-primitives";

export function BentoAbout() {
  const { locale } = useLanguage();
  const t = dictionary[locale].about;

  return (
    <section
      id="about" tabIndex={-1}
      aria-labelledby="about-heading"
      className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <BlurFade>
        <div className="mb-8 space-y-2">
          <h2
            id="about-heading"
            className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            {t.sectionTitle}
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            {t.sectionSubtitle}
          </p>
        </div>
      </BlurFade>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
        <BlurFade delay={0.05} className="md:col-span-3">
          <Card className="h-full border-border/80 bg-card/90 transition-colors hover:border-emerald-500/35">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">
                {t.profileTitle}
              </CardTitle>
              <Compass
                className="h-4 w-4 text-primary"
                aria-hidden="true"
              />
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {t.profileBody}
              </p>
            </CardContent>
          </Card>
        </BlurFade>

        <BlurFade delay={0.1} className="md:col-span-3">
          <Card className="h-full border-emerald-500/25 bg-card/90 transition-colors hover:border-emerald-500/45">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {t.educationLabel}
              </span>
              <GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" />
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="font-mono text-lg font-bold text-primary">
                {t.educationValue}
              </p>
              <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {t.educationSummary}
              </p>
            </CardContent>
          </Card>
        </BlurFade>

        <BlurFade delay={0.15} className="md:col-span-3">
          <Card className="h-full border-border/80 bg-card/90 transition-colors hover:border-emerald-500/35">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">
                {t.workflowTitle}
              </CardTitle>
              <Cpu className="h-4 w-4 text-primary" aria-hidden="true" />
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t.workflowBody}
              </p>
            </CardContent>
          </Card>
        </BlurFade>

        <BlurFade delay={0.2} className="md:col-span-3">
          <Card className="h-full border-border/80 bg-card/90 transition-colors hover:border-emerald-500/35">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-base font-semibold">
                {t.stackTitle}
              </CardTitle>
              <Layers className="h-4 w-4 text-primary" aria-hidden="true" />
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {t.stackItems.map((item) => (
                  <Badge
                    key={item}
                    variant="secondary"
                    className="border border-border/80 bg-secondary/80 font-mono text-xs font-normal text-foreground"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </BlurFade>
      </div>
    </section>
  );
}