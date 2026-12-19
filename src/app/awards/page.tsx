"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { awardEntries } from "@/lib/awards";

export default function AwardsPage() {
  const [search,setSearch] = useState("");
  const wins = awardEntries.filter(item=>item.result==="Won").length;
  const nominations = awardEntries.filter(item=>item.result==="Nominated").length;
  const [status,setStatus] = useState("All results");
  const [year,setYear] = useState("All years");
  const years = ["All years",...new Set(awardEntries.map(item=>String(item.year)))].sort((a,b)=>a==="All years"?-1:b==="All years"?1:Number(b)-Number(a));
  const filtered = useMemo(()=>awardEntries.filter(item=>{
    const haystack = [item.ceremony,item.category,item.work,String(item.year)].join(" ").toLowerCase();
    return haystack.includes(search.toLowerCase().trim()) && (status==="All results"||item.result===status) && (year==="All years"||String(item.year)===year);
  }),[search,status,year]);
  return <main id="main-content" className="min-h-screen bg-[#10100f] text-[#f4f0e7]">
    <header className="border-b border-white/15 px-6 py-8 md:px-12"><div className="mx-auto flex max-w-[1300px] flex-wrap items-center justify-between gap-5"><Link href="/" className="text-xl font-black tracking-[-.05em]">MR. MONEY <span className="text-[#bda786]">FC USA.</span></Link><Link href="/updates?category=Awards" className="text-xs font-bold tracking-[.15em] text-[#bda786]">AWARDS DISPATCH</Link></div></header>
    <div className="mx-auto max-w-[1300px] px-6 pb-28 pt-20 md:px-12">
      <p className="text-xs font-bold tracking-[.24em] text-[#bda786]">THE CULTURAL ARCHIVE / RECOGNITION</p>
      <h1 className="mt-7 text-[clamp(3.2rem,9vw,8rem)] font-black leading-[.92] tracking-[-.08em]">THE <span className="text-[#bda786]">HONORS.</span></h1>
      <p className="mt-8 max-w-3xl text-base leading-8 text-[#c2b9ac]">A growing selection of sourced award wins and nominations, not a complete career total. Every entry links to supporting information. Nominations are never presented as wins, and future ceremony results remain undecided.</p>
      <nav aria-label="Explore the Asake archive" className="mt-9 flex flex-wrap gap-4 text-xs font-bold tracking-[.12em]"><Link href="/updates?category=Awards" className="border-b border-[#bda786] py-3 text-[#d6bc94]">AWARDS NEWS ↗</Link><Link href="/show-history" className="border-b border-white/30 py-3 text-[#e5d2b4]">LIVE HISTORY ↗</Link><Link href="/upcoming-shows" className="border-b border-white/30 py-3 text-[#e5d2b4]">UPCOMING SHOWS ↗</Link></nav>
      <div className="mt-12 grid gap-4 sm:grid-cols-3" aria-label="Documented awards overview">
        <div className="border border-white/20 p-6"><p className="text-4xl font-black text-[#f4f0e7]">{awardEntries.length}</p><p className="mt-3 text-xs font-bold tracking-[.12em] text-[#bda786]">DOCUMENTED ENTRIES</p></div>
        <div className="border border-white/20 p-6"><p className="text-4xl font-black text-[#f4f0e7]">{wins}</p><p className="mt-3 text-xs font-bold tracking-[.12em] text-[#bda786]">DOCUMENTED WINS</p></div>
        <div className="border border-white/20 p-6"><p className="text-4xl font-black text-[#f4f0e7]">{nominations}</p><p className="mt-3 text-xs font-bold tracking-[.12em] text-[#bda786]">NOMINATION ENTRIES</p></div>
      </div>
      <div className="mt-10 grid gap-4 border-y border-white/20 py-7 md:grid-cols-[2fr_1fr_1fr]">
        <div><label htmlFor="award-search" className="mb-3 block text-xs font-bold tracking-[.12em] text-[#bda786]">SEARCH AWARD OR SONG</label><input id="award-search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Grammy, MOBO, MMS..." className="w-full border border-white/25 bg-[#1c1a17] px-5 py-4 text-white outline-none placeholder:text-[#8c8378] focus:border-[#bda786]"/></div>
        <div><label htmlFor="award-result" className="mb-3 block text-xs font-bold tracking-[.12em] text-[#bda786]">RESULT</label><select id="award-result" value={status} onChange={e=>setStatus(e.target.value)} className="w-full border border-white/25 bg-[#1c1a17] px-5 py-4 text-white">{["All results","Won","Nominated"].map(v=><option key={v}>{v}</option>)}</select></div>
        <div><label htmlFor="award-year" className="mb-3 block text-xs font-bold tracking-[.12em] text-[#bda786]">YEAR</label><select id="award-year" value={year} onChange={e=>setYear(e.target.value)} className="w-full border border-white/25 bg-[#1c1a17] px-5 py-4 text-white">{years.map(v=><option key={v}>{v}</option>)}</select></div>
      </div>
      <p role="status" className="mt-8 text-xs font-bold tracking-[.14em] text-[#bda786]">{filtered.length} DOCUMENTED {filtered.length===1?"ENTRY":"ENTRIES"}</p>
      <div className="mt-7 divide-y divide-white/20 border-t border-white/20">{filtered.map((item,i)=><article key={item.year+item.ceremony+item.category+item.work+i} className="grid gap-5 py-9 md:grid-cols-[140px_1fr]">
        <p className="text-xl font-black text-[#bda786]">{item.year}</p>
        <div><div className="flex flex-wrap items-center gap-4"><h2 className="text-2xl font-black tracking-[-.04em]">{item.ceremony}</h2><span className={`border px-3 py-1 text-[11px] font-bold tracking-[.12em] ${item.result==="Won"?"border-[#bda786] text-[#e4c79d]":"border-white/25 text-[#bbb2a5]"}`}>{item.result.toUpperCase()}</span></div><p className="mt-3 text-base text-[#e8dfd1]">{item.category}</p><p className="mt-2 text-sm text-[#bcb3a6]">{item.work}</p><a href={item.source} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-xs font-bold tracking-[.1em] text-[#d6bc94] underline">VERIFY SOURCE ↗</a></div>
      </article>)}{filtered.length===0&&<div className="py-16"><h2 className="text-2xl font-black">NO MATCHING AWARDS.</h2><button type="button" onClick={()=>{setSearch("");setStatus("All results");setYear("All years");}} className="mt-6 border border-[#bda786] px-5 py-3 text-xs font-bold text-[#d6bc94]">CLEAR FILTERS</button></div>}</div>
      <p className="mt-10 text-sm leading-7 text-[#aaa094]">This is a growing selection of sourced entries, not a claim to be a complete award history. Awards with future ceremony dates remain nominations until results are officially announced.</p>
    </div><footer className="border-t border-white/15 px-6 py-10 text-xs text-[#aaa094] md:px-12">MR. MONEY FC USA is an independent fan community, not affiliated with Asake or his management.</footer>
  </main>;
}
