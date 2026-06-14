import { siteConfig } from "@/src/config/site";

export default function sitemap() {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date("2026-06-14"),
      changeFrequency: "daily",
      priority: 1,
    },
  ];
}
