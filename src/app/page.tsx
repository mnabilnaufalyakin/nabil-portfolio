"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/providers";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { BentoAbout } from "@/components/bento-about";
import { ProjectsSection } from "@/components/projects-section";
import { CertificatesSection } from "@/components/certificates-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function HomePage() {
  const { locale } = useLanguage();
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setFading(true));
    const timer = setTimeout(() => {
      cancelAnimationFrame(frame);
      setFading(false);
    }, 180);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, [locale]);

  return (
    <div className="min-h-dvh w-full max-w-full overflow-x-clip">
      <Navbar />

      <main
        className={`transition-opacity duration-200 ease-out ${
          fading ? "opacity-60" : "opacity-100"
        }`}
      >
        <Hero />
        <BentoAbout />
        <ProjectsSection />
        <CertificatesSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}