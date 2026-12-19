export type AwardEntry = {
  year: number;
  ceremony: string;
  category: string;
  work: string;
  result: "Won" | "Nominated";
  source: string;
};

export const awardEntries: AwardEntry[] = [
  { year: 2027, ceremony: "Grammy Awards", category: "Best African Music Performance", work: "Gratitude", result: "Nominated", source: "https://www.grammy.com/artists/asake/53854/" },
  { year: 2027, ceremony: "Grammy Awards", category: "Best African Music Performance", work: "Jogodo (with Wizkid)", result: "Nominated", source: "https://www.grammy.com/artists/asake/53854/" },
  { year: 2025, ceremony: "The Headies", category: "Song of the Year", work: "Lonely at the Top", result: "Won", source: "https://theheadies.com/17th-headies-nominees-winners/" },
  { year: 2025, ceremony: "Grammy Awards", category: "Best African Music Performance", work: "MMS (with Wizkid)", result: "Nominated", source: "https://www.grammy.com/artists/asake/53854/" },
  { year: 2024, ceremony: "Grammy Awards", category: "Best African Music Performance", work: "Amapiano", result: "Nominated", source: "https://www.grammy.com/artists/asake/53854/" },
  { year: 2024, ceremony: "MOBO Awards", category: "Best African Music Act", work: "Asake", result: "Won", source: "https://www.mobo.com/history/2024" },
  { year: 2023, ceremony: "The Headies", category: "Next Rated", work: "Asake", result: "Won", source: "https://musicinafrica.net/magazine/headies-2023-all-winners/" },
  { year: 2023, ceremony: "The Headies", category: "Album of the Year", work: "Mr. Money With the Vibe", result: "Won", source: "https://musicinafrica.net/magazine/headies-2023-all-winners/" },
];
