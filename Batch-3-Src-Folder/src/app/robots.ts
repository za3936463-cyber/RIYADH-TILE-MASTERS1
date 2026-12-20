import type { MetadataRoute } from "next";
import { BUSINESS_INFO } from "@/data/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${BUSINESS_INFO.domain}/sitemap.xml`,
  };
}
