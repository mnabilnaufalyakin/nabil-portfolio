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

export const portfolioStudy = {
  id: [
    ["Dari formulir ke API", "React Hook Form memakai skema Zod yang sama dengan server. POST /api/contact memeriksa Content-Type application/json, membatasi isi hingga 10 KB, lalu mengurai dan memvalidasi JSON."],
    ["Menangani spam", "Server membatasi tiap IP hingga 5 permintaan per 10 menit. Penghitung berada di memori tiap instance serverless, jadi batasnya tidak berlaku global. Kolom jebakan (honeypot) memakai inert agar dilewati keyboard. Jika terisi, pesan tidak diteruskan."],
    ["Pengiriman dan keamanan", "Sebelum mengirim teks biasa melalui Resend, server membersihkan karakter baris baru dari nama untuk subjek email. Header X-Frame-Options: DENY mencegah penyematan halaman dan nosniff membatasi penafsiran tipe konten."],
    ["Akses dan tampilan", "useMounted menunda efek acak hingga hidrasi selesai. Skip link menuju konten utama, fokus keyboard tetap di dialog aktif, dan prefers-reduced-motion menonaktifkan efek gerak."],
    ["SEO", "Setiap halaman memiliki URL kanonis. Open Graph menyediakan pratinjau tautan dan JSON-LD Person menghubungkan profil dengan GitHub dan LinkedIn."],
  ],
  en: [
    ["From form to API", "React Hook Form shares a Zod schema with the server. POST /api/contact checks for Content-Type application/json, limits the body to 10 KB, then parses and validates JSON."],
    ["Handling spam", "Each IP can make 5 requests per 10 minutes. Counters live in memory on each serverless instance, so the limit is not global. An inert honeypot stays out of keyboard navigation. Messages with a filled honeypot are not forwarded."],
    ["Delivery and security", "The server strips line breaks from the name used in the subject before sending plain text through Resend. X-Frame-Options: DENY prevents embedding and nosniff limits content type guessing."],
    ["Access and rendering", "useMounted delays random effects until hydration completes. A skip link leads to the main content, focus stays in the active dialog, and prefers-reduced-motion disables motion effects."],
    ["SEO", "Each page has a canonical URL. Open Graph provides link previews and Person JSON-LD connects the profile to GitHub and LinkedIn."],
  ],
} as const;

// Draft only: Konfigurasi Hotspot & Manajemen Voucher — MikroTik Winbox & Mikhmon
// TODO sebelum publikasi: lengkapi dengan bukti praktik yang sebenarnya.
// scope: ""
// topologyDiagram: ""
// actualIssue: ""
// solutionAndVerification: ""
// redactedImagePath: ""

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
