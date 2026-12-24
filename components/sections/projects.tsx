"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderKanban,
  Maximize2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { projects, type Project } from "@/data/portfolio";
import { TiltCard3D } from "@/components/ui/tilt-card-3d";
import { Reveal } from "@/components/ui/reveal";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const slides = useMemo(() => {
    const list: string[] = [];
    if (project.image) list.push(project.image);
    if (project.gallery) {
      for (const img of project.gallery) {
        if (!list.includes(img)) list.push(img);
      }
    }
    return list;
  }, [project.image, project.gallery]);

  const [activeIndex, setActiveIndex] = useState(0);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartX = useRef<number | null>(null);

  const currentImage = slides[activeIndex] ?? project.image ?? null;
  const hasMultipleSlides = slides.length > 1;
  const isExternalLink = project.link.startsWith("http");
  const isLiveDemo = isExternalLink && !project.link.includes("github.com");

  const selectSlide = (nextIndex: number) => {
    setActiveIndex(nextIndex);
    thumbRefs.current[nextIndex]?.scrollIntoView({
      behavior: "smooth",
      inline: "nearest",
      block: "nearest",
    });
  };

  const showPrev = () => {
    selectSlide(activeIndex === 0 ? slides.length - 1 : activeIndex - 1);
  };

  const showNext = () => {
    selectSlide(activeIndex === slides.length - 1 ? 0 : activeIndex + 1);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultipleSlides || touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? null;
    if (endX === null) return;

    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) showNext();
      else showPrev();
    }
  };

  return (
    <Reveal delay={index * 60}>
      <TiltCard3D maxTilt={4} className="rounded-[var(--radius-lg)]">
        <article className="glass-card h-full p-4 sm:p-5 lg:p-6 flex flex-col border border-border hover:border-primary/35 transition-colors duration-300">
          {/* Top Meta */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <span className="px-2.5 py-1 rounded-full bg-surface border border-border text-[11px] font-semibold uppercase tracking-wider text-foreground-secondary">
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground-muted">
              <Calendar className="w-3.5 h-3.5 text-primary" />
              {project.year}
            </span>
          </div>

          {/* Main 16:9 Preview */}
          {currentImage && (
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative aspect-video mb-3 overflow-hidden rounded-xl border border-border bg-surface touch-pan-y"
            >
              <Image
                key={currentImage}
                src={currentImage}
                alt={`${project.title} screenshot ${activeIndex + 1}`}
                fill
                quality={75}
                loading="lazy"
                decoding="async"
                sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                className="object-contain transition-opacity duration-200"
              />

              {hasMultipleSlides && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous screenshot"
                    className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/65 hover:bg-black/85 border border-white/15 text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next screenshot"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/65 hover:bg-black/85 border border-white/15 text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-black/70 border border-white/15 text-[11px] font-medium text-white">
                    {activeIndex + 1} / {slides.length}
                  </span>
                </>
              )}

              <a
                href={currentImage}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open full ${project.title} screenshot`}
                title="Open Full Image"
                className="absolute bottom-2 right-2 w-8 h-8 rounded-lg bg-black/70 hover:bg-black/90 border border-white/15 text-white flex items-center justify-center transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {/* Inline Thumbnail Switcher */}
          {hasMultipleSlides && (
            <div
              className="flex gap-1.5 mb-4 overflow-x-auto pb-1.5 snap-x"
              role="tablist"
              aria-label={`${project.title} screenshots`}
            >
              {slides.map((img, slideIndex) => {
                const isActive = slideIndex === activeIndex;
                return (
                  <button
                    key={img}
                    ref={(el) => {
                      thumbRefs.current[slideIndex] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show screenshot ${slideIndex + 1}`}
                    onClick={() => selectSlide(slideIndex)}
                    className={`relative flex-shrink-0 w-14 h-9 sm:w-16 sm:h-10 snap-start overflow-hidden rounded-lg border transition-all ${
                      isActive
                        ? "border-primary ring-2 ring-primary/40 opacity-100"
                        : "border-border opacity-65 hover:opacity-100 hover:border-primary/60"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${project.title} thumbnail ${slideIndex + 1}`}
                      fill
                      quality={60}
                      loading="lazy"
                      decoding="async"
                      sizes="64px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}

          {/* Title & Description */}
          <h3 className="text-lg sm:text-xl font-bold mb-2 font-[family-name:var(--font-sora)] text-foreground">
            {project.title}
          </h3>

          <p className="text-sm text-foreground-secondary mb-4 leading-relaxed">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-full bg-surface border border-border text-xs font-medium text-foreground-secondary"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Bottom Action Bar */}
          <div className="mt-auto pt-4 border-t border-border flex items-center gap-2">
            <a
              href={project.link}
              target={isExternalLink ? "_blank" : undefined}
              rel={isExternalLink ? "noopener noreferrer" : undefined}
              className="flex-1 px-4 py-2.5 min-h-[44px] bg-primary hover:bg-primary-light text-white text-sm rounded-xl font-medium transition-colors flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              {isLiveDemo ? "Live Demo" : "View Project"}
            </a>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 min-h-[44px] rounded-xl bg-surface hover:bg-surface-hover border border-border hover:border-primary text-foreground-secondary hover:text-primary transition-colors flex items-center justify-center shrink-0"
                aria-label="View on GitHub"
                title="GitHub Repository"
              >
                <FaGithub className="w-4 h-4" />
              </a>
            )}
          </div>
        </article>
      </TiltCard3D>
    </Reveal>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-background-secondary/70 relative"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="text-center mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-surface border border-border mb-4">
            <FolderKanban className="w-4 h-4 text-primary" />
            <span className="text-xs sm:text-sm font-medium text-foreground-secondary">
              Featured Builds
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 font-[family-name:var(--font-sora)]">
            Projects &amp; Case Studies
          </h2>

          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-5" />

          <p className="text-sm sm:text-base text-foreground-secondary max-w-2xl mx-auto">
            A collection of AI, Multi-Agent Systems, Deep Learning, and software engineering
            projects built to solve practical problems.
          </p>
        </Reveal>

        {/* Responsive 3-Col Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 mb-10 sm:mb-12">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* Footer Actions */}
        <Reveal delay={100} className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
          <a
            href="#github"
            className="px-6 py-3 min-h-[44px] flex items-center justify-center border border-border hover:border-primary text-foreground-secondary hover:text-primary rounded-xl font-medium transition-colors"
          >
            View GitHub Activity
          </a>
          <a
            href="#contact"
            className="px-6 py-3 min-h-[44px] flex items-center justify-center bg-primary hover:bg-primary-light text-white rounded-xl font-medium transition-colors"
          >
            Get In Touch
          </a>
        </Reveal>
      </div>
    </section>
  );
}
