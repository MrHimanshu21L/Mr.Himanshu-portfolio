import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import { SpaceBackground } from "@/components/ui/space-background";
import { ThemeProvider } from "@/components/ui/theme-provider";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Himanshu Kumar Gupta | CSE (AI & ML) & Software Engineering",
  description:
    "Portfolio of Himanshu Kumar Gupta - Computer Science & Engineering (AI & ML) undergraduate specializing in Multi-Agent LLM architectures, Deep Learning CNN classifiers, and Python automation workflows.",
  keywords: [
    "Himanshu Kumar Gupta",
    "AI & ML Engineer",
    "Multi-Agent Systems",
    "Deep Learning",
    "CNN",
    "Python",
    "Software Engineering",
    "Portfolio",
  ],
  authors: [{ name: "Himanshu Kumar Gupta" }],
  openGraph: {
    title: "Himanshu Kumar Gupta | CSE (AI & ML) & Software Engineering",
    description:
      "Developing Multi-Agent LLM architectures, Deep Learning CNN classifiers, and Python automation workflows across 3 technical internships.",
    type: "website",
    images: [
      {
        url: "/projects/portfolio/Hero.png",
        width: 1200,
        height: 630,
        alt: "Himanshu Kumar Gupta Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Himanshu Kumar Gupta | CSE (AI & ML) & Software Engineering",
    description:
      "Developing Multi-Agent LLM architectures, Deep Learning CNN classifiers, and Python automation workflows.",
    images: ["/projects/portfolio/Hero.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0f1c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`bg-background ${manrope.variable} ${sora.variable}`}
    >
      <body className="font-sans antialiased">
        <ThemeProvider>
          <SpaceBackground />
          <div className="relative z-10">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
