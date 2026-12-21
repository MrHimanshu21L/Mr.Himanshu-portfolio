"use client";

import { useState } from "react";
import { m } from "framer-motion";
import { FolderOpen, Award, GraduationCap, Brain } from "lucide-react";
import Image from "next/image";
import { TiltCard3D } from "@/components/ui/tilt-card-3d";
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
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
    <section id="about" className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-background/70 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 font-[family-name:var(--font-sora)]">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </m.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 mb-10 sm:mb-16">
          {/* About Copy */}
          <m.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-4 sm:space-y-6"
          >
            {parsedParagraphs.map((parts, index) => (
              <m.p
                key={index}
                variants={itemVariants}
                className="text-foreground-secondary leading-relaxed text-base sm:text-lg"
              >
                {parts.map((part, i) =>
                  part.bold ? (
                    <span key={i} className="text-foreground font-semibold">
                      {part.text}
                    </span>
                  ) : (
                    part.text
                  )
                )}
              </m.p>
            ))}
          </m.div>

          {/* Profile Image */}
          <m.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative hidden lg:block"
          >
            <TiltCard3D maxTilt={6} className="rounded-[var(--radius-lg)]">
              <div className="glass-card p-6 glow-secondary">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden">
                  <Image
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    fill
                    quality={80}
                    loading="lazy"
                    sizes="(max-width: 1279px) 280px, 360px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </TiltCard3D>
          </m.div>
        </div>

        {/* Metrics Grid */}
        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-10 sm:mb-14 lg:mb-16"
        >
          {metrics.map((metric) => {
            const Icon = iconMap[metric.icon as keyof typeof iconMap];
            return (
              <m.div
                key={metric.label}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card p-4 sm:p-6 text-center group cursor-default"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-1">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm text-foreground-muted">{metric.label}</p>
              </m.div>
            );
          })}
        </m.div>

        {/* Skills Panel */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card p-5 sm:p-8"
        >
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
              <m.span
                key={`${activeSkillTab}-${skill}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, delay: Math.min(index * 0.015, 0.25) }}
                whileHover={{ scale: 1.06 }}
                className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-surface border border-border text-xs sm:text-sm font-medium text-foreground-secondary hover:text-primary hover:border-primary transition-all cursor-default"
              >
                {skill}
              </m.span>
            ))}
          </div>
        </m.div>
      </div>
    </section>
  );
}
