"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowDown, Download, ExternalLink, Eye, FileText, Loader2, X } from "lucide-react";
import {
  FaGithub,
  FaLinkedin,
  FaXTwitter,
  FaInstagram,
} from "react-icons/fa6";
import {
  Briefcase,
  GraduationCap,
  Brain,
  BarChart3,
} from "lucide-react";
import Image from "next/image";
import { Hero3DStage } from "@/components/ui/hero-3d-stage";
import { education, experience, personalInfo } from "@/data/portfolio";

export function HeroSection() {
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [shouldMountPdf, setShouldMountPdf] = useState(false);
  const [pdfLoaded, setPdfLoaded] = useState(false);

  const warmResume = useCallback(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(min-width: 768px)").matches) {
      setShouldMountPdf(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(min-width: 768px)").matches) return;

    // Quietly pre-warm the desktop PDF viewer during browser idle time so tapping Resume is instant
    const idleWindow = window as Window & {
      requestIdleCallback?: (
        callback: () => void,
        options?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    const startWarm = () => setShouldMountPdf(true);
    let idleId: number | null = null;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    if (typeof idleWindow.requestIdleCallback === "function") {
      idleId = idleWindow.requestIdleCallback(startWarm, { timeout: 2500 });
    } else {
      timerId = setTimeout(startWarm, 1500);
    }

    return () => {
      if (idleId !== null && typeof idleWindow.cancelIdleCallback === "function") {
        idleWindow.cancelIdleCallback(idleId);
      }
      if (timerId !== null) clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    if (!showResumeModal) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowResumeModal(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showResumeModal]);

  const socialLinks = [
    {
      icon: FaGithub,
      href: `https://github.com/${personalInfo.github}`,
      label: "GitHub",
    },
    {
      icon: FaLinkedin,
      href: `https://linkedin.com/in/${personalInfo.linkedin}`,
      label: "LinkedIn",
    },
    {
      icon: FaXTwitter,
      href: `https://x.com/${personalInfo.twitter}`,
      label: "Twitter",
    },
    {
      icon: FaInstagram,
      href: `https://instagram.com/${personalInfo.instagram}`,
      label: "Instagram",
    },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-radial"
    >
      {/* Background Subtle Architectural Dots */}
      <div className="absolute inset-0 bg-grid opacity-45 pointer-events-none" />

      {/* Cool Ambient Studio Washes (zero GPU blur filter) */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute top-10 left-0 sm:top-12 sm:left-4 w-80 h-80 lg:w-[30rem] lg:h-[30rem] rounded-full animate-pulse-glow pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(29, 78, 216, 0.14) 0%, rgba(2, 132, 199, 0.05) 45%, transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="hidden sm:block absolute bottom-10 right-0 sm:bottom-12 sm:right-4 w-80 h-80 lg:w-[30rem] lg:h-[30rem] rounded-full animate-pulse-glow pointer-events-none"
        style={{
          animationDelay: "1.8s",
          background:
            "radial-gradient(circle, rgba(13, 148, 136, 0.14) 0%, rgba(2, 132, 199, 0.05) 45%, transparent 72%)",
        }}
      />

      {/* Subtle Floating 3D Glass Prism Accent (left background depth on tablet/laptop) */}
      <div
        aria-hidden="true"
        style={{ perspective: "900px" }}
        className="hidden md:block pointer-events-none absolute top-28 left-8 lg:left-14 opacity-45"
      >
        <div className="relative w-[44px] h-[44px] prism-cube-3d">
          <div className="cube-face" style={{ transform: "translateZ(22px)" }} />
          <div
            className="cube-face"
            style={{ transform: "rotateY(180deg) translateZ(22px)" }}
          />
          <div
            className="cube-face"
            style={{ transform: "rotateY(90deg) translateZ(22px)" }}
          />
          <div
            className="cube-face"
            style={{ transform: "rotateY(-90deg) translateZ(22px)" }}
          />
          <div
            className="cube-face"
            style={{ transform: "rotateX(90deg) translateZ(22px)" }}
          />
          <div
            className="cube-face"
            style={{ transform: "rotateX(-90deg) translateZ(22px)" }}
          />
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center lg:min-h-[100dvh] pt-20 pb-12 sm:pt-24 sm:pb-16 lg:py-20 xl:py-24">
          {/* LEFT SIDE */}
          <div className="text-left">
            {/* Mobile & Tablet Inline Header: Avatar before Name (matches desktop sizes/quality so browser fetches once) */}
            <div className="flex items-center gap-3.5 sm:gap-5 mb-4 sm:mb-5 lg:block lg:mb-0">
              <div className="relative shrink-0 w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full lg:hidden shadow-[0_16px_32px_-12px_rgba(29,78,216,0.30)]">
                <div className="absolute inset-[-4px] rounded-full border border-primary/25" />
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-secondary to-accent animate-gradient p-[3px]">
                  <div className="w-full h-full rounded-full bg-background" />
                </div>
                <div className="absolute inset-[3px] rounded-full overflow-hidden">
                  <Image
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    fill
                    quality={85}
                    sizes="(max-width: 1023px) 112px, 356px"
                    className="object-cover object-center"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
              </div>

              <div className="min-w-0">
                {/* Badge */}
                <div className="inline-flex max-w-full items-center gap-1.5 sm:gap-2 px-2.5 py-1 sm:px-3.5 sm:py-1.5 lg:px-4 rounded-full border border-primary/30 bg-primary/10 text-primary text-[10px] sm:text-xs lg:text-sm font-semibold mb-2 sm:mb-3 lg:mb-5">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary rounded-full animate-pulse shrink-0" />
                  <span className="truncate">AI & MACHINE LEARNING ENGINEER</span>
                </div>

                {/* Heading */}
                <h1 className="font-[family-name:var(--font-sora)] font-bold leading-none lg:mb-5">
                  <span className="block text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-foreground">
                    Himanshu
                  </span>

                  <span className="block text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl gradient-text mt-1 sm:mt-1.5 lg:mt-2">
                    Kumar Gupta
                  </span>
                </h1>
              </div>
            </div>

            {/* Role */}
            <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-foreground-secondary mb-3 sm:mb-4 lg:mb-5">
              {personalInfo.title}
            </h2>

            {/* Mobile & Tablet Inline Focus Tags */}
            <div className="flex flex-wrap gap-2 mb-4 sm:mb-5 lg:hidden">
              <span className="glass-card px-2.5 py-1 text-xs">🤖 AI Engineer</span>
              <span className="glass-card px-2.5 py-1 text-xs">🧠 Machine Learning</span>
              <span className="glass-card px-2.5 py-1 text-xs">⚡ Deep Learning</span>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base lg:text-lg text-foreground-muted leading-relaxed max-w-xl mb-6 sm:mb-8 lg:mb-10">
              Building intelligent systems through Machine Learning, Deep
              Learning, and modern web technologies while transforming ideas
              into practical AI-powered solutions.
            </p>

            {/* CTA */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 lg:gap-4 justify-start mb-6 sm:mb-8 lg:mb-10">
              <a
                href="#projects"
                className="col-span-2 sm:col-span-1 px-5 py-2.5 sm:px-6 sm:py-3 min-h-[44px] bg-primary hover:bg-primary-light text-white rounded-xl font-medium transition-all hover:scale-105 hover:shadow-lg hover:shadow-primary/30 flex items-center justify-center text-sm sm:text-base"
              >
                View Projects
              </a>

              <button
                type="button"
                onClick={() => {
                  warmResume();
                  setShowResumeModal(true);
                }}
                onPointerEnter={warmResume}
                onFocus={warmResume}
                aria-haspopup="dialog"
                className="px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 min-h-[44px] glass-card hover:border-primary rounded-xl font-medium flex items-center justify-center gap-2 transition-all hover:scale-105 text-sm sm:text-base"
              >
                <FileText className="w-4 h-4 shrink-0" />
                Resume
              </button>

              <a
                href="#certificates"
                className="px-4 sm:px-5 lg:px-6 py-2.5 sm:py-3 min-h-[44px] border border-border hover:border-primary rounded-xl font-medium flex items-center justify-center gap-2 transition-all hover:scale-105 text-sm sm:text-base"
              >
                <Eye className="w-4 h-4 shrink-0" />
                Certificates
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 lg:gap-4 mb-6 sm:mb-8 lg:mb-10">
              {[
                {
                  icon: Briefcase,
                  value: "12+",
                  label: "Projects",
                },
                {
                  icon: BarChart3,
                  value: "8.13",
                  label: "Current CGPA",
                },
                {
                  icon: GraduationCap,
                  value: "B.Tech",
                  label: "AI Student",
                },
                {
                  icon: Brain,
                  value: "AI / ML",
                  label: "Core Focus",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="glass-card p-3 sm:p-4 lg:p-5 text-center hover:border-primary/30 transition-all group"
                >
                  <item.icon className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 mx-auto mb-1.5 sm:mb-2 lg:mb-3 text-primary group-hover:scale-110 transition-transform" />

                  <div className="text-xl sm:text-2xl lg:text-3xl font-bold gradient-text">
                    {item.value}
                  </div>

                  <div className="text-[11px] sm:text-xs lg:text-sm text-foreground-secondary mt-1 sm:mt-1.5">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-3 sm:gap-4 justify-center sm:justify-start">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-11 h-11 sm:w-12 sm:h-12 rounded-full glass-card flex items-center justify-center hover:border-primary hover:text-primary transition-all hover:scale-110"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE (Laptop / Desktop Interactive 3D Stage) */}
          <div className="relative hidden lg:flex justify-end px-4 xl:px-0">
            <Hero3DStage
              imageSrc={personalInfo.profileImage}
              imageAlt={personalInfo.name}
            />
          </div>
        </div>
      </div>

      {/* Scroll */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-all animate-bounce"
      >
        <ArrowDown className="w-5 h-5" />
      </a>

      {/* Resume Preview Modal (kept mounted once warmed so PDF opens instantaneously) */}
      {(showResumeModal || shouldMountPdf) && (
        <div
          aria-hidden={!showResumeModal}
          inert={!showResumeModal}
          className={`preview-overlay transition-opacity duration-150 ${
            showResumeModal
              ? "opacity-100 pointer-events-auto visible"
              : "opacity-0 pointer-events-none invisible"
          }`}
          onClick={() => setShowResumeModal(false)}
        >
          <div
            className={`preview-panel transition-transform duration-150 ${
              showResumeModal ? "translate-y-0 scale-100" : "translate-y-3 scale-[0.98]"
            }`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-preview-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 mb-4 sm:mb-5">
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-[0.18em] text-foreground-muted mb-1">
                  Curriculum Vitae
                </p>
                <h3
                  id="resume-preview-title"
                  className="text-lg sm:text-2xl font-bold font-[family-name:var(--font-sora)]"
                >
                  {personalInfo.name} — Resume
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowResumeModal(false)}
                aria-label="Close resume preview"
                className="shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full bg-surface hover:bg-surface-hover border border-border hover:border-primary text-foreground-secondary hover:text-foreground transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Desktop Embedded PDF Viewer (pre-warmed on idle/hover + cached across opens) */}
            <div className="preview-surface relative mb-4 sm:mb-5 hidden md:block">
              {!pdfLoaded && (
                <div className="absolute inset-2 z-10 rounded-xl bg-background/95 flex flex-col items-center justify-center gap-2 text-foreground-secondary">
                  <Loader2 className="w-5 h-5 animate-spin text-primary" />
                  <p className="text-xs sm:text-sm">Loading PDF preview...</p>
                </div>
              )}
              {shouldMountPdf && (
                <iframe
                  src={`${personalInfo.resumeUrl}#toolbar=0&navpanes=0`}
                  title={`${personalInfo.name} Resume`}
                  onLoad={() => setPdfLoaded(true)}
                  className="preview-frame"
                />
              )}
            </div>

            {/* Mobile Resume Snapshot Card */}
            <div className="md:hidden rounded-2xl border border-border bg-surface/60 p-4 mb-4 space-y-3 text-sm">
              <div>
                <p className="font-semibold text-foreground">{education[0].degree}</p>
                <p className="text-xs text-foreground-secondary">
                  {education[0].institution} • CGPA {education[0].score}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-foreground-muted mb-1.5">
                  Internships
                </p>
                <ul className="space-y-1 text-xs text-foreground-secondary">
                  {experience.slice(0, 3).map((item) => (
                    <li key={item.title}>
                      • <span className="text-foreground font-medium">{item.title}</span> — {item.company} ({item.badge})
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs text-foreground-muted">
                Tap &ldquo;Download PDF&rdquo; or &ldquo;Open in New Tab&rdquo; to view the full formatted resume on mobile.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3">
              <a
                href={personalInfo.resumeUrl}
                download
                className="flex-1 px-5 py-3 min-h-[44px] rounded-xl bg-primary hover:bg-primary-light text-white font-medium transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download PDF
              </a>
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 px-5 py-3 min-h-[44px] rounded-xl bg-surface hover:bg-surface-hover border border-border hover:border-primary text-foreground-secondary hover:text-foreground font-medium transition-all flex items-center justify-center gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                Open in New Tab
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
