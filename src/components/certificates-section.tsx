"use client";

import { useEffect, useState, type PointerEvent } from "react";
import Image from "next/image";
import { Award, Calendar, Eye, Maximize2, X } from "lucide-react";
import { certificatesData, type CertificateItem } from "@/data/certificates";
import { useLanguage } from "@/components/providers";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const copy = {
  id: {
    sectionTitle: "Sertifikat & Pelatihan",
    sectionSubtitle:
      "Catatan pembelajaran teknis dan pengembangan diri. Klik kartu untuk melihat pratinjau penuh.",
    issuedByLabel: "Penerbit",
    yearLabel: "Tahun",
    viewLabel: "Lihat Sertifikat",
    closeLabel: "Tutup",
    openFullLabel: "Buka Ukuran Penuh",
    credentialLabel: "ID / Nomor Kredensial",
    closeFullLabel: "Tutup tampilan ukuran penuh",
  },
  en: {
    sectionTitle: "Certificates & Training",
    sectionSubtitle:
      "Technical learning milestones and courses. Click any card to inspect the full certificate.",
    issuedByLabel: "Issuer",
    yearLabel: "Year",
    viewLabel: "View Certificate",
    closeLabel: "Close",
    openFullLabel: "Open Full Size",
    credentialLabel: "Credential ID / No.",
    closeFullLabel: "Close full size view",
  },
};

export function CertificatesSection() {
  const { locale } = useLanguage();
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [fullSizeCert, setFullSizeCert] = useState<CertificateItem | null>(null);
  const [spotlight, setSpotlight] = useState<{
    id: string | null;
    x: number;
    y: number;
  }>({ id: null, x: 0, y: 0 });
  const t = copy[locale];

  useEffect(() => {
    if (!fullSizeCert) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFullSizeCert(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [fullSizeCert]);

  const handlePointerMove = (e: PointerEvent<HTMLElement>, id: string) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      id,
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleOpenFullSize = (cert: CertificateItem) => {
    setSelectedCert(null);
    setFullSizeCert(cert);
  };

  return (
    <section id="certificates" className="py-16 scroll-mt-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {t.sectionTitle}
          </h2>
          <p className="text-muted-foreground max-w-2xl">{t.sectionSubtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificatesData.map((cert) => {
            const isHovered = spotlight.id === cert.id;

            return (
              <article
                key={cert.id}
                onClick={() => setSelectedCert(cert)}
                onPointerMove={(e) => handlePointerMove(e, cert.id)}
                onPointerLeave={() => setSpotlight({ id: null, x: 0, y: 0 })}
                className="relative group touch-manipulation cursor-pointer active:opacity-80 rounded-xl border border-border bg-card overflow-hidden transition-all duration-300 hover:border-foreground/25 hover:shadow-md flex flex-col justify-between"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-10"
                  style={{
                    background: isHovered
                      ? `radial-gradient(320px circle at ${spotlight.x}px ${spotlight.y}px, rgba(255, 255, 255, 0.08), transparent 70%)`
                      : undefined,
                  }}
                />

                <div className="relative z-20">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted border-b border-border">
                    <Image
                      src={cert.image}
                      alt={cert.title[locale]}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>

                  <div className="p-5 space-y-3">
                    <h3 className="font-semibold text-base sm:text-lg leading-snug">
                      {cert.title[locale]}
                    </h3>

                    <div className="space-y-1.5 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4 shrink-0" />
                        <span className="truncate">{cert.issuer[locale]}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 shrink-0" />
                        <span>{cert.year}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative z-20 px-5 pb-5 pt-1">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full max-md:min-h-11 gap-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCert(cert);
                    }}
                  >
                    <Eye className="h-4 w-4" />
                    {t.viewLabel}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <Dialog
        open={Boolean(selectedCert)}
        onOpenChange={(open) => {
          if (!open) setSelectedCert(null);
        }}
      >
        {selectedCert && (
          <DialogContent className="max-w-xl sm:max-w-2xl md:max-w-4xl w-[calc(100%-2rem-2*var(--safe-x))] max-h-[min(90dvh,100dvh-2*var(--safe-y))] overflow-y-auto overscroll-contain">
            <DialogHeader>
              <DialogTitle className="text-lg sm:text-xl leading-snug">
                {selectedCert.title[locale]}
              </DialogTitle>
              <DialogDescription>
                {t.issuedByLabel}: {selectedCert.issuer[locale]} ·{" "}
                {t.yearLabel}: {selectedCert.year}
              </DialogDescription>
            </DialogHeader>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center pt-1">
              <div className="relative md:col-span-7 h-[52vh] sm:h-[60vh] w-full overflow-hidden rounded-lg border border-border bg-muted/60 p-2">
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.title[locale]}
                  fill
                  sizes="(max-width: 768px) 92vw, 520px"
                  className="object-contain"
                />
              </div>

              <div className="md:col-span-5 flex flex-col justify-between space-y-4 text-sm">
                <div className="space-y-3">
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedCert.description[locale]}
                  </p>

                  {selectedCert.credentialId && (
                    <div className="rounded-md border border-border bg-muted/40 px-3 py-2 text-xs">
                      <span className="text-muted-foreground block">
                        {t.credentialLabel}
                      </span>
                      <span className="font-mono font-medium text-foreground">
                        {selectedCert.credentialId}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="max-md:min-h-11 gap-1.5"
                    onClick={() => handleOpenFullSize(selectedCert)}
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    {t.openFullLabel}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    className="max-md:min-h-11"
                    size="sm"
                    onClick={() => setSelectedCert(null)}
                  >
                    {t.closeLabel}
                  </Button>
                </div>
              </div>
            </div>

            <DialogFooter className="sr-only">
              <Button
                type="button"
                variant="secondary"
                onClick={() => setSelectedCert(null)}
              >
                {t.closeLabel}
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>

      {fullSizeCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={fullSizeCert.title[locale]}
          onClick={() => setFullSizeCert(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 overflow-hidden overscroll-contain px-[max(1rem,var(--safe-x))] py-[max(1rem,var(--safe-y))] sm:px-[max(2rem,var(--safe-x))] sm:py-[max(2rem,var(--safe-y))] backdrop-blur-sm"
        >
          <button
            type="button"
            aria-label={t.closeFullLabel}
            onClick={(e) => {
              e.stopPropagation();
              setFullSizeCert(null);
            }}
            className="fixed after:absolute after:-inset-[3px] select-none top-[calc(1rem+env(safe-area-inset-top))] right-[calc(1rem+env(safe-area-inset-right))] z-[110] inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-zinc-900 text-white shadow-lg transition hover:bg-zinc-800 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative h-[85dvh] max-h-full w-full max-w-6xl"
          >
            <Image
              src={fullSizeCert.image}
              alt={fullSizeCert.title[locale]}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>
        </div>
      )}
    </section>
  );
}