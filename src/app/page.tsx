"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AUTHOR, JOB_TITLE, PROFILE, SITE_URL, SOCIAL_LINKS } from "@/lib/site";
import { useLanguage } from "@/components/providers";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { BentoAbout } from "@/components/bento-about";
import { ProjectsSection } from "@/components/projects-section";
import { CertificatesSection } from "@/components/certificates-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";
import { BackgroundBeams } from "@/components/ui/background-beams";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: AUTHOR,
  jobTitle: JOB_TITLE,
  description: PROFILE,
  url: SITE_URL,
  sameAs: [SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github],
};

const desktopQuery = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

function subscribeDesktop(onChange: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function DesktopBeams() {
  const desktop = useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(desktopQuery).matches,
    () => false,
  );

  if (!desktop) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <BackgroundBeams className="opacity-40" />
    </div>
  );
}

export default function HomePage() {
  const { locale } = useLanguage();
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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
    <div className="relative min-h-dvh w-full max-w-full overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <DesktopBeams />
      <div className="relative z-10">
        <Navbar />

        <main
          id="main-content"
          tabIndex={-1}
          className={`scroll-mt-20 transition-opacity duration-200 ease-out ${
            fading ? "motion-safe:opacity-60" : "opacity-100"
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
    </div>
  );
}
