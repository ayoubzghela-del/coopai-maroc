import type { MetadataRoute } from "next";

const siteUrl = "https://coopai-maroc-git-main-coopai-maroc.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
