import type { Metadata } from "next";
import Link from "next/link";
import YouTubePlayer from "@/components/youtube-player";
import { getAsakeNewsFeed } from "@/lib/asake-news";
import { isValidYouTubeId, updates, updateCategories } from "@/lib/updates";

export const metadata: Metadata = {
  title: "The Dispatch | Asake Music, Awards, Tours & News | MR. MONEY FC USA",
  description: "Independent fan-curated updates about Asake's music, awards, tours and career, with verified YouTube video embeds.",
};

export const dynamic = "force-dynamic";

export default async function UpdatesPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const newsFeed = await getAsakeNewsFeed();
  const headlines = newsFeed.headlines;
  const selected = updateCategories.find(item => item === category) ?? "All";
  const filtered = updates.filter(item => selected === "All" || item.category === selected);
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const lagosEventHasPassed = today > "2026-12-20";

  return (
    <main id="main-content" className="min-h-screen bg-[#10100f] text-[#f4f0e7]">
      <header className="border-b border-white/15 px-6 py-8 md:px-12">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-5">
          <Link href="/" className="text-xl font-black tracking-[-.05em]">MR. MONEY <span className="text-[#bda786]">FC USA.</span></Link>
          <Link href="/" className="text-xs font-bold tracking-[.15em] text-[#bda786]">← THE MOVEMENT</Link>
        </div>
      </header>
      <section className="mx-auto max-w-[1440px] px-6 pb-12 pt-24 md:px-12">
        <p className="text-xs font-bold tracking-[.24em] text-[#bda786]">THE EDITORIAL / 001</p>
        <h1 className="mt-7 text-[clamp(4rem,10vw,10rem)] font-black leading-[.9] tracking-[-.08em]">THE<br /><span className="text-[#bda786]">DISPATCH.</span></h1>
        <p className="mt-9 max-w-2xl text-lg leading-8 text-[#c2b9ac]">Music. Awards. Tours. The moments worth remembering. An independent fan-curated home for updates and official video links.</p>
      </section>
      <section className="mx-auto max-w-[1440px] px-6 pb-32 md:px-12" aria-label="Latest updates">
        <Link href="/archive" className="mb-8 inline-flex min-h-14 items-center border border-[#bda786] px-7 text-xs font-bold tracking-[.13em] text-[#e5d2b4] transition hover:bg-[#bda786] hover:text-[#10100f]">EXPLORE ARENAS, LIVE SHOWS & ALBUMS ↗</Link>
        <div className="mb-8 flex flex-wrap gap-4"><Link href="/upcoming-shows" className="inline-flex min-h-12 items-center border border-[#bda786] px-6 text-xs font-bold tracking-[.12em] text-[#e5d2b4] hover:bg-[#bda786] hover:text-[#10100f]">UPCOMING SHOWS ↗</Link><Link href="/awards" className="inline-flex min-h-12 items-center border border-[#bda786] px-6 text-xs font-bold tracking-[.12em] text-[#e5d2b4] hover:bg-[#bda786] hover:text-[#10100f]">EXPLORE THE AWARDS ARCHIVE ↗</Link><Link href="/show-history" className="inline-flex min-h-12 items-center border border-white/25 px-6 text-xs font-bold tracking-[.12em] text-[#e5d2b4] hover:border-[#bda786]">EXPLORE TOUR HISTORY ↗</Link></div>
        <section aria-labelledby="asake-live-headlines" className="mb-12 border-y border-[#bda786]/35 py-9">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div><p className="text-[10px] font-bold tracking-[.2em] text-[#bda786]">PUBLIC NEWS FEED / AUTOMATICALLY REFRESHED</p><h2 id="asake-live-headlines" className="mt-3 text-3xl font-black tracking-[-.055em]">LATEST ASAKE HEADLINES.</h2></div>
            <p className="text-xs text-[#c2b9ac]">Checks for updates hourly. External reporting, not official announcements.</p>
          </div>
          <p className="mb-6 text-xs text-[#aaa094]" role="status">{newsFeed.available ? `Public feed checked ${new Date(newsFeed.checkedAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" })} UTC` : "Public feed temporarily unavailable. Curated stories remain available below."}</p>
          {headlines.length ? <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {headlines.map(story => <article key={story.url} className="border border-white/15 p-5">
              <p className="text-[10px] uppercase tracking-[.13em] text-[#bda786]">{story.source} · {new Date(story.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}</p>
              <h3 className="mt-4 text-lg font-bold leading-7"><a href={story.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#d6bc94]">{story.title} ↗</a></h3>
            </article>)}
          </div> : <p className="text-sm leading-7 text-[#c2b9ac]">{newsFeed.available ? "No recent Asake headlines matched our source and date checks. Explore our curated dispatches below." : "Automatic headlines are temporarily unavailable. Explore our curated dispatches below."}</p>}
          <p className="mt-6 text-xs leading-6 text-[#aaa094]">Headlines are supplied by third-party publishers via Google News. Follow each link to the original coverage. MR. MONEY FC USA does not independently verify every headline.</p>
        </section>
        <nav aria-label="Filter updates" className="flex flex-wrap gap-3 border-y border-white/20 py-7">
          {updateCategories.map(item => <Link key={item} href={item === "All" ? "/updates" : `/updates?category=${encodeURIComponent(item)}`} aria-current={item === selected ? "page" : undefined} className={`border px-5 py-3 text-[11px] font-bold tracking-[.12em] transition ${item === selected ? "border-[#bda786] bg-[#bda786] text-[#10100f]" : "border-white/20 text-[#c6bdae] hover:border-[#bda786]"}`}>{item.toUpperCase()}</Link>)}
        </nav>
        {filtered.length === 0 ? (
          <div className="border-b border-white/15 py-28 text-center">
            <p className="text-xs font-bold tracking-[.22em] text-[#bda786]">THE STORY CONTINUES</p>
            <h2 className="mt-6 text-3xl font-black tracking-[-.05em] md:text-5xl">NO STORIES IN THIS CATEGORY.</h2>
            <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#bcb3a6]"><Link href="/updates" className="underline">Browse all updates</Link></p>
          </div>
        ) : (
          <div className="grid gap-12 py-14 lg:grid-cols-2">
            {filtered.map(item => <article key={item.slug} className={`border-b border-white/15 pb-12 ${item.slug === "asake-in-god-we-trust-documentary" ? "lg:col-span-2" : ""}`}>
              {item.slug === "asake-in-god-we-trust-documentary" && <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-[#bda786]/40 py-5"><p className="text-xs font-bold tracking-[.2em] text-[#bda786]">THE FIRST DISPATCH / FEATURE FILM</p><p className="text-xs tracking-[.12em] text-[#c2b9ac]">OFFICIAL ASAKE DOCUMENTARY · 68 MIN</p></div>}
              <p className="text-[10px] font-bold tracking-[.2em] text-[#bda786]">{item.category.toUpperCase()} / {item.slug === "asake-money-in-lagos-december-2026" ? (lagosEventHasPassed ? "DEC 20, 2026 / PAST EVENT" : "DEC 20, 2026 / UPCOMING") : item.publishedAt}</p>
              <h2 className={`mt-5 font-black tracking-[-.055em] ${item.slug === "asake-in-god-we-trust-documentary" ? "max-w-5xl text-[clamp(2.5rem,6vw,6rem)] leading-[1.02]" : "text-3xl"}`}>{item.title}</h2>
              <p className="my-8 max-w-3xl text-base leading-8 text-[#bcb3a6]">{item.slug === "asake-money-in-lagos-december-2026" && lagosEventHasPassed ? "Future Fest ’26 was advertised for December 20, 2026 in Victoria Island, Lagos. This listing is now historical. The organizer’s page remains linked for reference; it does not establish whether the performance took place as scheduled." : item.summary}</p>
              {item.youtubeId && isValidYouTubeId(item.youtubeId) && <YouTubePlayer videoId={item.youtubeId} title={item.title} />}
              {item.sourceUrl && item.sourceUrl.startsWith("https://") && <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-xs font-bold tracking-[.12em] text-[#d6bc94] underline">{item.sourceLabel ?? "VIEW SOURCE"} ↗</a>}
            </article>)}
          </div>
        )}
      </section>
      <footer className="border-t border-white/15 px-6 py-10 text-xs leading-6 text-[#aaa094] md:px-12">MR. MONEY FC USA is an independent fan community, not affiliated with or endorsed by Asake or his management. Embedded videos remain hosted by YouTube.</footer>
    </main>
  );
}
