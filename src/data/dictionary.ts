import type { Locale } from "@/components/providers";

export interface DictionaryContent {
  nav: {
    about: string;
    projects: string;
    certificates: string;
    contact: string;
    themeToLight: string;
    themeToDark: string;
  };
  hero: {
    badge: string;
    name: string;
    role: string;
    tagline: string;
    primaryCta: string;
    secondaryCta: string;
  };
  about: {
    sectionTitle: string;
    sectionSubtitle: string;
    profileTitle: string;
    profileBody: string;
    workflowTitle: string;
    workflowBody: string;
    mbtiLabel: string;
    mbtiValue: string;
    mbtiSummary: string;
    stackTitle: string;
    stackItems: string[];
  };
  projects: {
    sectionTitle: string;
    sectionSubtitle: string;
    liveDemoLabel: string;
    githubLabel: string;
  };
  certificates: {
    sectionTitle: string;
    sectionSubtitle: string;
    previewLabel: string;
    issuedByLabel: string;
    yearLabel: string;
    closeLabel: string;
  };
  contact: {
    sectionTitle: string;
    sectionSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    successMessage: string;
    directLinksTitle: string;
  };
  footer: {
    rights: string;
    builtWith: string;
  };
}

export const dictionary: Record<Locale, DictionaryContent> = {
  id: {
    nav: {
      about: "Tentang",
      projects: "Projek",
      certificates: "Sertifikat",
      contact: "Kontak",
      themeToLight: "Mode Terang",
      themeToDark: "Mode Gelap",
    },
    hero: {
      badge: "AI-Augmented Web Developer",
      name: "Muhammad Nabil Naufal Yakin",
      role: "AI-Augmented Web Developer",
      tagline:
        "Membangun aplikasi web modern yang cepat, terstruktur, dan skalabel—menggabungkan pemikiran analitis dengan AI-assisted workflow untuk menghasilkan produk digital berkualitas tinggi.",
      primaryCta: "Lihat Projek",
      secondaryCta: "Hubungi Saya",
    },
    about: {
      sectionTitle: "Tentang Saya & Skill",
      sectionSubtitle:
        "Pendekatan engineering yang terukur, bersih, dan dipercepat secara strategis dengan AI.",
      profileTitle: "Fokus Pengembangan",
      profileBody:
        "Sebagai web developer, saya memadukan arsitektur kode yang rapi, perhatian pada detail, dan pemanfaatan AI secara terarah untuk mempercepat iterasi tanpa mengorbankan kualitas, keterbacaan, maupun performa aplikasi.",
      workflowTitle: "AI-Assisted Workflow",
      workflowBody:
        "AI digunakan untuk eksplorasi solusi, scaffolding cepat, dan peninjauan edge case—sementara keputusan arsitektur, validasi logika, dan standar kualitas tetap dikendalikan penuh.",
      mbtiLabel: "MBTI & Gaya Kerja",
      mbtiValue: "INTJ-T · Introvert",
      mbtiSummary:
        "Analitis, terstruktur, mandiri, dan fokus pada sistem jangka panjang serta akurasi implementasi.",
      stackTitle: "Tech Stack Utama",
      stackItems: [
        "Next.js (App Router)",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Framer Motion",
        "Git & Vercel",
      ],
    },
    projects: {
      sectionTitle: "Projek Web",
      sectionSubtitle:
        "Beberapa studi kasus dan aplikasi web yang dibangun dengan fokus pada struktur, kecepatan, dan pengalaman pengguna.",
      liveDemoLabel: "Live Demo",
      githubLabel: "GitHub",
    },
    certificates: {
      sectionTitle: "Sertifikat & Pelatihan",
      sectionSubtitle:
        "Catatan pembelajaran teknis dan pengembangan diri. Klik kartu untuk melihat pratinjau penuh.",
      previewLabel: "Lihat Sertifikat",
      issuedByLabel: "Penerbit",
      yearLabel: "Tahun",
      closeLabel: "Tutup",
    },
    contact: {
      sectionTitle: "Kontak",
      sectionSubtitle:
        "Tertarik berdiskusi soal projek web, kolaborasi teknis, atau peluang kerja? Kirimkan pesan melalui form berikut.",
      nameLabel: "Nama",
      namePlaceholder: "Nama lengkap Anda",
      emailLabel: "Email",
      emailPlaceholder: "nama@email.com",
      messageLabel: "Pesan",
      messagePlaceholder: "Ceritakan kebutuhan projek atau topik diskusi Anda...",
      submitLabel: "Kirim Pesan",
      successMessage:
        "Pesan tervalidasi. Hubungkan handler pengiriman email/API atau gunakan tautan kontak langsung di samping.",
      directLinksTitle: "Tautan Langsung",
    },
    footer: {
      rights: "Muhammad Nabil Naufal Yakin. Seluruh hak cipta dilindungi.",
      builtWith: "Dibangun dengan Next.js, TypeScript & Tailwind CSS.",
    },
  },
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      certificates: "Certificates",
      contact: "Contact",
      themeToLight: "Light Mode",
      themeToDark: "Dark Mode",
    },
    hero: {
      badge: "AI-Augmented Web Developer",
      name: "Muhammad Nabil Naufal Yakin",
      role: "AI-Augmented Web Developer",
      tagline:
        "Building fast, structured, and scalable modern web applications—combining analytical problem-solving with AI-assisted workflows to deliver high-quality digital products.",
      primaryCta: "View Projects",
      secondaryCta: "Contact Me",
    },
    about: {
      sectionTitle: "About & Skills",
      sectionSubtitle:
        "A structured, clean engineering mindset strategically accelerated with AI.",
      profileTitle: "Development Focus",
      profileBody:
        "As a web developer, I pair maintainable architecture and attention to detail with disciplined AI assistance to ship faster without compromising code quality, clarity, or performance.",
      workflowTitle: "AI-Assisted Workflow",
      workflowBody:
        "AI accelerates exploration, scaffolding, and edge-case checks—while architectural trade-offs, logic verification, and production standards remain firmly human-led.",
      mbtiLabel: "MBTI & Working Style",
      mbtiValue: "INTJ-T · Introvert",
      mbtiSummary:
        "Analytical, structured, self-directed, and focused on long-term systems and execution precision.",
      stackTitle: "Core Tech Stack",
      stackItems: [
        "Next.js (App Router)",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Framer Motion",
        "Git & Vercel",
      ],
    },
    projects: {
      sectionTitle: "Web Projects",
      sectionSubtitle:
        "Selected web builds and case studies focused on clean structure, speed, and usability.",
      liveDemoLabel: "Live Demo",
      githubLabel: "GitHub",
    },
    certificates: {
      sectionTitle: "Certificates & Training",
      sectionSubtitle:
        "Technical learning milestones and courses. Click any card to inspect the full certificate.",
      previewLabel: "View Certificate",
      issuedByLabel: "Issuer",
      yearLabel: "Year",
      closeLabel: "Close",
    },
    contact: {
      sectionTitle: "Contact",
      sectionSubtitle:
        "Interested in a web project, technical collaboration, or role opportunity? Send a message using the form below.",
      nameLabel: "Name",
      namePlaceholder: "Your full name",
      emailLabel: "Email",
      emailPlaceholder: "name@email.com",
      messageLabel: "Message",
      messagePlaceholder: "Share details about your project or inquiry...",
      submitLabel: "Send Message",
      successMessage:
        "Message validated. Connect an email/API submission handler or reach out via the direct links beside.",
      directLinksTitle: "Direct Links",
    },
    footer: {
      rights: "Muhammad Nabil Naufal Yakin. All rights reserved.",
      builtWith: "Built with Next.js, TypeScript & Tailwind CSS.",
    },
  },
};