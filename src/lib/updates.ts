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
    slug: "asake-wa-official-video-december-2026",
    title: "WA. THE LATEST OFFICIAL VIDEO.",
    category: "New Music",
    publishedAt: "DEC 13, 2026",
    summary: "Asake has released the official video for Wa from M$NEY on his verified YouTube channel. Watch the new visual here without leaving the fan community.",
    youtubeId: "-vjrBqk-dNo",
    sourceLabel: "ASAKE OFFICIAL YOUTUBE",
    sourceUrl: "https://www.youtube.com/watch?v=-vjrBqk-dNo",
  },
  {
    slug: "asake-dj-maphorisa-studio-preview",
    title: "ASAKE × DJ MAPHORISA. SOMETHING IS COOKING.",
    category: "New Music",
    publishedAt: "DEC 03, 2026",
    summary: "Fan reports and studio clips suggest Asake and South African producer DJ Maphorisa have been working together, with Focalistic also mentioned. This is a preview, not a confirmed single release. No official title, release date or licensed music video has been verified.",
    sourceLabel: "SEE THE REPORTED STUDIO PREVIEW",
    sourceUrl: "https://www.teapawt.org/asakenews?cursor=DAAHCgABHZlYQfj__-oLAAIAAAATMjEyODQ3Mzk5ODgxNjEyOTQ4OAgAAwAAAAIAAA",
  },
  {
    slug: "asake-grammy-2027-two-nominations",
    title: "TWO 2027 GRAMMY NOMINATIONS. FOUR CAREER NOMINATIONS.",
    category: "Awards",
    publishedAt: "NOV 2026",
    summary: "The Recording Academy lists Asake as a 2027 Best African Music Performance nominee for Gratitude and, with Wizkid, Jogodo. Earlier nominations were Amapiano (2024) and MMS (2025). These are nominations, not wins. The 2027 results are not yet decided.",
    sourceLabel: "VERIFY ON THE RECORDING ACADEMY",
    sourceUrl: "https://www.grammy.com/artists/asake/53854/",
  },
  {
    slug: "asake-mobo-best-african-act-2024",
    title: "MOBO 2024. BEST AFRICAN MUSIC ACT.",
    category: "Awards",
    publishedAt: "FEB 07, 2024",
    summary: "Asake won Best African Music Act at the 2024 MOBO Awards in Sheffield. The MOBO organisation's historical winners register confirms the result.",
    sourceLabel: "OFFICIAL MOBO WINNERS ARCHIVE",
    sourceUrl: "https://www.mobo.com/history/2024",
  },
  {
    slug: "asake-headies-2023-double-win",
    title: "THE HEADIES 2023. NEXT RATED AND ALBUM OF THE YEAR.",
    category: "Awards",
    publishedAt: "SEP 03, 2023",
    summary: "Asake won Next Rated and Album of the Year for Mr. Money With the Vibe at the 16th Headies Awards in Atlanta.",
    sourceLabel: "2023 HEADIES WINNERS REPORT",
    sourceUrl: "https://musicinafrica.net/magazine/headies-2023-all-winners/",
  },
  {
    slug: "asake-headies-2025-lonely-at-the-top",
    title: "THE HEADIES 2025. LONELY AT THE TOP WINS SONG OF THE YEAR.",
    category: "Awards",
    publishedAt: "APR 27, 2025",
    summary: "The Headies' official 2025 recap lists Lonely at the Top as Song of the Year. A milestone for the Work of Art era.",
    sourceLabel: "THE HEADIES OFFICIAL RECAP",
    sourceUrl: "https://www.youtube.com/watch?v=482R8zZ9vyY",
  },
  {
    slug: "asake-headies-2026-nominations",
    title: "2026 HEADIES NOMINATIONS. THE LIVE SHOWS AND SONGS.",
    category: "Awards",
    publishedAt: "AUG 25, 2026",
    summary: "Asake was named among the 18th Headies nominees for MMS (Song of the Year), Jogodo (Afrobeats Single of the Year), and Red Bull Symphonic (Best Performer, Live). This article records nominations only, not award wins.",
    sourceLabel: "READ THE 18TH HEADIES NOMINEES",
    sourceUrl: "https://www.turntablecharts.com/news/2245-full-nomination-list-for-the-18th-headies-awards",
  },
  {
    slug: "asake-money-in-lagos-december-2026",
    title: "M$NEY IN LAGOS. THE HOMECOMING.",
    category: "Tours",
    publishedAt: "DEC 20, 2026 / UPCOMING",
    summary: "Asake & The Symphony headline Future Fest '26 on Sunday, December 20 at 7:30 PM Lagos time, Oasis Ground, Coastal Road, Victoria Island. Check the official event listing for the latest event information and tickets.",
    sourceLabel: "OFFICIAL EVENT LISTING",
    sourceUrl: "https://cokeaccess.ng/e/future-fest-asake",
  },
  {
    slug: "asake-in-god-we-trust-world-tour-2026",
    title: "IN GOD WE TRUST. THE 2026 WORLD TOUR.",
    category: "Tours",
    publishedAt: "2026 / PAST TOUR",
    summary: "The In God We Trust world tour included international dates and concluded in Paris before the December Lagos homecoming announcement. Explore the documented venue history for individual confirmed shows.",
    sourceLabel: "READ TOUR REPORTING",
    sourceUrl: "https://www.pulse.ng/story/asake-lagos-concert-future-fest-2026-2026111212324356431",
  },
  {
    slug: "asake-lungu-boy-world-tour-2024",
    title: "LUNGU BOY. THE WORLD TOUR ERA.",
    category: "Tours",
    publishedAt: "2024 / PAST TOUR",
    summary: "The 2024 Lungu Boy World Tour included arena performances in Washington, New York and London. Visit our live-history archive to search documented venues and source links.",
    sourceLabel: "2024 TOUR AND ALBUM REPORT",
    sourceUrl: "https://musicinafrica.net/magazine/asake-releases-third-lp-lungu-boy/",
  },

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
