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
    copyEmail: string;
    emailCopied: string;
    copyFailed: string;
    directLinksTitle: string;
  };
  privacy: {
    title: string;
    back: string;
    updated: string;
    sections: { heading: string; body: string }[];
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
      projects: "Proyek",
      certificates: "Sertifikat",
      contact: "Kontak",
      themeToLight: "Mode Terang",
      themeToDark: "Mode Gelap",
    },
    hero: {
      badge: "Tersedia untuk proyek web",
      name: "Muhammad Nabil Naufal Yakin",
      role: "AI-Augmented Web Developer",
      tagline:
        "Saya membangun aplikasi web yang cepat, rapi, dan mudah dikembangkan. Berpikir analitis, dibantu AI workflow, untuk hasil yang berkualitas.",
      primaryCta: "Lihat Proyek",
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
      sectionTitle: "Proyek Unggulan",
      sectionSubtitle:
        "Portofolio dwibahasa Indonesia dan Inggris dengan navigasi ramah sentuh, halaman privasi, dan data terstruktur Person dalam format JSON-LD.",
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
        "Tertarik berdiskusi soal proyek web, kolaborasi teknis, atau peluang kerja? Kirimkan pesan melalui form berikut.",
      nameLabel: "Nama",
      namePlaceholder: "Nama lengkap Anda",
      emailLabel: "Email",
      emailPlaceholder: "nama@email.com",
      messageLabel: "Pesan",
      messagePlaceholder: "Ceritakan kebutuhan proyek atau topik diskusi Anda...",
      submitLabel: "Kirim Pesan",
      successMessage:
        "Pesan tervalidasi. Hubungkan handler pengiriman email/API atau gunakan tautan kontak langsung di samping.",
      copyEmail: "Salin email",
      emailCopied: "Email tersalin",
      copyFailed: "Gagal menyalin. Pilih dan salin alamat email di atas secara manual.",
      directLinksTitle: "Tautan Langsung",
    },
    privacy: {
      title: "Kebijakan Privasi",
      back: "Kembali ke beranda",
      updated: "Terakhir diperbarui 19 Desember 2026",
      sections: [
        {
          heading: "Data dari formulir kontak",
          body: "Formulir meminta nama, alamat email, dan isi pesan Anda. Kolom tersembunyi (honeypot) membantu mendeteksi spam. Jika kolom ini terisi, sistem tidak mengirim pesan. Isi kolom tersebut tidak diteruskan lewat email.",
        },
        {
          heading: "Penggunaan pesan dan pencegahan spam",
          body: "Saya menggunakan data yang Anda kirim untuk membaca dan membalas pertanyaan. Aplikasi meneruskan pesan melalui Resend tanpa menyimpannya di database aplikasi sendiri.",
        },
        {
          heading: "Pembatasan permintaan",
          body: "Setiap instans server memproses alamat IP dari header x-forwarded-for dan waktu permintaan di memori untuk membatasi akses ke formulir hingga 5 permintaan per IP dalam 10 menit. Alamat IP dapat tetap berada di memori setelah periode itu sampai mekanisme pembatasan membersihkannya atau instans berhenti. Aplikasi tidak menyertakan alamat IP dalam isi email yang dikirim melalui Resend.",
        },
        {
          heading: "Hosting dan pengiriman email",
          body: "Vercel menghosting situs dan API serta menerima metadata permintaan HTTP sesuai kebijakannya. Resend mengirim nama, alamat email, dan isi pesan Anda ke kotak masuk penerima. Masa simpan log dan email mengikuti pengaturan dan kebijakan Vercel, Resend, dan penyedia kotak masuk masing-masing.",
        },
        {
          heading: "Penyimpanan browser dan analitik",
          body: "Pilihan bahasa ID/EN hanya tersimpan sementara di memori React selama halaman aktif dan kembali ke bahasa Indonesia saat dimuat ulang. Situs menggunakan tema gelap tetap melalui next-themes, yang mendukung penyimpanan preferensi di localStorage browser. Kode aplikasi tidak menyertakan Google Analytics, Meta Pixel, atau skrip pelacakan iklan.",
        },
        {
          heading: "Tautan eksternal",
          body: "Saat Anda membuka GitHub, LinkedIn, atau situs lain melalui tautan di sini, kebijakan privasi situs tujuan berlaku.",
        },
        {
          heading: "Hak dan kontak",
          body: "Anda dapat meminta perbaikan atau penghapusan pesan dan data yang telah Anda kirim. Silakan hubungi saya melalui email berikut.",
        },
      ],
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
      badge: "Open to web projects",
      name: "Muhammad Nabil Naufal Yakin",
      role: "AI-Augmented Web Developer",
      tagline:
        "I build fast, well-structured web apps that scale. Analytical thinking plus an AI-assisted workflow for high-quality results.",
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
      sectionTitle: "Featured Project",
      sectionSubtitle:
        "A portfolio in Indonesian and English with touch-friendly navigation, a privacy page, and Person structured data in JSON-LD.",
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
      copyEmail: "Copy email",
      emailCopied: "Email copied",
      copyFailed: "Could not copy. Select and copy the email address above manually.",
      directLinksTitle: "Direct Links",
    },
    privacy: {
      title: "Privacy Policy",
      back: "Back to home",
      updated: "Last updated December 19, 2026",
      sections: [
        {
          heading: "Contact form data",
          body: "The form asks for your name, email address, and message. A hidden field (honeypot) helps detect spam. If it is filled in, the system skips delivery. Its contents are excluded from email.",
        },
        {
          heading: "How I use your message",
          body: "I use your details to read and respond to your inquiry. The application forwards your message through Resend without saving it in an application database.",
        },
        {
          heading: "Request limits",
          body: "Each server instance processes the IP address from the x-forwarded-for header and request times in memory to limit contact submissions to 5 requests per IP in 10 minutes. The IP address may remain in memory beyond that window until the limiter clears it or the instance stops. The application excludes your IP address from the email body sent through Resend.",
        },
        {
          heading: "Hosting and email delivery",
          body: "Vercel hosts the site and API and receives HTTP request metadata under its policies. Resend delivers your name, email address, and message to the recipient’s inbox. Log and email retention depend on the settings and policies of Vercel, Resend, and the mailbox provider.",
        },
        {
          heading: "Browser storage and analytics",
          body: "Your ID/EN language choice is held temporarily in React state while the page is active. Reloading resets the language to Indonesian. The site uses a fixed dark theme through next-themes, which supports storing preferences in browser localStorage. The application code includes no Google Analytics, Meta Pixel, or advertising trackers.",
        },
        {
          heading: "External links",
          body: "When you follow links to GitHub, LinkedIn, or other websites, their respective privacy policies apply.",
        },
        {
          heading: "Your rights and contact",
          body: "You can request correction or deletion of messages and personal details you have submitted. Please email me at the address below.",
        },
      ],
    },
    footer: {
      rights: "Muhammad Nabil Naufal Yakin. All rights reserved.",
      builtWith: "Built with Next.js, TypeScript & Tailwind CSS.",
    },
  },
};