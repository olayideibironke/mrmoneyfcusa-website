export type UpdateCategory = "New Music" | "Awards" | "Tours" | "News";

export type FanUpdate = {
  slug: string;
  title: string;
  category: UpdateCategory;
  publishedAt: string;
  summary: string;
  youtubeId?: string;
  sourceLabel?: string;
  sourceUrl?: string;
};

/**
 * Editorial posts are published only after checking the source.
 * youtubeId must be a real, embeddable YouTube video ID.
 * Do not populate with unverified announcements, dates, or media.
 */
export const updates: FanUpdate[] = [
  {
    slug: "asake-in-god-we-trust-documentary",
    title: "IN GOD WE TRUST. THE STORY BEHIND THE STAGE.",
    category: "News",
    publishedAt: "DEC 12, 2026",
    summary: "From early ambition in Nigeria to the lights of London's O2 Arena, Asake's official documentary follows the faith, sacrifice, culture and creative vision behind the music. Directed by Christian Saint. Watch the full film, released by Asake on his official YouTube channel.",
    youtubeId: "Y1wt7ww7SUg",
    sourceLabel: "WATCH ON ASAKE'S OFFICIAL YOUTUBE",
    sourceUrl: "https://www.youtube.com/watch?v=Y1wt7ww7SUg",
  },
];

export const updateCategories: Array<"All" | UpdateCategory> = [
  "All", "New Music", "Awards", "Tours", "News",
];

export function isValidYouTubeId(value: string): boolean {
  return /^[A-Za-z0-9_-]{11}$/.test(value);
}
