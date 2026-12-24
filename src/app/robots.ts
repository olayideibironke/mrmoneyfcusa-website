import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: ["/", "/community-guidelines"],
      disallow: ["/community", "/staff", "/reset-password"],
    },
    sitemap: "https://www.mrmoneyfcusa.com/sitemap.xml",
  };
}
