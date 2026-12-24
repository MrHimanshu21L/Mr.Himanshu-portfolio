import {
  Award,
  BadgeCheck,
  Briefcase,
  Calendar,
  Download,
  ExternalLink,
  FileText,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { internships } from "@/data/portfolio";
import { TiltCard3D } from "@/components/ui/tilt-card-3d";
import { Reveal } from "@/components/ui/reveal";
import { CopyCredentialButton } from "@/components/ui/copy-credential-button";

export function InternshipsSection() {
  return (
    <section
      id="internships"
      className="py-12 sm:py-16 lg:py-20 xl:py-24 bg-background/72 relative"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="text-center mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full bg-surface border border-border mb-4">
            <Briefcase className="w-4 h-4 text-primary" />
            <span className="text-xs sm:text-sm font-medium text-foreground-secondary">
              Industrial Experience
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 font-[family-name:var(--font-sora)]">
            Internships &amp; Training
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mb-5" />
          <p className="text-sm sm:text-base text-foreground-secondary max-w-2xl mx-auto">
            Verified industrial internships across Machine Learning, Systems Programming in C, and
            Python Development with official completion certificates and offer letters.
          </p>
        </Reveal>

        {/* Internships Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {internships.map((internship, index) => (
            <Reveal key={internship.credentialId} delay={index * 60}>
              <TiltCard3D maxTilt={4} className="rounded-[var(--radius-lg)]">
                <article className="glass-card h-full p-5 sm:p-6 flex flex-col border border-border hover:border-primary/35 transition-colors duration-300">
                  {/* Top Meta & Result Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-surface border border-border text-[11px] font-semibold uppercase tracking-wider text-foreground-secondary">
                      {internship.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/25 text-xs font-semibold text-primary">
                      <Award className="w-3.5 h-3.5 shrink-0" />
                      {internship.badge}
                    </span>
                  </div>

                  {/* Role & Company */}
                  <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1 font-[family-name:var(--font-sora)]">
                    {internship.title}
                  </h3>
                  <p className="text-sm font-medium text-foreground-secondary mb-3">
                    {internship.company}
                  </p>

                  {/* Period, Mode & Certificate ID */}
                  <div className="space-y-1.5 text-xs text-foreground-muted mb-4">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 shrink-0 text-primary" />
                        {internship.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0 text-secondary" />
                        {internship.mode}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <BadgeCheck className="w-3.5 h-3.5 shrink-0 text-primary" />
                      <span>Cert. No: {internship.credentialId}</span>
                      <CopyCredentialButton
                        value={internship.credentialId}
                        label={`${internship.title} certificate number`}
                      />
                      {internship.verifyUrl && (
                        <a
                          href={internship.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Verify ${internship.title} certificate online`}
                          title="Verify Certificate on Official Portal"
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/25 text-[11px] font-semibold text-primary transition-colors"
                        >
                          <ShieldCheck className="w-3 h-3 shrink-0" />
                          Verify
                          <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                        </a>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                      <span>{internship.accreditation}</span>
                      {internship.offerLetterId && (
                        <>
                          <span>•</span>
                          <span>Offer Ref: {internship.offerLetterId}</span>
                        </>
                      )}
                      {internship.offerVerifyUrl && (
                        <a
                          href={internship.offerVerifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Verify ${internship.title} offer letter online`}
                          title="Verify Offer Letter on Official Portal"
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-secondary/10 hover:bg-secondary/20 border border-secondary/25 text-[11px] font-semibold text-secondary transition-colors"
                        >
                          <ShieldCheck className="w-3 h-3 shrink-0" />
                          Verify Offer
                          <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2 text-sm text-foreground-secondary mb-5 leading-relaxed">
                    {internship.highlights.map((highlight, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-primary font-bold">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {internship.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-full bg-surface border border-border text-xs font-medium text-foreground-secondary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Certificate & Offer Letter Actions */}
                  <div className="mt-auto pt-4 border-t border-border flex flex-wrap gap-2">
                    <a
                      href={internship.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[120px] px-3 py-2.5 min-h-[44px] rounded-xl bg-primary hover:bg-primary-light text-white text-xs sm:text-sm font-medium transition-colors flex items-center justify-center gap-1.5"
                    >
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      Certificate
                    </a>
                    <a
                      href={internship.offerLetterUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-w-[120px] px-3 py-2.5 min-h-[44px] rounded-xl bg-surface hover:bg-surface-hover border border-border hover:border-primary text-foreground-secondary hover:text-foreground text-xs sm:text-sm font-medium transition-colors flex items-center justify-center gap-1.5"
                    >
                      <FileText className="w-3.5 h-3.5 shrink-0" />
                      Offer Letter
                    </a>
                    <a
                      href={internship.certificateUrl}
                      download
                      aria-label={`Download ${internship.title} certificate`}
                      title="Download Certificate PDF"
                      className="w-11 min-h-[44px] rounded-xl bg-surface hover:bg-surface-hover border border-border hover:border-primary text-foreground-secondary hover:text-foreground flex items-center justify-center transition-colors shrink-0"
                    >
                      <Download className="w-4 h-4" />
                    </a>
                  </div>
                </article>
              </TiltCard3D>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
