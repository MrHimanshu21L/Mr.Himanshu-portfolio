import dynamic from "next/dynamic";
import { Suspense } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero";
import {
  GitHubStatsSkeleton,
  GitHubStatsStream,
} from "@/components/sections/github-stats-stream";

// Keep full SSR HTML for SEO & hash navigation while code-splitting below-the-fold JS
const AboutSection = dynamic(() =>
  import("@/components/sections/about").then((mod) => mod.AboutSection)
);
const ResearchSection = dynamic(() =>
  import("@/components/sections/research").then((mod) => mod.ResearchSection)
);
const InternshipsSection = dynamic(() =>
  import("@/components/sections/internships").then((mod) => mod.InternshipsSection)
);
const ProjectsSection = dynamic(() =>
  import("@/components/sections/projects").then((mod) => mod.ProjectsSection)
);
const CertificatesSection = dynamic(() =>
  import("@/components/sections/certificates").then((mod) => mod.CertificatesSection)
);
const ExperienceSection = dynamic(() =>
  import("@/components/sections/experience").then((mod) => mod.ExperienceSection)
);
const ContactSection = dynamic(() =>
  import("@/components/sections/contact").then((mod) => mod.ContactSection)
);

export const revalidate = 3600; // Revalidate every hour

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <div className="cv-auto">
          <ResearchSection />
        </div>
        <div className="cv-auto">
          <InternshipsSection />
        </div>
        <div className="cv-auto">
          <ProjectsSection />
        </div>
        <div className="cv-auto">
          <CertificatesSection />
        </div>
        <Suspense fallback={<GitHubStatsSkeleton />}>
          <GitHubStatsStream />
        </Suspense>
        <div className="cv-auto">
          <ExperienceSection />
        </div>
        <div className="cv-auto">
          <ContactSection />
        </div>
      </main>
      <div className="cv-auto">
        <Footer />
      </div>
    </>
  );
}
