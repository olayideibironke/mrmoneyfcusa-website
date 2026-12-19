"use client";

import Link from "next/link";
import { useState } from "react";
import { showMilestones } from "@/lib/show-history";

export default function ShowHistoryPage() {
  const [query,setQuery] = useState("");
  const [country,setCountry] = useState("All countries");
  const [year,setYear] = useState("All years");
  const countries = ["All countries",...new Set(showMilestones.map(item=>item.country))];
  const years = ["All years",...new Set(showMilestones.map(item=>item.date.slice(0,4)))].sort((a,b)=>a==="All years"?-1:b==="All years"?1:b.localeCompare(a));
  const filtered = showMilestones.filter(item=>{
    const text = [item.venue,item.city,item.country,item.tour,item.date,item.note].join(" ").toLowerCase();
    return text.includes(query.trim().toLowerCase()) && (country==="All countries"||item.country===country) && (year==="All years"||item.date.startsWith(year));
  });
  return <main id="main-content" className="min-h-screen bg-[#10100f] text-[#f4f0e7]">
    <header className="border-b border-white/15 px-6 py-8 md:px-12"><div className="mx-auto flex max-w-[1300px] flex-wrap items-center justify-between gap-5">
      <Link href="/" className="text-xl font-black tracking-[-.05em]">MR. MONEY <span className="text-[#bda786]">FC USA.</span></Link>
      <nav aria-label="Live show navigation" className="flex flex-wrap gap-5"><Link href="/upcoming-shows" className="text-xs font-bold tracking-[.15em] text-[#bda786]">UPCOMING SHOWS</Link><Link href="/archive" className="text-xs font-bold tracking-[.15em] text-[#bda786]">WATCH PERFORMANCES</Link></nav>
    </div></header>
    <div className="mx-auto max-w-[1300px] px-6 pb-28 pt-20 md:px-12">
      <p className="text-xs font-bold tracking-[.24em] text-[#bda786]">THE ARCHIVE / LIVE HISTORY</p>
      <h1 className="mt-7 text-[clamp(3rem,8vw,7rem)] font-black leading-[.95] tracking-[-.07em]">THE ROAD <span className="text-[#bda786]">TO THE WORLD.</span></h1>
      <p className="mt-8 max-w-3xl text-base leading-8 text-[#c2b9ac]">A growing record of documented arena and venue milestones. Each entry links to its source, and available recordings open directly on YouTube. Looking for a future concert? Visit the upcoming-shows calendar.</p>
      <div className="mt-14 grid gap-4 border-y border-white/20 py-7 md:grid-cols-[2fr_1fr_1fr]">
        <div><label htmlFor="history-search" className="mb-3 block text-xs font-bold tracking-[.12em] text-[#bda786]">SEARCH VENUE, CITY, TOUR OR YEAR</label><input id="history-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="London, Brooklyn, Lungu Boy, 2024..." className="w-full border border-white/25 bg-[#1c1a17] px-5 py-4 text-base text-white outline-none placeholder:text-[#8c8378] focus:border-[#bda786]"/></div>
        <div><label htmlFor="history-country" className="mb-3 block text-xs font-bold tracking-[.12em] text-[#bda786]">COUNTRY</label><select id="history-country" value={country} onChange={e=>setCountry(e.target.value)} className="w-full border border-white/25 bg-[#1c1a17] px-5 py-4 text-base text-white focus:border-[#bda786]">{countries.map(item=><option key={item}>{item}</option>)}</select></div>
        <div><label htmlFor="history-year" className="mb-3 block text-xs font-bold tracking-[.12em] text-[#bda786]">YEAR</label><select id="history-year" value={year} onChange={e=>setYear(e.target.value)} className="w-full border border-white/25 bg-[#1c1a17] px-5 py-4 text-base text-white focus:border-[#bda786]">{years.map(item=><option key={item}>{item}</option>)}</select></div>
      </div>
      <p role="status" className="mt-8 text-xs font-bold tracking-[.14em] text-[#bda786]">{filtered.length} DOCUMENTED {filtered.length===1?"MILESTONE":"MILESTONES"}</p>
      <div className="mt-7 divide-y divide-white/20 border-t border-white/20">
        {filtered.map(item=><article key={item.date+item.venue} className="grid gap-5 py-9 md:grid-cols-[180px_1fr]">
          <p className="text-sm font-bold tracking-[.1em] text-[#bda786]">{item.date}</p>
          <div><h2 className="text-3xl font-black tracking-[-.045em]">{item.venue}</h2><p className="mt-3 text-sm text-[#c2b9ac]">{item.city}, {item.country} · {item.tour}</p><p className="mt-5 max-w-3xl text-sm leading-7 text-[#bcb3a6]">{item.note}</p>
            <div className="mt-6 flex flex-wrap gap-6 text-xs font-bold tracking-[.1em]">
              <a href={item.source} target="_blank" rel="noopener noreferrer" className="text-[#d6bc94] underline">VERIFY EVENT ↗</a>
              {item.videoId ? <a href={`https://www.youtube.com/watch?v=${item.videoId}`} target="_blank" rel="noopener noreferrer" className="text-[#f4f0e7] underline">WATCH VERIFIED VIDEO ON YOUTUBE ↗</a> : <span className="text-[#8f867b]">NO VERIFIED EMBED LISTED YET</span>}
            </div>
          </div>
        </article>)}
        {filtered.length===0 && <div className="py-16"><h2 className="text-2xl font-black">NO MATCHING SHOWS YET.</h2><p className="mt-3 text-sm text-[#bcb3a6]">Try another city, venue or year. The historical archive is still growing.</p><button type="button" onClick={()=>{setQuery("");setCountry("All countries");setYear("All years");}} className="mt-6 border border-[#bda786] px-5 py-3 text-xs font-bold text-[#d6bc94]">CLEAR FILTERS</button></div>}
      </div>
    </div>
    <footer className="border-t border-white/15 px-6 py-10 text-xs leading-6 text-[#aaa094] md:px-12">Independent fan-curated historical archive. Venue listings are not announcements of upcoming events. Source links identify documented dates.</footer>
  </main>;
}
