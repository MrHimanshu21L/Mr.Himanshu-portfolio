"use client";

import { m } from "framer-motion";
import { Languages, Database, Zap, Globe } from "lucide-react";
import { researchAreas, currentFocus } from "@/data/portfolio";

const iconMap = {
  Languages,
  Database,
  Zap,
  Globe,
};

const colorMap = {
  blue: {
    bg: "bg-primary/12",
    text: "text-primary-light",
    border: "hover:border-primary/45",
  },
  purple: {
    bg: "bg-secondary/14",
    text: "text-secondary",
    border: "hover:border-secondary/45",
  },
  green: {
    bg: "bg-accent/14",
    text: "text-accent",
    border: "hover:border-accent/45",
  },
  orange: {
    bg: "bg-primary/12",
    text: "text-primary",
    border: "hover:border-primary/45",
  },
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

export function ResearchSection() {
  return (
    <section id="research" className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-background/65 relative">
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
            Research Areas
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </m.div>

        {/* Research Cards Grid */}
        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12"
        >
          {researchAreas.map((area) => {
            const Icon = iconMap[area.icon as keyof typeof iconMap];
            const colors = colorMap[area.color as keyof typeof colorMap];

            return (
              <m.article
                key={area.title}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                className={`glass-card p-5 sm:p-6 border border-transparent ${colors.border} transition-all cursor-default`}
              >
                <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl ${colors.bg} flex items-center justify-center mb-4`}>
                  <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${colors.text}`} />
                </div>
                <h3 className="text-lg font-bold mb-2 font-[family-name:var(--font-sora)]">
                  {area.title}
                </h3>
                <p className="text-sm text-foreground-secondary leading-relaxed">
                  {area.description}
                </p>
              </m.article>
            );
          })}
        </m.div>

        {/* Current Focus Panel */}
        <m.article
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card p-5 sm:p-8"
        >
          <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 font-[family-name:var(--font-sora)]">
            Current Research Focus
          </h3>
          <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed mb-5 sm:mb-6">
            {currentFocus.description}
          </p>
          <div className="flex flex-wrap justify-start sm:justify-center gap-2 sm:gap-3">
            {currentFocus.tags.map((tag, index) => (
              <m.span
                key={tag}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-surface border border-border text-xs sm:text-sm font-medium text-foreground-secondary hover:text-primary hover:border-primary transition-all cursor-default"
              >
                {tag}
              </m.span>
            ))}
          </div>
        </m.article>
      </div>
    </section>
  );
}
