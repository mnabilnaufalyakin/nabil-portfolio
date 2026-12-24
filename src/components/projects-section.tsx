"use client";

import Image from "next/image";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import {
  Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers";
import { dictionary } from "@/data/dictionary";
import { featuredProject as project, portfolioStudy } from "@/data/projects";
import { BlurFade } from "@/components/motion-primitives";

export function ProjectsSection() {
  const { locale } = useLanguage();
  const t = dictionary[locale].projects;
  const study = locale === "id" ? "Studi kasus" : "Case study";

  return (
    <section
      id="projects" tabIndex={-1}
      aria-labelledby="projects-heading"
      className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <BlurFade>
        <div className="mb-8 space-y-2">
          <h2
            id="projects-heading"
            className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            {t.sectionTitle}
          </h2>
          <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
            {t.sectionSubtitle}
          </p>
        </div>
      </BlurFade>

      <BlurFade>
        <Card
          id={project.id}
          className="grid items-center gap-5 bg-card/90 p-4 sm:gap-8 sm:p-6 lg:grid-cols-[1.2fr_1fr]"
        >
          <div className="relative aspect-video overflow-hidden rounded-lg ring-1 ring-border">
            <Image
              src={project.thumbnail}
              alt={project.alt[locale]}
              fill
              sizes="(min-width: 1024px) 490px, (min-width: 640px) calc(100vw - 96px), calc(100vw - 64px)"
              className="object-contain"
            />
          </div>

          <div className="min-w-0 space-y-4">
            <div className="space-y-2">
              <p className="font-mono text-xs text-emerald-300">
                {project.category[locale]}
              </p>
              <h3 className="text-xl font-semibold tracking-tight">
                {project.title[locale]}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {project.description[locale]}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <Badge key={tech} variant="secondary" className="font-mono text-[11px] font-normal">
                  {tech}
                </Badge>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild className="min-h-11 min-w-11 flex-1 touch-manipulation active:opacity-80">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  {t.liveDemoLabel}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="min-h-11 min-w-11 flex-1 touch-manipulation active:opacity-80"
              >
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <FolderGit2 aria-hidden="true" />
                  {t.githubLabel}
                </a>
              </Button>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" className="min-h-11 w-full">
                  {study}
                </Button>
              </DialogTrigger>
              <DialogContent
                closeLabel={locale === "id" ? "Tutup studi kasus" : "Close case study"}
                className="max-h-[80dvh] sm:max-w-xl"
              >
                <DialogTitle className="pr-10">{study}</DialogTitle>
                <DialogDescription>{project.title[locale]}</DialogDescription>
                <div
                  tabIndex={0}
                  role="region"
                  aria-label={study}
                  className="max-h-[50dvh] space-y-4 overflow-y-auto overscroll-contain px-1 leading-relaxed"
                >
                  {portfolioStudy[locale].map(([title, text]) => (
                    <div key={title}>
                      <h3 className="font-semibold text-emerald-300">{title}</h3>
                      <p className="text-muted-foreground">{text}</p>
                    </div>
                  ))}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </Card>
      </BlurFade>
    </section>
  );
}
