import type { Locale } from "@/components/providers";
import { SITE_URL } from "@/lib/site";

type LocalizedText = Record<Locale, string>;

interface ProjectItem {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
  thumbnail: string;
  alt: LocalizedText;
  stack: string[];
  liveUrl: string;
  githubUrl: string;
}

export const featuredProject: ProjectItem = {
  id: "nabil-portfolio",
  title: { id: "Portofolio Nabil", en: "Nabil Portfolio" },
  category: { id: "Situs pribadi", en: "Personal website" },
  description: {
    id: "Saya membangun situs ini dengan Next.js App Router. Pengunjung bisa berganti bahasa tanpa memuat ulang halaman. Formulir kontak memvalidasi pesan dengan Zod dan mengirimnya melalui Resend. Pembatasan permintaan dan honeypot membantu menyaring spam.",
    en: "I built this site with the Next.js App Router. Visitors can switch languages without reloading the page. The contact form validates messages with Zod and sends them through Resend. Rate limiting and a honeypot help filter spam.",
  },
  thumbnail: "/images/projects/nabil-portfolio.png",
  alt: {
    id: "Beranda portofolio Muhammad Nabil Naufal Yakin dengan pemilih bahasa ID/EN dan tombol Lihat Proyek serta Hubungi Saya.",
    en: "Muhammad Nabil Naufal Yakin’s portfolio homepage with the ID/EN switcher and buttons to view projects and get in touch.",
  },
  stack: ["Next.js", "TypeScript", "Tailwind CSS v4", "Zod"],
  liveUrl: SITE_URL,
  githubUrl: "https://github.com/mnabilnaufalyakin/nabil-portfolio",
};
