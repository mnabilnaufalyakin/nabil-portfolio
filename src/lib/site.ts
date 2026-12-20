export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://nabil-portfolio-sigma-ebon.vercel.app"
).replace(/\/+$/, "");

export const AUTHOR = "Muhammad Nabil Naufal Yakin";
export const ROLE = "AI-Augmented Web Developer";

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/muhammad-nabil-naufal-yakin",
  github: "https://github.com/mnabilnaufalyakin",
} as const;
