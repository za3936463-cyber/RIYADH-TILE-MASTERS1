import type { MetadataRoute } from "next";
import { locales } from "@/i18n/routing";
import { BUSINESS_INFO } from "@/data/site-config";

const ROUTES = [
  "",
  "/about",
  "/services",
  "/tile-installation",
  "/bathroom-renovation",
  "/projects",
  "/gallery",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const route of ROUTES) {
    for (const locale of locales) {
      entries.push({
        url: `${BUSINESS_INFO.domain}/${locale}${route}`,
        lastModified: now,
        changeFrequency: route === "" ? "weekly" : "monthly",
        priority: route === "" ? 1.0 : 0.85,
        alternates: {
          languages: {
            en: `${BUSINESS_INFO.domain}/en${route}`,
            ar: `${BUSINESS_INFO.domain}/ar${route}`,
            ur: `${BUSINESS_INFO.domain}/ur${route}`,
          },
        },
      });
    }
  }

  return entries;
}
