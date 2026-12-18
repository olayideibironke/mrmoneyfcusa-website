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
export const updates: FanUpdate[] = [];

export const updateCategories: Array<"All" | UpdateCategory> = [
  "All", "New Music", "Awards", "Tours", "News",
];

export function isValidYouTubeId(value: string): boolean {
  return /^[A-Za-z0-9_-]{11}$/.test(value);
}
