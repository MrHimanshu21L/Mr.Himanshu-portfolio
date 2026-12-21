import { Heart } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter, FaInstagram } from "react-icons/fa6";
import { personalInfo } from "@/data/portfolio";

export function Footer() {
  const socialLinks = [
    { icon: FaGithub, href: `https://github.com/${personalInfo.github}`, label: "GitHub" },
    { icon: FaLinkedin, href: `https://linkedin.com/in/${personalInfo.linkedin}`, label: "LinkedIn" },
    { icon: FaXTwitter, href: `https://x.com/${personalInfo.twitter}`, label: "Twitter" },
    { icon: FaInstagram, href: `https://instagram.com/${personalInfo.instagram}`, label: "Instagram" },
  ];

  return (
    <footer className="bg-background-secondary/92 border-t border-border py-6 sm:py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center">
          {/* Copyright */}
          <p className="text-foreground-muted text-sm flex flex-wrap items-center justify-center gap-1">
            Built with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by{" "}
            <span className="text-foreground">{personalInfo.name}</span>
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-2 sm:gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-foreground-muted hover:text-foreground hover:bg-surface-hover transition-all"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          {/* Year */}
          <p className="text-foreground-muted text-sm">
            &copy; {new Date().getFullYear()} All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
