"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import YouTubePlayer from "@/components/youtube-player";
import { albums, archiveVideos } from "@/lib/archive";

export default function ArchivePage() {
  const [search, setSearch] = useState("");
  const [venue, setVenue] = useState("All venues");
  const [year, setYear] = useState("All years");
  const [selected, setSelected] = useState(archiveVideos[0].id);
  const [tab, setTab] = useState<"performances" | "music">("performances");
  const venues = ["All venues", ...new Set(archiveVideos.map(item => item.venue))];
  const years = ["All years", ...new Set(archiveVideos.map(item => String(item.year)).sort().reverse())];
  const matches = useMemo(() => archiveVideos.filter(item => {
    const text = [item.title,item.venue,item.city,item.country,item.publisher,item.description,String(item.year)].join(" ").toLowerCase();
    return text.includes(search.trim().toLowerCase()) && (venue === "All venues" || item.venue === venue) && (year === "All years" || String(item.year) === year);
  }), [search,venue,year]);
  const current = matches.find(item => item.id === selected) ?? matches[0];

  return <main id="main-content" className="min-h-screen bg-[#10100f] text-[#f4f0e7]">
    <header className="border-b border-white/15 px-6 py-8 md:px-12"><div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-5">
      <Link href="/" className="text-xl font-black tracking-[-.05em]">MR. MONEY <span className="text-[#bda786]">FC USA.</span></Link>
      <Link href="/updates" className="text-xs font-bold tracking-[.15em] text-[#bda786]">THE DISPATCH</Link>
    </div></header>
    <div className="mx-auto max-w-[1440px] px-6 pb-28 pt-20 md:px-12">
      <p className="text-xs font-bold tracking-[.24em] text-[#bda786]">THE CULTURAL ARCHIVE / 001</p>
      <h1 className="mt-7 text-[clamp(3.3rem,9vw,8rem)] font-black leading-[.92] tracking-[-.08em]">THE <span className="text-[#bda786]">STAGE.</span><br />THE SOUND.</h1>
      <p className="mt-9 max-w-3xl text-base leading-8 text-[#c2b9ac]">Find a show by venue, city or year. Explore the albums and songs that shaped the journey. Watch available performances right here through YouTube.</p>
      <Link href="/show-history" className="mt-8 inline-flex min-h-12 items-center border-b border-[#bda786] text-xs font-bold tracking-[.13em] text-[#d6bc94]">EXPLORE DOCUMENTED ARENAS & TOUR HISTORY ↗</Link>
      <div className="mt-14 flex flex-wrap gap-3 border-y border-white/20 py-6" role="group" aria-label="Archive section">
        {(["performances","music"] as const).map(item => <button key={item} type="button" onClick={()=>setTab(item)} aria-pressed={tab===item} className={`border px-6 py-4 text-xs font-bold tracking-[.14em] transition active:scale-[.98] ${tab===item?"border-[#bda786] bg-[#bda786] text-[#10100f]":"border-white/20 text-[#c6bdae] hover:border-[#bda786]"}`}>{item==="performances"?"ARENAS & PERFORMANCES":"ALBUMS & SONGS"}</button>)}
      </div>
      {tab==="performances" ? <section aria-label="Search live performances" className="pt-10">
        <div className="grid gap-4 lg:grid-cols-[2fr_1fr_1fr]">
          <div><label htmlFor="show-search" className="mb-3 block text-xs font-bold tracking-[.12em] text-[#bda786]">SEARCH PERFORMANCE OR CITY</label>
            <input id="show-search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Try London, O2, Tiny Desk, 2023..." className="w-full border border-white/25 bg-[#1c1a17] px-5 py-4 text-base text-white outline-none placeholder:text-[#8c8378] focus:border-[#bda786]" /></div>
          <div><label htmlFor="venue-filter" className="mb-3 block text-xs font-bold tracking-[.12em] text-[#bda786]">VENUE</label>
            <select id="venue-filter" value={venue} onChange={e=>setVenue(e.target.value)} className="w-full border border-white/25 bg-[#1c1a17] px-5 py-4 text-base text-white focus:border-[#bda786]">{venues.map(item=><option key={item}>{item}</option>)}</select></div>
          <div><label htmlFor="year-filter" className="mb-3 block text-xs font-bold tracking-[.12em] text-[#bda786]">YEAR</label>
            <select id="year-filter" value={year} onChange={e=>setYear(e.target.value)} className="w-full border border-white/25 bg-[#1c1a17] px-5 py-4 text-base text-white focus:border-[#bda786]">{years.map(item=><option key={item}>{item}</option>)}</select></div>
        </div>
        <p role="status" className="mt-7 text-xs tracking-[.12em] text-[#a99d8c]">{matches.length} VERIFIED VIDEO {matches.length===1?"LINK":"LINKS"} AVAILABLE</p>
        {matches.length===0 ? <div className="mt-10 border-y border-white/20 py-16"><h2 className="text-2xl font-black">NO MATCHES YET.</h2><p className="mt-4 text-sm text-[#bcb3a6]">Try another venue, city or year. We only list performances with a verified YouTube link.</p><button type="button" onClick={()=>{setSearch("");setVenue("All venues");setYear("All years");}} className="mt-6 border border-[#bda786] px-5 py-3 text-xs font-bold text-[#e5d2b4]">CLEAR FILTERS</button></div> : <div className="mt-10 grid gap-10 xl:grid-cols-[minmax(0,1.6fr)_minmax(280px,.8fr)]">
          <div className="min-w-0"><div className="mb-6 flex flex-wrap items-center justify-between gap-3"><p className="text-xs font-bold tracking-[.18em] text-[#bda786]">NOW SHOWING / {current.type.toUpperCase()}</p><p className="text-xs text-[#bcb3a6]">{current.year} · {current.city}</p></div>
            <YouTubePlayer key={current.videoId} videoId={current.videoId} title={current.title} />
            <h2 className="mt-7 text-3xl font-black tracking-[-.05em]">{current.title}</h2>
            <p className="mt-3 text-sm leading-7 text-[#bcb3a6]">{current.description}</p>
            <p className="mt-3 text-xs text-[#a99d8c]">Uploaded by {current.publisher}. Video availability and embedding are controlled by YouTube and the uploader.</p>
            <a href={`https://www.youtube.com/watch?v=${current.videoId}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-xs font-bold tracking-[.12em] text-[#d6bc94] underline">WATCH ORIGINAL ON YOUTUBE ↗</a>
          </div>
          <div className="min-w-0"><p className="border-b border-white/20 pb-5 text-xs font-bold tracking-[.18em] text-[#bda786]">CHOOSE A PERFORMANCE</p>
            <div className="divide-y divide-white/15">{matches.map(item=><button type="button" key={item.id} onClick={()=>setSelected(item.id)} aria-pressed={current.id===item.id} className={`w-full px-4 py-6 text-left transition active:scale-[.99] ${current.id===item.id?"bg-[#29241d]":"hover:bg-white/5"}`}>
              <span className="block text-xs font-bold tracking-[.12em] text-[#bda786]">{item.year} / {item.type.toUpperCase()}</span>
              <span className="mt-3 block text-xl font-black tracking-[-.035em]">{item.title}</span>
              <span className="mt-2 block text-sm text-[#bcb3a6]">{item.venue} · {item.city}</span>
              <span className="mt-3 block text-xs text-[#d6bc94]">{current.id===item.id?"NOW SELECTED":"SELECT TO WATCH →"}</span>
            </button>)}</div>
          </div>
        </div>}
      </section> : <section aria-label="Asake discography" className="pt-10">
        <p className="mb-8 max-w-2xl text-sm leading-7 text-[#bcb3a6]">A curated overview of the studio albums and selected songs. Open the music catalog for full tracklists and official listening options.</p>
        <div className="grid gap-5 md:grid-cols-2">{albums.map((album,index)=><article key={album.title} className="border border-white/20 p-7 md:p-9">
          <p className="text-xs font-bold tracking-[.2em] text-[#bda786]">0{index+1} / STUDIO ALBUM / {album.year}</p>
          <h2 className="mt-6 text-3xl font-black tracking-[-.055em] md:text-4xl">{album.title}</h2>
          <p className="mt-7 text-xs font-bold tracking-[.12em] text-[#bda786]">SELECTED SONGS</p>
          <p className="mt-3 text-sm leading-8 text-[#c2b9ac]">{album.tracks.join(" · ")}</p>
          <a href={album.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-block border-b border-[#bda786] pb-2 text-xs font-bold tracking-[.12em] text-[#e5d2b4]">EXPLORE OFFICIAL RELEASES ↗</a>
        </article>)}</div>
      </section>}
    </div>
    <footer className="border-t border-white/15 px-6 py-10 text-xs leading-6 text-[#aaa094] md:px-12">MR. MONEY FC USA is an independent, unofficial fan community. Videos remain hosted by their original YouTube uploaders. We do not host or redistribute concert footage.</footer>
  </main>;
}
