export type ArchiveVideo = {
  id: string;
  title: string;
  venue: string;
  city: string;
  country: string;
  year: number;
  type: "Official performance" | "Fan footage" | "Documentary";
  publisher: string;
  videoId: string;
  description: string;
};

export const archiveVideos: ArchiveVideo[] = [
  {
    id: "tiny-desk-2025",
    title: "Asake: Tiny Desk Concert",
    venue: "NPR Tiny Desk",
    city: "Washington, D.C.",
    country: "United States",
    year: 2025,
    type: "Official performance",
    publisher: "NPR Music",
    videoId: "eo0UxS6lnjA",
    description: "An intimate live-band set featuring WHY LOVE, Amapiano, Remember, Lonely at the Top, MMS, Organise and more.",
  },
  {
    id: "o2-london-2023",
    title: "Asake Live at The O2 Arena",
    venue: "The O2 Arena",
    city: "London",
    country: "United Kingdom",
    year: 2023,
    type: "Fan footage",
    publisher: "Blessing Albright",
    videoId: "_QowBZ34NOg",
    description: "A fan-uploaded recording of the 2023 London arena performance. Not an official concert film.",
  },
  {
    id: "red-bull-symphonic-brooklyn-2025",
    title: "Asake: Red Bull Symphonic (Full Performance)",
    venue: "Kings Theatre",
    city: "Brooklyn, New York",
    country: "United States",
    year: 2025,
    type: "Official performance",
    publisher: "ASAKE",
    videoId: "lIp-OwMozKI",
    description: "The full Red Bull Symphonic concert with orchestral arrangements and guest appearances, released on Asake's official YouTube channel.",
  },
  {
    id: "red-bull-symphonic-mms-2025",
    title: "MMS ft. Wizkid (Live at Red Bull Symphonic)",
    venue: "Kings Theatre",
    city: "Brooklyn, New York",
    country: "United States",
    year: 2025,
    type: "Official performance",
    publisher: "Red Bull 1520",
    videoId: "OhkqYbrv7_k",
    description: "Asake and Wizkid perform MMS live at the Brooklyn Red Bull Symphonic concert.",
  },
  {
    id: "in-god-we-trust-2026",
    title: "In God We Trust: Asake Documentary",
    venue: "Documentary / behind the scenes",
    city: "London",
    country: "United Kingdom",
    year: 2026,
    type: "Documentary",
    publisher: "Asake",
    videoId: "Y1wt7ww7SUg",
    description: "The official documentary exploring Asake's creative journey and the road to his O2 Arena performance.",
  },
];

export const albums = [
  { title: "Mr. Money With the Vibe", year: 2022, tracks: ["Terminator","Peace Be Unto You","Sungba (Remix)","Organise","Joha"], url: "https://music.apple.com/us/artist/asake/1436064480" },
  { title: "Work of Art", year: 2023, tracks: ["Amapiano","Lonely at the Top","Basquiat","Remember","2:30"], url: "https://music.apple.com/us/artist/asake/1436064480" },
  { title: "Lungu Boy", year: 2024, tracks: ["MMS","Wave","Active","Fuji Vibe"], url: "https://music.apple.com/us/album/lungu-boy/1760853689" },
  { title: "M$NEY", year: 2026, tracks: ["Gratitude","Rora","Forgiveness","MCBH"], url: "https://music.apple.com/us/artist/asake/1436064480" },
] as const;
