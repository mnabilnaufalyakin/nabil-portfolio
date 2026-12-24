export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://nabil-portfolio-sigma-ebon.vercel.app"
).replace(/\/+$/, "");

export const AUTHOR = "Muhammad Nabil Naufal Yakin";
export const JOB_TITLE = "Web Developer";
export const ROLE = `${JOB_TITLE} · Siswa SMK TKJ`;
export const PROFILE = `${ROLE} di SMK Negeri Rengel Tuban, dengan pengalaman konfigurasi hotspot dasar menggunakan MikroTik (Winbox dan Mikhmon).`;
export const CV_URL: string = "";

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/muhammad-nabil-naufal-yakin",
  github: "https://github.com/mnabilnaufalyakin",
} as const;
