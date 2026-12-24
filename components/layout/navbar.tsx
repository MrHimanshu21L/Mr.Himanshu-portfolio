"use client";

import { useState, useEffect, useRef, type MouseEvent } from "react";
import { ArrowUp, Menu, Moon, Sparkles, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { navLinks, personalInfo } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const sectionIds = navLinks.map((link) => link.href.replace("#", ""));

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTopButton, setShowTopButton] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mounted, setMounted] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  const { resolvedTheme, setTheme } = useTheme();
  const isNightMode = mounted && resolvedTheme === "dark";

  useEffect(() => {
    setMounted(true);
    let rafId: number | null = null;
    let lastScrolled = false;
    let lastShowTop = false;

    const updateScrollState = () => {
      rafId = null;
      const y = window.scrollY;
      const nextScrolled = y > 50;
      const nextShowTop = y > 400;

      if (nextScrolled !== lastScrolled) {
        lastScrolled = nextScrolled;
        setScrolled(nextScrolled);
      }
      if (nextShowTop !== lastShowTop) {
        lastShowTop = nextShowTop;
        setShowTopButton(nextShowTop);
      }
      if (y < 200) {
        setActiveSection("");
      }

      // Direct GPU transform update — zero React re-renders during scroll
      if (progressRef.current) {
        const maxScroll =
          document.documentElement.scrollHeight - window.innerHeight;
        const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    // IntersectionObserver avoids calling getBoundingClientRect on every scroll frame
    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              const visible = entries
                .filter((entry) => entry.isIntersecting)
                .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
              if (visible[0]?.target.id && window.scrollY >= 200) {
                setActiveSection(visible[0].target.id);
              }
            },
            { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
          )
        : null;

    if (observer) {
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    }

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleNightMode = () => {
    setTheme(isNightMode ? "light" : "dark");
  };

  const handleMobileNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    event.preventDefault();
    const targetId = href.replace("#", "");
    setIsOpen(false);
    setActiveSection(targetId === "home" ? "" : targetId);

    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 72;
      const targetTop =
        element.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: "smooth",
      });
      window.history.replaceState(null, "", href);
    }
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled || isOpen
            ? "bg-background/90 backdrop-blur-xl border-b border-border"
            : "bg-transparent"
        )}
      >
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <a
              href="#home"
              onClick={(event) => handleMobileNavClick(event, "#home")}
              className="text-base sm:text-lg font-bold text-foreground hover:text-primary transition-colors font-[family-name:var(--font-sora)] py-2"
            >
              {personalInfo.name.split(" ")[0]} Gupta
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 xl:px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap",
                    activeSection === link.href.replace("#", "")
                      ? "text-primary bg-primary/10"
                      : "text-foreground-secondary hover:text-foreground hover:bg-surface-hover"
                  )}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop CTA & Night Mode Toggle */}
            <div className="hidden lg:flex items-center gap-2">
              <button
                type="button"
                onClick={toggleNightMode}
                aria-label={isNightMode ? "Turn Night Mode Off" : "Turn Night Mode On"}
                aria-pressed={isNightMode}
                title={isNightMode ? "Night Mode: ON" : "Night Mode: OFF"}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-border bg-surface hover:bg-surface-hover hover:border-primary/50 text-xs font-medium text-foreground-secondary hover:text-foreground transition-all"
              >
                {isNightMode ? (
                  <>
                    <Moon className="w-4 h-4 text-primary" />
                    <span>Night</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-4 h-4 text-amber-500" />
                    <span>Day</span>
                  </>
                )}
              </button>

              <a
                href="#research"
                className="p-2 rounded-lg text-foreground-secondary hover:text-primary hover:bg-surface-hover transition-all"
                aria-label="Research"
              >
                <Sparkles className="w-5 h-5" />
              </a>
            </div>

            {/* Mobile Controls: Night Mode + Menu Button */}
            <div className="lg:hidden flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleNightMode}
                aria-label={isNightMode ? "Turn Night Mode Off" : "Turn Night Mode On"}
                aria-pressed={isNightMode}
                className="min-w-[44px] min-h-[44px] px-2.5 flex items-center justify-center gap-1.5 rounded-lg border border-border bg-surface text-foreground-secondary hover:text-foreground hover:bg-surface-hover transition-all"
              >
                {isNightMode ? (
                  <Moon className="w-4 h-4 text-primary" />
                ) : (
                  <Sun className="w-4 h-4 text-amber-500" />
                )}
                <span className="text-xs font-medium">
                  {isNightMode ? "Night" : "Day"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-foreground-secondary hover:text-foreground hover:bg-surface-hover transition-all"
                aria-label="Toggle menu"
                aria-expanded={isOpen}
                aria-controls="mobile-nav-menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu (CSS accordion transition) */}
        <div
          id="mobile-nav-menu"
          className="lg:hidden accordion-content bg-background/95 backdrop-blur-xl"
          data-open={isOpen}
        >
          <div className="accordion-inner border-b border-border/0 data-[open=true]:border-border" data-open={isOpen}>
            <div className="container mx-auto px-4 py-3 max-h-[calc(100dvh-4rem)] overflow-y-auto flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => handleMobileNavClick(event, link.href)}
                  className={cn(
                    "px-4 py-3 min-h-[44px] flex items-center rounded-lg text-sm font-medium transition-all",
                    activeSection === link.href.replace("#", "")
                      ? "text-primary bg-primary/10"
                      : "text-foreground-secondary hover:text-foreground hover:bg-surface-hover"
                  )}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Progress Bar (GPU scaleX, zero React re-renders) */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-gradient-to-r from-primary via-secondary to-accent"
          style={{ transform: "scaleX(0)" }}
        />
      </header>

      {/* Back to Top Button */}
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={cn(
          "fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full glass-card border border-primary/40 text-foreground hover:text-primary hover:border-primary shadow-[0_12px_28px_-10px_rgba(15,23,42,0.22)] flex items-center justify-center transition-all duration-200",
          showTopButton
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-3 scale-90 pointer-events-none"
        )}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </>
  );
}
