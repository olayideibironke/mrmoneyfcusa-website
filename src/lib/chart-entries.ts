export type ChartEntry = {
  id: string;
  work: string;
  kind: "Song" | "Album";
  market: "Nigeria" | "United States" | "United Kingdom" | "Global";
  chart: string;
  peak: number;
  weeksAtOne?: number;
  totalWeeks?: number;
  currentPosition?: number;
  observedAt?: string;
  sourceUrl: string;
  sourceName: string;
  verifiedAt: string;
};

/**
 * Evidence-first chart register.
 * Only add entries after confirming a public, dated chart record.
 * Do not equate Apple Music charts, Billboard charts, Official Charts,
 * and streaming rankings. Missing weeks/current positions stay unknown.
 */
export const chartEntries: ChartEntry[] = [
  { id:"uk-albums-mr-money", work:"Mr Money With The Vibe", kind:"Album", market:"United Kingdom", chart:"Official Albums Chart", peak:22, weeksAtOne:0, totalWeeks:9, sourceUrl:"https://www.officialcharts.com/artist/62219/asake/", sourceName:"Official Charts Company", verifiedAt:"2026-12-20" },
  { id:"uk-albums-work-of-art", work:"Work Of Art", kind:"Album", market:"United Kingdom", chart:"Official Albums Chart", peak:20, weeksAtOne:0, totalWeeks:8, sourceUrl:"https://www.officialcharts.com/albums/asake-work-of-art/", sourceName:"Official Charts Company", verifiedAt:"2026-12-20" },
  { id:"uk-albums-lungu-boy", work:"Lungu Boy", kind:"Album", market:"United Kingdom", chart:"Official Albums Chart", peak:15, weeksAtOne:0, totalWeeks:4, sourceUrl:"https://www.officialcharts.com/artist/62219/asake/", sourceName:"Official Charts Company", verifiedAt:"2026-12-20" },
  { id:"uk-albums-money", work:"MONEY (M$NEY)", kind:"Album", market:"United Kingdom", chart:"Official Albums Chart", peak:27, weeksAtOne:0, totalWeeks:2, sourceUrl:"https://www.officialcharts.com/albums/asake-money/", sourceName:"Official Charts Company", verifiedAt:"2026-12-20" },
  { id:"us-billboard-mr-money", work:"Mr Money With The Vibe", kind:"Album", market:"United States", chart:"Billboard 200", peak:66, totalWeeks:3, sourceUrl:"https://www.chartvault.fm/album/38156/mr-money-with-the-vibe-asake", sourceName:"ChartVault / Billboard historical chart data", verifiedAt:"2026-12-20" },
];
