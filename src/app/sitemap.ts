import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";

export const dynamic = "force-static";

const pages: [path: string, priority: number, freq: "weekly" | "monthly"][] = [
  ["/", 1, "weekly"],
  ["/our-story/", 0.9, "monthly"],
  ["/food-donation/", 0.9, "weekly"],
  ["/support/", 0.9, "monthly"],
  ["/programs/", 0.8, "monthly"],
  ["/news-events/", 0.8, "weekly"],
  ["/shop/", 0.8, "weekly"],
  ["/gallery/", 0.7, "weekly"],
  ["/contact/", 0.8, "monthly"],
  ["/our-team/", 0.6, "monthly"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return pages.map(([path, priority, changeFrequency]) => ({
    url: `${siteConfig.siteUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
