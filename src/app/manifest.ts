import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Shanti Special School, Vettom",
    short_name: "Shanti School",
    description: "P. Balakrishnan Master Memorial Special School, Vettom — a free charitable special school.",
    start_url: "/",
    display: "standalone",
    background_color: "#fff9f3",
    theme_color: "#b0185e",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
