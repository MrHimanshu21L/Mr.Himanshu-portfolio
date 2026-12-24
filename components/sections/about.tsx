"use client";

import { useState } from "react";
import { FolderOpen, Award, GraduationCap, Brain } from "lucide-react";
import Image from "next/image";
import { TiltCard3D } from "@/components/ui/tilt-card-3d";
import { Reveal } from "@/components/ui/reveal";
import { aboutContent, metrics, allSkills, skills, personalInfo } from "@/data/portfolio";

type SkillTab = "all" | "mlAi" | "languages" | "web" | "tools";

const skillTabs: { key: SkillTab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "mlAi", label: "AI / ML" },
  { key: "languages", label: "Languages" },
  { key: "web", label: "Web" },
  { key: "tools", label: "Tools" },
];

const iconMap = {
  FolderOpen,
  Award,
  GraduationCap,
  Brain,
};

const parsedParagraphs = aboutContent.paragraphs.map((paragraph) => {
  if (paragraph.highlights.length === 0) {
    return [{ text: paragraph.text, bold: false }];
  }
  const escaped = paragraph.highlights.map((h) =>
    h.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  );
  const parts = paragraph.text.split(new RegExp(`(${escaped.join("|")})`));
  return parts.map((part) => ({
    text: part,
    bold: paragraph.highlights.includes(part),
  }));
});

export function AboutSection() {
  const [activeSkillTab, setActiveSkillTab] = useState<SkillTab>("all");
  const displayedSkills =
    activeSkillTab === "all" ? allSkills : skills[activeSkillTab];

  return (
    <section
      id="about"
      className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-background/70 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 font-[family-name:var(--font-sora)]">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </Reveal>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 mb-10 sm:mb-16">
          {/* About Copy */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6">
            {parsedParagraphs.map((parts, index) => (
              <Reveal key={index} delay={index * 60}>
                <p className="text-foreground-secondary leading-relaxed text-base sm:text-lg">
                  {parts.map((part, i) =>
                    part.bold ? (
                      <span key={i} className="text-foreground font-semibold">
                        {part.text}
                      </span>
                    ) : (
                      part.text
                    )
                  )}
                </p>
              </Reveal>
            ))}
          </div>

          {/* Profile Image */}
          <Reveal direction="scale" className="relative hidden lg:block">
            <TiltCard3D maxTilt={6} className="rounded-[var(--radius-lg)]">
              <div className="glass-card p-6 glow-secondary">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden">
                  <Image
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    fill
                    quality={75}
                    loading="lazy"
                    sizes="(max-width: 1279px) 280px, 360px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </TiltCard3D>
          </Reveal>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10 sm:mb-14 lg:mb-16">
          {metrics.map((metric, index) => {
            const Icon = iconMap[metric.icon as keyof typeof iconMap];
            return (
              <Reveal
                key={metric.label}
                delay={index * 50}
                className="glass-card p-4 sm:p-6 text-center group cursor-default transition-transform duration-200 hover:scale-[1.03] hover:-translate-y-1"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-1">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm text-foreground-muted">{metric.label}</p>
              </Reveal>
            );
          })}
        </div>

        {/* Skills Panel */}
        <Reveal className="glass-card p-5 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5 sm:mb-6">
            <h3 className="text-lg sm:text-xl font-bold font-[family-name:var(--font-sora)]">
              Technical Skills
            </h3>
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter technical skills by category"
            >
              {skillTabs.map((tab) => {
                const isActive = activeSkillTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSkillTab(tab.key)}
                    className={`px-3 py-1.5 min-h-[36px] rounded-full text-xs sm:text-sm font-medium transition-all ${
                      isActive
                        ? "bg-primary text-white shadow-sm shadow-primary/30"
                        : "bg-surface border border-border text-foreground-secondary hover:text-foreground hover:border-primary/50"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-3">
            {displayedSkills.map((skill, index) => (
              <span
                key={`${activeSkillTab}-${skill}`}
                style={{ animationDelay: `${Math.min(index * 12, 200)}ms` }}
                className="animate-chip-pop px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-surface border border-border text-xs sm:text-sm font-medium text-foreground-secondary hover:text-primary hover:border-primary hover:scale-105 transition-all cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
