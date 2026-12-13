export interface LocalizedText {
  id: string;
  en: string;
}

export interface CertificateItem {
  id: string;
  title: LocalizedText;
  issuer: LocalizedText;
  year: string;
  image: string;
  credentialId?: string;
  description: LocalizedText;
}

export const certificatesData: CertificateItem[] = [
  {
    id: "cert-1",
    title: {
      id: "English Proficiency Test (EPT) — Sertifikat Prestasi",
      en: "English Proficiency Test (EPT) — Certificate of Achievement",
    },
    issuer: {
      id: "LKP Yogyaversity",
      en: "LKP Yogyaversity",
    },
    year: "2025",
    image: "/images/certificates/ept-yogyaversity-2025.png",
    credentialId: "ID Test #EylE4",
    description: {
      id: "Meraih skor total 617 (Listening 32, Structure & Written Expression 39, Reading 48; terbit 26 November 2025). Dokumen asli tersedia untuk pemeriksaan.",
      en: "Achieved a total score of 617 (Listening 32, Structure & Written Expression 39, Reading 48; issued November 26, 2025). Original document available upon review.",
    },
  },
  {
    id: "cert-2",
    title: {
      id: "LATIKA — Pelatihan TIK bagi Murid Tahun 2025 (Gelombang 5)",
      en: "LATIKA — ICT Training for Students 2025 (Batch 5)",
    },
    issuer: {
      id: "UPT. TIKP Dinas Pendidikan Provinsi Jawa Timur",
      en: "UPT. TIKP East Java Provincial Education Office",
    },
    year: "2025",
    image: "/images/certificates/latika-upt-tikp-2025.png",
    credentialId: "400.3.4/1804/101.7.1/2025",
    description: {
      id: "Peserta pelatihan TIK bagi murid perwakilan SMK Negeri Rengel Tuban pada 13–14 Oktober 2025 (terbit 14 Oktober 2025).",
      en: "ICT training participant representing SMK Negeri Rengel Tuban on October 13–14, 2025 (issued October 14, 2025).",
    },
  },
];