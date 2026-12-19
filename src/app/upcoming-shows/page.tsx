import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Upcoming Asake Shows | MR. MONEY FC USA",
  description: "Fan-curated upcoming Asake performances with source links and clearly identified event dates.",
};

export const dynamic = "force-dynamic";

type UpcomingShow = {
  date: string;
  title: string;
  venue: string;
  city: string;
  country: string;
  startTime: string;
  sourceUrl: string;
  sourceLabel: string;
};

const upcomingShows: UpcomingShow[] = [
  {
    date: "2026-12-20",
    title: "Future Fest '26: Asake & The Symphony",
    venue: "Oasis Ground, Coastal Road",
    city: "Victoria Island, Lagos",
    country: "Nigeria",
    startTime: "7:30 PM West Africa Time (as advertised)",
    sourceUrl: "https://cokeaccess.ng/e/future-fest-asake",
    sourceLabel: "CHECK EVENT DETAILS",
  },
];

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(value + "T12:00:00Z"));
}

export default function UpcomingShowsPage() {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const upcoming = upcomingShows.filter(show => show.date >= today).sort((a,b)=>a.date.localeCompare(b.date));
  return <main id="main-content" className="min-h-screen bg-[#10100f] text-[#f4f0e7]">
    <header className="border-b border-white/15 px-6 py-8 md:px-12"><div className="mx-auto flex max-w-[1300px] flex-wrap items-center justify-between gap-5">
      <Link href="/" className="text-xl font-black tracking-[-.05em]">MR. MONEY <span className="text-[#bda786]">FC USA.</span></Link>
      <Link href="/show-history" className="text-xs font-bold tracking-[.15em] text-[#bda786]">PAST PERFORMANCES</Link>
    </div></header>
    <div className="mx-auto max-w-[1300px] px-6 pb-28 pt-20 md:px-12">
      <p className="text-xs font-bold tracking-[.24em] text-[#bda786]">THE LIVE CALENDAR / UPCOMING</p>
      <h1 className="mt-7 text-[clamp(3.1rem,8vw,7.5rem)] font-black leading-[.95] tracking-[-.075em]">THE NEXT <span className="text-[#bda786]">STAGE.</span></h1>
      <p className="mt-8 max-w-3xl text-base leading-8 text-[#c2b9ac]">A carefully curated list of upcoming performances. Listings remain visible through the advertised event date and are removed from the upcoming calendar the following day. Listings are based on published event information, not a guarantee of an artist appearance or ticket availability. Check the organizer for schedule changes and tickets.</p>
      <div className="mt-14 border-t border-white/20">
        {upcoming.length ? upcoming.map(show => <article key={show.date+show.title} className="grid gap-6 border-b border-white/20 py-10 md:grid-cols-[210px_1fr]">
          <div><p className="text-xs font-bold tracking-[.16em] text-[#bda786]">EVENT DATE</p><p className="mt-3 text-xl font-black">{formatDate(show.date)}</p></div>
          <div><p className="text-xs font-bold tracking-[.16em] text-[#bda786]">UPCOMING PERFORMANCE</p><h2 className="mt-4 text-3xl font-black tracking-[-.04em] md:text-4xl">{show.title}</h2>
            <p className="mt-5 text-base text-[#e6d9c8]">{show.venue}</p><p className="mt-2 text-sm text-[#bcb3a6]">{show.city}, {show.country}</p><p className="mt-3 text-sm text-[#bcb3a6]">{show.startTime}</p><p className="mt-3 text-xs leading-6 text-[#a99f91]">Event details as advertised. Verify the latest status with the organizer before making plans.</p>
            <a href={show.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-12 items-center border border-[#bda786] px-6 text-xs font-bold tracking-[.12em] text-[#e5d2b4] transition hover:bg-[#bda786] hover:text-[#10100f]">{show.sourceLabel} ↗</a>
          </div>
        </article>) : <div className="border-b border-white/20 py-20"><h2 className="text-3xl font-black tracking-[-.04em]">NO UPCOMING DATES LISTED.</h2><p className="mt-5 max-w-2xl text-base leading-8 text-[#bcb3a6]">There are no future performances currently recorded in our curated calendar. This does not mean there are no shows planned. Check back for sourced announcements.</p></div>}
      </div>
      <div className="mt-12 flex flex-wrap gap-5"><Link href="/show-history" className="inline-flex min-h-12 items-center border-b border-[#bda786] text-xs font-bold tracking-[.12em] text-[#d6bc94]">EXPLORE PAST SHOWS ↗</Link><Link href="/updates?category=Tours" className="inline-flex min-h-12 items-center border-b border-white/30 text-xs font-bold tracking-[.12em] text-[#e5d2b4]">TOUR NEWS ↗</Link></div>
      <p className="mt-12 text-xs leading-6 text-[#aaa094]">Independent fan-curated listing. MR. MONEY FC USA does not organize, sell or guarantee tickets. Event information can change; the organizer is the authoritative source.</p>
    </div>
  </main>;
}
