export type ShowMilestone = {
  date: string;
  venue: string;
  city: string;
  country: string;
  tour: string;
  note: string;
  source: string;
  videoId?: string;
};

export const showMilestones: ShowMilestone[] = [
  {
    date: "2023-08-20",
    venue: "The O2 Arena",
    city: "London",
    country: "United Kingdom",
    tour: "2023 headline show",
    note: "A landmark London arena performance in the Work of Art era.",
    source: "https://www.theo2.co.uk/events/detail/asake",
    videoId: "_QowBZ34NOg",
  },
  {
    date: "2023-09-08",
    venue: "Barclays Center",
    city: "Brooklyn, New York",
    country: "United States",
    tour: "Work of Art Tour",
    note: "The Brooklyn arena date documented by the venue.",
    source: "https://www.barclayscenter.com/events/detail/asake-2023",
  },
  {
    date: "2024-08-16",
    venue: "Capital One Arena",
    city: "Washington, D.C.",
    country: "United States",
    tour: "Lungu Boy World Tour",
    note: "Washington, D.C. tour stop listed in the 2024 tour itinerary.",
    source: "https://musicinafrica.net/magazine/asake-releases-third-lp-lungu-boy/",
  },
  {
    date: "2024-08-30",
    venue: "Madison Square Garden",
    city: "New York",
    country: "United States",
    tour: "Lungu Boy World Tour",
    note: "New York stop on the Lungu Boy tour.",
    source: "https://musicinafrica.net/magazine/asake-releases-third-lp-lungu-boy/",
  },
  {
    date: "2024-09-21",
    venue: "The O2 Arena",
    city: "London",
    country: "United Kingdom",
    tour: "Lungu Boy World Tour",
    note: "A return to London's O2 Arena for the Lungu Boy World Tour.",
    source: "https://www.theo2.co.uk/events/detail/asake-2024",
  },
  {
    date: "2025-11-08",
    venue: "Kings Theatre",
    city: "Brooklyn, New York",
    country: "United States",
    tour: "Red Bull Symphonic",
    note: "A one-night orchestral performance conducted by Glenn Alexander II.",
    source: "https://www.redbull.com/us-en/events/symphonic-nyc-asake",
    videoId: "lIp-OwMozKI",
  },
  {
    date: "2026-08-26",
    venue: "Barclays Center",
    city: "Brooklyn, New York",
    country: "United States",
    tour: "In God We Trust Tour",
    note: "Brooklyn stop with Uncle Waffles, listed by Barclays Center.",
    source: "https://www.barclayscenter.com/events/detail/asake-2026",
  },
];
