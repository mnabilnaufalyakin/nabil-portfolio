"use client";

import Image from "next/image";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers";
import { dictionary } from "@/data/dictionary";
import { projectsData } from "@/data/projects";
import { BlurFade } from "@/components/motion-primitives";

export function ProjectsSection() {
  const { locale } = useLanguage();
  const t = dictionary[locale].projects;

  return (
    <section
      id="projects"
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

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
  {projectsData.map((project, index) => (
    <BlurFade key={project.id} delay={index * 0.08} className="h-full">
      <Card className="flex h-full flex-col overflow-hidden border-border/80 bg-card/90 transition-colors hover:border-emerald-500/40">
        <div className="relative aspect-16/10 w-full overflow-hidden border-b border-border/70 bg-muted">
          {project.thumbnail ? (
            <Image
              src={project.thumbnail}
              alt={project.title[locale]}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 hover:scale-[1.02]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-muted/40 px-4 text-center">
              <span className="rounded-full border border-border/80 bg-background/80 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                {locale === "id" ? "Pratinjau Segera" : "Preview Coming Soon"}
              </span>
              <span className="line-clamp-1 text-xs font-medium text-foreground/70">
                {project.title[locale]}
              </span>
            </div>
          )}
        </div>

              <CardHeader className="space-y-2 pb-3">
                <CardTitle className="text-lg font-semibold leading-snug">
                  {project.title[locale]}
                </CardTitle>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {project.description[locale]}
                </p>
              </CardHeader>

              <CardContent className="mt-auto pt-0">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="border border-border/70 bg-secondary/70 font-mono text-[11px] font-normal text-foreground"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="flex items-center gap-2 border-t border-border/60 pt-4">
                <Button asChild size="sm" className="flex-1 max-md:min-h-11 gap-1.5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.liveDemoLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm" className="max-md:min-h-11 gap-1.5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.githubLabel}
                  </a>
                </Button>
              </CardFooter>
            </Card>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}