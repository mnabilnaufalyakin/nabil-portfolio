import type { Metadata, Viewport } from "next";

export const viewport: Viewport = {
  width: "device-width",
  themeColor: "#0a0a0a",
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

export const metadata: Metadata = {
  title: "Muhammad Nabil Naufal Yakin | AI-Augmented Web Developer",
  description:
    "Minimalist bilingual portfolio built with Next.js, TypeScript, and Tailwind CSS.",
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