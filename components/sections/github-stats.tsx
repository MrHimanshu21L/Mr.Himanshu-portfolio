"use client";

import { m } from "framer-motion";
import {
  Activity,
  Award,
  BookOpen,
  Code,
  ExternalLink,
  FileCheck,
  FolderKanban,
  GitFork,
  Star,
  Users,
} from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import {
  GitHubRepo,
  GitHubUser,
  calculateLanguageStats,
  getLanguageColor,
  getRecentRepos,
  getTotalForks,
  getTotalStars,
  getTopLanguages,
} from "@/lib/github";
import { allSkills, certificates, personalInfo, projects } from "@/data/portfolio";

interface GitHubStatsProps {
  user: GitHubUser | null;
  repos: GitHubRepo[];
}

type ShowcaseItem = {
  id: number;
  title: string;
  description: string;
  href: string;
  language: string | null;
  meta: string;
  external: boolean;
};

const fallbackLanguages = [
  { name: "Python", count: 8, percentage: 34 },
  { name: "TypeScript", count: 6, percentage: 25 },
  { name: "JavaScript", count: 5, percentage: 21 },
  { name: "HTML", count: 3, percentage: 12 },
  { name: "CSS", count: 2, percentage: 8 },
];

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

export function GitHubStats({ user, repos }: GitHubStatsProps) {
  const hasLiveData = repos.length > 0;
  const languageStats = calculateLanguageStats(repos);
  const topLanguages = hasLiveData ? getTopLanguages(languageStats, 6) : fallbackLanguages;
  const totalStars = getTotalStars(repos);
  const totalForks = getTotalForks(repos);

  const liveShowcase: ShowcaseItem[] = getRecentRepos(repos, 6).map((repo) => ({
      id: repo.id,
      title: repo.name,
      description: repo.description || "No description provided yet.",
      href: repo.html_url,
      language: repo.language,
      meta: "Live repository",
      external: true,
    }));

  const fallbackShowcase: ShowcaseItem[] = projects.map((project, index) => ({
    id: index,
    title: project.title,
    description: project.description,
    href: project.github || project.link,
    language:
      project.technologies.find((tech) =>
        ["Python", "TypeScript", "JavaScript", "HTML", "CSS"].includes(tech)
      ) || null,
    meta: project.github ? "GitHub showcase" : "Portfolio section",
    external: Boolean(project.github),
  }));

  const showcase = hasLiveData ? liveShowcase : fallbackShowcase;

  const stats = hasLiveData
    ? [
        { icon: BookOpen, label: "Repositories", value: user?.public_repos || repos.length },
        { icon: Star, label: "Total Stars", value: totalStars },
        { icon: GitFork, label: "Total Forks", value: totalForks },
        { icon: Users, label: "Followers", value: user?.followers || 0 },
      ]
    : [
        { icon: FolderKanban, label: "Featured Builds", value: projects.length },
        { icon: FileCheck, label: "Certificates Ready", value: certificates.length },
        { icon: Award, label: "Core Skills", value: allSkills.length },
        { icon: Users, label: "GitHub Profile", value: `@${personalInfo.github}` },
      ];

  return (
    <section id="github" className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-background/72 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-72 h-72 sm:w-[28rem] sm:h-[28rem] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(29, 78, 216, 0.08) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-72 h-72 sm:w-[28rem] sm:h-[28rem] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(13, 148, 136, 0.08) 0%, transparent 70%)",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-surface border border-border mb-4">
            <Activity className="w-4 h-4 text-primary" />
            <span className="text-xs sm:text-sm font-medium text-foreground-secondary">
              {hasLiveData ? "Live GitHub Data" : "GitHub Snapshot Fallback"}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 font-[family-name:var(--font-sora)]">
            {hasLiveData ? "GitHub Analytics" : "GitHub Profile Snapshot"}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </m.div>

        {!hasLiveData ? (
          <m.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="glass-card p-5 md:p-6 mb-6 sm:mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
          >
            <div>
              <h3 className="font-semibold text-base sm:text-lg mb-1">Live stats are temporarily unavailable</h3>
              <p className="text-foreground-secondary text-sm">
                GitHub rate limits or API hiccups will not leave this section empty. The cards below
                fall back to curated portfolio data until live sync returns.
              </p>
            </div>
            <a
              href={`https://github.com/${personalInfo.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] w-full md:w-auto shrink-0 rounded-xl bg-primary hover:bg-primary-light text-white font-medium transition-all"
            >
              <FaGithub className="w-4 h-4" />
              Visit GitHub
            </a>
          </m.div>
        ) : null}

        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-12"
        >
          {stats.map((stat) => (
            <m.div
              key={stat.label}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-card p-4 sm:p-6 text-center group cursor-default min-w-0"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-3 sm:mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <p
                className={
                  typeof stat.value === "string" && stat.value.length > 8
                    ? "text-sm sm:text-lg md:text-2xl font-bold text-foreground mb-1 break-all"
                    : "text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-1"
                }
              >
                {stat.value}
              </p>
              <p className="text-xs sm:text-sm text-foreground-muted">{stat.label}</p>
            </m.div>
          ))}
        </m.div>

        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          <m.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-5 sm:p-6"
          >
            <h3 className="text-lg font-bold mb-5 sm:mb-6 flex items-center gap-2 font-[family-name:var(--font-sora)]">
              <Code className="w-5 h-5 text-primary" />
              {hasLiveData ? "Top Languages" : "Core Language Mix"}
            </h3>
            <div className="space-y-4">
              {topLanguages.map((lang) => (
                <div key={lang.name}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: getLanguageColor(lang.name) }}
                      />
                      <span className="text-sm font-medium">{lang.name}</span>
                    </div>
                    <span className="text-sm text-foreground-muted">{lang.percentage}%</span>
                  </div>
                  <div className="h-2 bg-surface rounded-full overflow-hidden">
                    <m.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: getLanguageColor(lang.name) }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 glass-card p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between mb-5 sm:mb-6 gap-3">
              <h3 className="text-lg font-bold flex items-center gap-2 font-[family-name:var(--font-sora)]">
                <FaGithub className="w-5 h-5 text-primary shrink-0" />
                {hasLiveData ? "Recent Repositories" : "Curated Build Highlights"}
              </h3>
              <a
                href={`https://github.com/${personalInfo.github}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-foreground-secondary hover:text-primary transition-colors flex items-center gap-1 shrink-0 py-1"
              >
                View All <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="grid sm:grid-cols-2 gap-3.5 sm:gap-4">
              {showcase.map((item) => {
                const cardProps = item.external
                  ? {
                      target: "_blank",
                      rel: "noopener noreferrer",
                    }
                  : {};

                return (
                  <m.a
                    key={item.id}
                    href={item.href}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 rounded-xl bg-surface border border-border hover:border-primary transition-all group min-w-0"
                    {...cardProps}
                  >
                    <div className="flex items-center justify-between gap-2 sm:gap-3 mb-2">
                      <h4 className="font-semibold group-hover:text-primary transition-colors truncate min-w-0">
                        {item.title}
                      </h4>
                      <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-foreground-muted shrink-0">
                        {item.meta}
                      </span>
                    </div>
                    <p className="text-sm text-foreground-muted mb-3 line-clamp-3 min-h-[3.5rem] sm:min-h-[4rem]">
                      {item.description}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-foreground-muted">
                      {item.language ? (
                        <span className="flex items-center gap-1">
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{ backgroundColor: getLanguageColor(item.language) }}
                          />
                          {item.language}
                        </span>
                      ) : null}
                      <span className="flex items-center gap-1">
                        <ExternalLink className="w-3 h-3" />
                        {item.external ? "Open source" : "Explore section"}
                      </span>
                    </div>
                  </m.a>
                );
              })}
            </div>
          </m.div>
        </div>

        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 sm:mt-12 text-center"
        >
          <a
            href={`https://github.com/${personalInfo.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 min-h-[44px] bg-surface hover:bg-surface-hover border border-border hover:border-primary rounded-lg font-medium transition-all hover:scale-105"
          >
            <FaGithub className="w-5 h-5" />
            View Full GitHub Profile
            <ExternalLink className="w-4 h-4" />
          </a>
        </m.div>
      </div>
    </section>
  );
}
