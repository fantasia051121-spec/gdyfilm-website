import type { MetadataRoute } from "next";

const SITE_URL = "https://www.gdyfilm.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/*/admin", "/admin"],
      },
    ],
    sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/sitemap-regions.xml`],
  };
}
export const dynamic = "force-static";
