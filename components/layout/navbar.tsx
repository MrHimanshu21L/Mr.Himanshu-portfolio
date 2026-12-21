"use client";

import { useState, useEffect, type MouseEvent } from "react";
import { m, AnimatePresence } from "framer-motion";
import { ArrowUp, Menu, Moon, Sparkles, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { navLinks, personalInfo } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const sectionIds = navLinks.map((link) => link.href.replace("#", "")).reverse();

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTopButton, setShowTopButton] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const [mounted, setMounted] = useState(false);

  const { resolvedTheme, setTheme } = useTheme();
  const isNightMode = mounted && resolvedTheme === "dark";

  useEffect(() => {
    setMounted(true);
    let rafId: number | null = null;
    let lastProgress = -1;

    const updateScrollState = () => {
      rafId = null;
      const y = window.scrollY;
      setScrolled(y > 50);
      setShowTopButton(y > 400);

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress =
        maxScroll > 0 ? Math.min(100, Math.round((y / maxScroll) * 200) / 2) : 0;
      if (nextProgress !== lastProgress) {
        lastProgress = nextProgress;
        setScrollProgress(nextProgress);
      }

      for (const section of sectionIds) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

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
    setActiveSection(targetId);

    window.setTimeout(() => {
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
    }, 80);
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
                    "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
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

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <m.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18 }}
              className="lg:hidden bg-background/95 backdrop-blur-xl border-b border-border overflow-hidden"
            >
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
            </m.div>
          )}
        </AnimatePresence>

        {/* Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="h-[2px] bg-gradient-to-r from-primary via-secondary to-accent transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </header>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showTopButton && (
          <m.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full glass-card border border-primary/40 text-foreground hover:text-primary hover:border-primary shadow-[0_12px_28px_-10px_rgba(15,23,42,0.22)] flex items-center justify-center transition-colors"
          >
            <ArrowUp className="w-5 h-5" />
          </m.button>
        )}
      </AnimatePresence>
    </>
  );
}
