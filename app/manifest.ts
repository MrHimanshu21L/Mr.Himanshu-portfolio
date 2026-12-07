import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Himanshu Kumar Gupta | AI & ML Portfolio",
    short_name: "Himanshu Portfolio",
    description:
      "Portfolio of Himanshu Kumar Gupta — CSE (AI & ML) undergraduate specializing in Multi-Agent LLM architectures, Deep Learning CNNs, and Python systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0f1c",
    theme_color: "#0a0f1c",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
