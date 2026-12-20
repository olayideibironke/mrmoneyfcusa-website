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
export const chartEntries: ChartEntry[] = [];
