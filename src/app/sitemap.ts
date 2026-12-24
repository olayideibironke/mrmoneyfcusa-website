import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = "https://www.mrmoneyfcusa.com";
  return ["/", "/updates", "/archive", "/upcoming-shows", "/awards", "/join", "/community-guidelines", "/privacy"].map(path => ({
    url: `${origin}${path}`,
    changeFrequency: "weekly",
  }));
}
