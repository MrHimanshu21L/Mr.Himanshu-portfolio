import { Languages, Database, Zap, Globe } from "lucide-react";
import { researchAreas, currentFocus } from "@/data/portfolio";
import { Reveal } from "@/components/ui/reveal";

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

export function ResearchSection() {
  return (
    <section
      id="research"
      className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-background/65 relative"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="text-center mb-10 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 font-[family-name:var(--font-sora)]">
            Research Areas
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </Reveal>

        {/* Research Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {researchAreas.map((area, index) => {
            const Icon = iconMap[area.icon as keyof typeof iconMap];
            const colors = colorMap[area.color as keyof typeof colorMap];

            return (
              <Reveal key={area.title} delay={index * 60}>
                <article
                  className={`glass-card h-full p-5 sm:p-6 border border-transparent ${colors.border} transition-all duration-200 hover:-translate-y-1 hover:scale-[1.02] cursor-default`}
                >
                  <div
                    className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl ${colors.bg} flex items-center justify-center mb-4`}
                  >
                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${colors.text}`} />
                  </div>
                  <h3 className="text-lg font-bold mb-2 font-[family-name:var(--font-sora)]">
                    {area.title}
                  </h3>
                  <p className="text-sm text-foreground-secondary leading-relaxed">
                    {area.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Current Focus Panel */}
        <Reveal className="glass-card p-5 sm:p-8">
          <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4 font-[family-name:var(--font-sora)]">
            Current Research Focus
          </h3>
          <p className="text-sm sm:text-base text-foreground-secondary leading-relaxed mb-5 sm:mb-6">
            {currentFocus.description}
          </p>
          <div className="flex flex-wrap justify-start sm:justify-center gap-2 sm:gap-3">
            {currentFocus.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-surface border border-border text-xs sm:text-sm font-medium text-foreground-secondary hover:text-primary hover:border-primary transition-all cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
