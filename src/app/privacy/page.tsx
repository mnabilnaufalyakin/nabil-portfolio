import type { Metadata } from "next";
import { PrivacyContent } from "./privacy-content";

const title = "Kebijakan Privasi";
const description =
  "Cara portofolio ini menangani pesan kontak, membatasi spam, dan menggunakan layanan pihak ketiga.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title,
    description,
    url: "/privacy",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
