import { fetchGitHubRepos, fetchGitHubUser } from "@/lib/github";
import { GitHubStats } from "@/components/sections/github-stats";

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

  return <GitHubStats user={user} repos={repos} />;
}
