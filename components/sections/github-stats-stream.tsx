import {
  calculateLanguageStats,
  fetchGitHubRepos,
  fetchGitHubUser,
  getRecentRepos,
  getTopLanguages,
  getTotalForks,
  getTotalStars,
} from "@/lib/github";
import {
  GitHubStats,
  type GitHubStatsSummary,
} from "@/components/sections/github-stats";
import {
  allSkills,
  certificates,
  personalInfo,
  projects,
} from "@/data/portfolio";

const fallbackLanguages = [
  { name: "Python", count: 8, percentage: 34 },
  { name: "TypeScript", count: 6, percentage: 25 },
  { name: "JavaScript", count: 5, percentage: 21 },
  { name: "HTML", count: 3, percentage: 12 },
  { name: "CSS", count: 2, percentage: 8 },
];

export function GitHubStatsSkeleton() {
  return (
    <section
      id="github"
      className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-background/72 relative overflow-hidden cv-auto"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-16">
          <div className="h-8 w-44 rounded-full bg-surface border border-border mx-auto mb-4 animate-pulse" />
          <div className="h-9 w-64 rounded-lg bg-surface mx-auto mb-4 animate-pulse" />
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-12">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="glass-card h-32 animate-pulse" />
          ))}
        </div>
        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          <div className="glass-card h-72 animate-pulse" />
          <div className="lg:col-span-2 glass-card h-72 animate-pulse" />
        </div>
      </div>
    </section>
  );
}

export async function GitHubStatsStream() {
  const [user, repos] = await Promise.all([
    fetchGitHubUser(),
    fetchGitHubRepos(),
  ]);

  const hasLiveData = repos.length > 0;

  // Shape only the tiny subset needed by the UI on the server to keep HTML RSC payload tiny.
  const summary: GitHubStatsSummary = hasLiveData
    ? {
        hasLiveData: true,
        stats: [
          {
            icon: "BookOpen",
            label: "Repositories",
            value: user?.public_repos ?? repos.length,
          },
          {
            icon: "Star",
            label: "Total Stars",
            value: getTotalStars(repos),
          },
          {
            icon: "GitFork",
            label: "Total Forks",
            value: getTotalForks(repos),
          },
          {
            icon: "Users",
            label: "Followers",
            value: user?.followers ?? 0,
          },
        ],
        topLanguages: getTopLanguages(calculateLanguageStats(repos), 6),
        showcase: getRecentRepos(repos, 6).map((repo) => ({
          id: repo.id,
          title: repo.name,
          description: repo.description || "No description provided yet.",
          href: repo.html_url,
          language: repo.language,
          meta: "Live repository",
          external: true,
        })),
      }
    : {
        hasLiveData: false,
        stats: [
          {
            icon: "FolderKanban",
            label: "Featured Builds",
            value: projects.length,
          },
          {
            icon: "FileCheck",
            label: "Certificates Ready",
            value: certificates.length,
          },
          {
            icon: "Award",
            label: "Core Skills",
            value: allSkills.length,
          },
          {
            icon: "Users",
            label: "GitHub Profile",
            value: `@${personalInfo.github}`,
          },
        ],
        topLanguages: fallbackLanguages,
        showcase: projects.map((project, index) => {
          const href = project.github || project.link;
          const isExternal = href.startsWith("http");
          return {
            id: index,
            title: project.title,
            description: project.description,
            href,
            language:
              project.technologies.find((tech) =>
                ["Python", "TypeScript", "JavaScript", "HTML", "CSS"].includes(
                  tech
                )
              ) || null,
            meta: project.github
              ? "GitHub showcase"
              : isExternal
                ? "External link"
                : "Portfolio section",
            external: isExternal,
          };
        }),
      };

  return <GitHubStats summary={summary} />;
}
