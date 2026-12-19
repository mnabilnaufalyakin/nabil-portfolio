import type { Metadata, Viewport } from "next";

import { AUTHOR, ROLE, SITE_URL } from "@/lib/site";

export const viewport: Viewport = {
  width: "device-width",
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  initialScale: 1,
  maximumScale: 1, // opsional: aktifkan hanya jika ingin mengunci pinch-zoom sepenuhnya
};
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const title = `${AUTHOR} | ${ROLE}`;
const description =
  "Portofolio Muhammad Nabil Naufal Yakin, AI-Augmented Web Developer. Jelajahi proyek web, keahlian, dan sertifikat saya, atau hubungi saya untuk berkolaborasi.";

export const metadata: Metadata = {
  verification: {
    google: "0pCcVQnTbCCLBXGjAODjotsN8UMHfBc7u01G8dP2OQ4",
  },
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${AUTHOR}` },
  description,
  applicationName: "Nabil Portfolio",
  authors: [{ name: AUTHOR, url: SITE_URL }],
  keywords: [AUTHOR, ROLE, "portofolio web", "Next.js", "React", "TypeScript"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Nabil Portfolio",
    title,
    description,
    locale: "id_ID",
    alternateLocale: ["en_US"],
  },
  twitter: { card: "summary_large_image", title, description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased overflow-x-clip max-w-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}