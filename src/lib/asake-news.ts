/**
 * Public headline feed. No API key, paid service, or article republication.
 * Google News RSS is a third-party source and may change or become unavailable.
 */
export type AsakeHeadline = {
  title: string;
  url: string;
  source: string;
  publishedAt: string;
};

export type AsakeNewsFeed = { headlines: AsakeHeadline[]; checkedAt: string; available: boolean };

const RSS_URL = "https://news.google.com/rss/search?q=Asake%20singer&hl=en-US&gl=US&ceid=US%3Aen";

function decodeEntities(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&#(x[0-9a-f]+|[0-9]+);/gi, (_, code: string) => {
      const point = code.toLowerCase().startsWith("x") ? parseInt(code.slice(1), 16) : parseInt(code, 10);
      return point > 0 && point <= 0x10ffff && !(point >= 0xd800 && point <= 0xdfff) ? String.fromCodePoint(point) : "";
    })
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
}

function field(item: string, name: string): string {
  const match = item.match(new RegExp("<" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)<\\/" + name + ">", "i"));
  return match ? decodeEntities(match[1]).replace(/<[^>]*>/g, "").trim() : "";
}

export async function getAsakeNewsFeed(): Promise<AsakeNewsFeed> {
  const checkedAt = new Date().toISOString();
  try {
    const response = await fetch(RSS_URL, {
      next: { revalidate: 3600 },
      headers: { Accept: "application/rss+xml, application/xml;q=0.9" },
      signal: AbortSignal.timeout(6000),
    });
    if (!response.ok) return { headlines: [], checkedAt, available: false };
    const xml = await response.text();
    if (xml.length > 500_000 || !xml.includes("<rss")) return { headlines: [], checkedAt, available: false };
    const results: AsakeHeadline[] = [];
    const seen = new Set<string>();
    for (const match of xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)) {
      const item = match[1];
      const title = field(item, "title");
      const source = field(item, "source") || "Google News";
      const url = field(item, "link");
      const publishedAt = field(item, "pubDate");
      const timestamp = Date.parse(publishedAt);
      if (!title || title.length > 240 || !/\basake\b/i.test(title)) continue;
      if (!Number.isFinite(timestamp) || timestamp > Date.now() + 86400000 || timestamp < Date.now() - 90 * 86400000) continue;
      try {
        const link = new URL(url);
        if (link.protocol !== "https:" || !["news.google.com", "www.google.com"].includes(link.hostname)) continue;
      } catch { continue; }
      const key = title.toLowerCase().replace(/\s+/g, " ");
      if (seen.has(key)) continue;
      seen.add(key);
      results.push({ title, url, source, publishedAt: new Date(timestamp).toISOString() });
      if (results.length === 6) break;
    }
    return { headlines: results, checkedAt, available: true };
  } catch {
    // News availability must never interrupt the existing editorial page.
    return { headlines: [], checkedAt, available: false };
  }
}
