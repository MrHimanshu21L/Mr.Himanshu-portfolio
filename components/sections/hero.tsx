"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDown, Download, ExternalLink, Eye, FileText, X } from "lucide-react";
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
import { education, experience, personalInfo } from "@/data/portfolio";

export function HeroSection() {
  const [showResumeModal, setShowResumeModal] = useState(false);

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
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid opacity-30" />

      {/* Background Glows */}
      <div className="absolute top-16 left-4 sm:top-20 sm:left-10 w-44 h-44 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow pointer-events-none" />
      <div
        className="absolute bottom-16 right-4 sm:bottom-20 sm:right-10 w-44 h-44 sm:w-72 sm:h-72 lg:w-96 lg:h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-glow pointer-events-none"
        style={{ animationDelay: "1.5s" }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16 items-center lg:min-h-[100dvh] pt-20 pb-12 sm:pt-24 sm:pb-16 lg:py-20 xl:py-24">
          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="text-left"
          >
            {/* Mobile & Tablet Inline Header: Avatar before Name */}
            <div className="flex items-center gap-3.5 sm:gap-5 mb-4 sm:mb-5 lg:block lg:mb-0">
              <div className="relative shrink-0 w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-full lg:hidden">
                <div className="absolute inset-[-4px] rounded-full border border-primary/25" />
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-secondary to-accent animate-gradient p-[3px]">
                  <div className="w-full h-full rounded-full bg-background" />
                </div>
                <div className="absolute inset-[3px] rounded-full overflow-hidden">
                  <Image
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    fill
                    quality={95}
                    sizes="(max-width: 639px) 80px, (max-width: 767px) 96px, 112px"
                    className="object-cover object-center"
                    priority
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
                onClick={() => setShowResumeModal(true)}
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
          </motion.div>

          {/* RIGHT SIDE (Laptop / Desktop) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative hidden lg:flex justify-end px-4 xl:px-0"
          >
            {/* Glow Ring */}
            <div className="absolute w-[420px] h-[420px] xl:w-[520px] xl:h-[520px] rounded-full bg-primary/30 blur-[120px] animate-pulse-glow pointer-events-none" />

            <div className="relative">
              {/* Floating Badge */}
              <div className="absolute -top-5 left-0 z-30 glass-card px-4 py-2 text-sm whitespace-nowrap animate-float">
                🤖 AI Engineer
              </div>

              <div
                className="absolute top-14 -right-10 z-30 glass-card px-4 py-2 text-sm whitespace-nowrap animate-float"
                style={{ animationDelay: "1s" }}
              >
                🧠 Machine Learning
              </div>

              <div
                className="absolute bottom-8 -left-10 z-30 glass-card px-4 py-2 text-sm whitespace-nowrap animate-float"
                style={{ animationDelay: "2s" }}
              >
                ⚡ Deep Learning
              </div>

              {/* Image Ring */}
              <div className="relative z-20 w-80 h-80 xl:w-[400px] xl:h-[400px] rounded-full">

                <div className="absolute inset-[-28px] xl:inset-[-36px] rounded-full border border-primary/20 animate-spin-slow" />

                <div className="absolute inset-0 rounded-full border-4 border-primary/40 animate-spin-slow" />

                <div className="absolute inset-4 rounded-full border border-primary/30" />

                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-secondary to-accent animate-gradient p-1">
                  <div className="w-full h-full rounded-full bg-background" />
                </div>

                <div className="absolute inset-[6px] rounded-full overflow-hidden">
                  <Image
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    fill
                    quality={95}
                    sizes="(max-width: 1279px) 320px, 400px"
                    className="object-cover object-center"
                    priority
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        aria-label="Scroll to About section"
        className="hidden lg:flex absolute bottom-8 left-1/2 -translate-x-1/2 p-3 rounded-full border border-border hover:border-primary hover:text-primary transition-all animate-bounce"
      >
        <ArrowDown className="w-5 h-5" />
      </motion.a>

      {/* Resume Preview Modal */}
      <AnimatePresence>
        {showResumeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="preview-overlay"
            onClick={() => setShowResumeModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="preview-panel"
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

              {/* Desktop Embedded PDF Viewer */}
              <div className="preview-surface mb-4 sm:mb-5 hidden md:block">
                <iframe
                  src={`${personalInfo.resumeUrl}#toolbar=0&navpanes=0`}
                  title={`${personalInfo.name} Resume`}
                  className="preview-frame"
                />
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}