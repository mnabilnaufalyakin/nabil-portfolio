import type { Locale } from "@/components/providers";

export interface ProjectItem {
  id: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  thumbnail: string;
  stack: string[];
  liveUrl: string;
  githubUrl: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: "ops-pulse-dashboard",
    title: {
      id: "OpsPulse — Dashboard Monitoring Operasional",
      en: "OpsPulse — Operational Monitoring Dashboard",
    },
    description: {
      id: "Antarmuka analitik responsif untuk memantau status layanan, metrik performa, dan log insiden secara terstruktur dengan filter cepat.",
      en: "Responsive analytics interface for tracking service health, performance metrics, and incident logs with fast filtering.",
    },
    thumbnail: "",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
    liveUrl: "https://example.com/opspulse",
    githubUrl: "https://github.com/example/opspulse-dashboard",
  },
  {
    id: "catalog-studio-commerce",
    title: {
      id: "CatalogStudio — Katalog Produk & Etalase Web",
      en: "CatalogStudio — Product Catalog & Web Storefront",
    },
    description: {
      id: "Web katalog dan etalase produk berorientasi kecepatan muat dengan pencarian instan, kategori terstruktur, dan detail spesifikasi.",
      en: "Speed-focused web catalog and storefront featuring instant search, structured categories, and clear product specifications.",
    },
    thumbnail: "",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    liveUrl: "https://example.com/catalogstudio",
    githubUrl: "https://github.com/example/catalog-studio",
  },
  {
    id: "spec-brief-generator",
    title: {
      id: "SpecBrief — Ruang Kerja Ringkasan Kebutuhan Projek",
      en: "SpecBrief — Project Requirement Scoping Workspace",
    },
    description: {
      id: "Aplikasi web untuk menyusun brief fitur, estimasi ruang lingkup, dan checklist teknis awal secara sistematis sebelum eksekusi.",
      en: "Web workspace for structuring feature briefs, scope outlines, and initial technical checklists prior to implementation.",
    },
    thumbnail: "",
    stack: ["TypeScript", "React Hook Form", "Zod", "Tailwind CSS"],
    liveUrl: "https://example.com/specbrief",
    githubUrl: "https://github.com/example/spec-brief",
  },
];