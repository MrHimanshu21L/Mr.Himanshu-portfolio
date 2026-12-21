import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Himanshu Kumar Gupta | AI & ML Portfolio",
    short_name: "Himanshu Portfolio",
    description:
      "Portfolio of Himanshu Kumar Gupta — CSE (AI & ML) undergraduate specializing in Multi-Agent LLM architectures, Deep Learning CNNs, and Python systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f7fb",
    theme_color: "#1d4ed8",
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
