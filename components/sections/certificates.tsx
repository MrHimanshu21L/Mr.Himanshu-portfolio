"use client";

import { AnimatePresence, m } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  Award,
  BadgeCheck,
  Calendar,
  Download,
  ExternalLink,
  Eye,
  X,
} from "lucide-react";
import { certificates, type Certificate } from "@/data/portfolio";
import { TiltCard3D } from "@/components/ui/tilt-card-3d";

export function CertificatesSection() {
  const [activeCertificate, setActiveCertificate] = useState<Certificate | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleCertificates = showAll
    ? certificates
    : certificates.filter((cert) => cert.featured);

  useEffect(() => {
    if (!activeCertificate) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveCertificate(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeCertificate]);

  return (
    <section
      id="certificates"
      className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-background-secondary/70 relative"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-surface border border-border mb-4">
            <BadgeCheck className="w-4 h-4 text-primary" />
            <span className="text-xs sm:text-sm font-medium text-foreground-secondary">
              Verified Certifications
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 sm:mb-5 font-[family-name:var(--font-sora)] leading-tight">
            Certifications Supporting My
            <span className="block text-primary">AI & Engineering Journey</span>
          </h2>

          <div className="w-24 sm:w-28 h-1 bg-gradient-to-r from-primary via-secondary to-primary mx-auto rounded-full mb-5 sm:mb-6" />

          <p className="text-foreground-secondary max-w-4xl mx-auto leading-relaxed text-sm sm:text-base md:text-lg">
            These certifications represent my continuous learning journey across
            programming, cybersecurity, software development, and modern computing,
            supporting my foundation in{" "}
            <span className="text-foreground font-medium">
              Artificial Intelligence, Machine Learning, and Software Engineering
            </span>
            .
          </p>
        </m.div>

        <div className="grid gap-4 sm:gap-5 lg:gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {visibleCertificates.map((certificate, index) => (
            <m.div
              key={certificate.credentialId ?? certificate.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
            >
              <TiltCard3D maxTilt={4} className="rounded-[var(--radius-lg)]">
                <article className="glass-card h-full p-4 sm:p-5 md:p-6 flex flex-col">
              {certificate.thumbnailUrl && (
                <button
                  type="button"
                  onClick={() => setActiveCertificate(certificate)}
                  aria-label={`Preview ${certificate.title}`}
                  className="certificate-thumb-wrapper mb-4 sm:mb-5 block w-full cursor-pointer group"
                >
                  <Image
                    src={certificate.thumbnailUrl}
                    alt={`${certificate.title} preview`}
                    fill
                    quality={75}
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="certificate-badge">
                  {certificate.previewType === "pdf" ? "PDF Credential" : "Image Credential"}
                </span>
                {certificate.featured && (
                  <span className="certificate-featured">
                    <Award className="w-3.5 h-3.5" />
                    Featured
                  </span>
                )}
              </div>

              <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1.5 font-[family-name:var(--font-sora)]">
                {certificate.title}
              </h3>
              <p className="text-sm text-foreground-secondary mb-3">{certificate.issuer}</p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-foreground-muted mb-4">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  {certificate.issuedOn}
                </span>
                {certificate.credentialId && (
                  <span className="inline-flex items-center gap-1.5 break-all">
                    <BadgeCheck className="w-3.5 h-3.5 shrink-0" />
                    {certificate.credentialId}
                  </span>
                )}
              </div>

              {certificate.skills && (
                <div className="flex flex-wrap gap-2 mb-5 sm:mb-6">
                  {certificate.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-surface border border-border text-xs font-medium text-foreground-secondary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-auto flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveCertificate(certificate)}
                  className="flex-1 px-4 py-2.5 min-h-[44px] rounded-xl bg-primary hover:bg-primary-light text-white text-sm font-medium transition-colors flex items-center justify-center gap-2"
                  aria-haspopup="dialog"
                >
                  <Eye className="w-4 h-4" />
                  Preview
                </button>
                <a
                  href={certificate.fileUrl}
                  download
                  className="flex-1 px-4 py-2.5 min-h-[44px] rounded-xl bg-surface hover:bg-surface-hover border border-border hover:border-primary text-foreground-secondary hover:text-foreground text-sm font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download
                </a>
              </div>
                </article>
              </TiltCard3D>
            </m.div>
          ))}
        </div>

        <div className="flex justify-center mt-8 sm:mt-10">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="w-full sm:w-auto px-6 py-3 min-h-[44px] rounded-xl bg-primary hover:bg-primary-light text-white font-medium transition-colors"
          >
            {showAll ? "Show Less ▲" : "Show More Certifications ▼"}
          </button>
        </div>
      </div>

      {/* Compact Certificate Preview Modal */}
      <AnimatePresence>
        {activeCertificate && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="preview-overlay"
            onClick={() => setActiveCertificate(null)}
          >
            <m.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.18 }}
              className="w-full max-w-xl rounded-2xl border border-border bg-background/95 backdrop-blur-xl shadow-2xl p-4 sm:p-5 max-h-[88dvh] overflow-y-auto"
              role="dialog"
              aria-modal="true"
              aria-labelledby="certificate-preview-title"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="min-w-0">
                  <h3
                    id="certificate-preview-title"
                    className="text-base sm:text-lg font-bold font-[family-name:var(--font-sora)] text-foreground"
                  >
                    {activeCertificate.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-foreground-secondary mt-0.5">
                    {activeCertificate.issuer} • {activeCertificate.issuedOn}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCertificate(null)}
                  className="shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-surface hover:bg-surface-hover border border-border hover:border-primary text-foreground-secondary hover:text-foreground transition-colors"
                  aria-label="Close certificate preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-xl border border-border bg-surface p-2 mb-4">
                {activeCertificate.thumbnailUrl ? (
                  <Image
                    src={activeCertificate.thumbnailUrl}
                    alt={activeCertificate.title}
                    width={1200}
                    height={800}
                    quality={90}
                    sizes="(max-width: 640px) 95vw, 560px"
                    className="w-full h-auto max-h-[50dvh] object-contain rounded-lg bg-white"
                  />
                ) : (
                  <img
                    src={activeCertificate.fileUrl}
                    alt={activeCertificate.title}
                    className="w-full max-h-[50dvh] object-contain rounded-lg bg-white"
                  />
                )}
              </div>

              <div className="flex gap-2.5">
                <a
                  href={activeCertificate.fileUrl}
                  download
                  className="flex-1 px-4 py-2.5 min-h-[44px] rounded-xl bg-primary hover:bg-primary-light text-white text-sm font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download
                </a>
                <a
                  href={activeCertificate.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 px-4 py-2.5 min-h-[44px] rounded-xl bg-surface hover:bg-surface-hover border border-border hover:border-primary text-foreground-secondary hover:text-foreground text-sm font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open PDF
                </a>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
