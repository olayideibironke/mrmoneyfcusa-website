"use client";

import Link from "next/link";
import { useState } from "react";
import { chartEntries } from "@/lib/chart-entries";

const markets = ["All markets", "Nigeria", "United States", "United Kingdom", "Global"] as const;

export default function ChartEntriesPage() {
  const [market, setMarket] = useState<(typeof markets)[number]>("All markets");
  const [metric, setMetric] = useState<"peak" | "weeksAtOne" | "totalWeeks">("peak");
  const entries = chartEntries.filter(entry => market === "All markets" || entry.market === market);
  const chartable = entries.filter(entry => metric === "peak" || entry[metric] !== undefined);
  const max = Math.max(1, ...chartable.map(entry => metric === "peak" ? 1 / entry.peak : entry[metric] ?? 0));

  return <main id="main-content" className="min-h-screen bg-[#10100f] text-[#f4f0e7]">
    <header className="border-b border-white/15 px-6 py-8 md:px-12"><div className="mx-auto flex max-w-[1300px] flex-wrap items-center justify-between gap-5"><Link href="/" className="text-xl font-black tracking-[-.05em]">MR. MONEY <span className="text-[#bda786]">FC USA.</span></Link><Link href="/updates" className="text-xs font-bold tracking-[.15em] text-[#bda786]">THE DISPATCH</Link></div></header>
    <div className="mx-auto max-w-[1300px] px-6 pb-28 pt-20 md:px-12">
      <p className="text-xs font-bold tracking-[.24em] text-[#bda786]">THE CULTURAL ARCHIVE / CHART HISTORY</p>
      <h1 className="mt-7 text-[clamp(3.2rem,9vw,8rem)] font-black leading-[.92] tracking-[-.08em]">TOP CHART <span className="text-[#bda786]">ENTRIES.</span></h1>
      <p className="mt-8 max-w-3xl text-base leading-8 text-[#c2b9ac]">Asake on the charts, from Nigeria to the world. Explore independently sourced chart peaks, weeks at No. 1 and the most recently verified position for each song and album. Each chart is tracked separately.</p>
      <div className="mt-12 flex flex-wrap gap-3" role="group" aria-label="Filter by market">{markets.map(item => <button key={item} type="button" aria-pressed={market===item} onClick={() => setMarket(item)} className={`border px-5 py-3 text-xs font-bold tracking-[.1em] ${market===item?"border-[#bda786] bg-[#bda786] text-[#10100f]":"border-white/25 text-[#c6bdae] hover:border-[#bda786]"}`}>{item.toUpperCase()}</button>)}</div>
      <section aria-label="Chart position visualization" className="mt-12 border-y border-white/20 py-10">
        <div className="flex flex-wrap items-center justify-between gap-5"><h2 className="text-2xl font-black tracking-[-.04em]">CHART PERFORMANCE.</h2><label className="text-xs text-[#bda786]">COMPARE <select value={metric} onChange={event => setMetric(event.target.value as typeof metric)} className="ml-3 border border-white/25 bg-[#1c1a17] p-3 text-white"><option value="peak">Peak rank</option><option value="weeksAtOne">Weeks at No. 1</option><option value="totalWeeks">Total chart weeks</option></select></label></div>
        {chartable.length ? <div className="mt-9 space-y-6">{chartable.map(entry => { const value = metric==="peak" ? 1/entry.peak : entry[metric] ?? 0; return <div key={entry.id}><div className="mb-2 flex flex-wrap justify-between gap-2 text-sm"><span>{entry.work} · {entry.chart} ({entry.market})</span><span className="font-bold text-[#bda786]">{metric==="peak" ? `#${entry.peak}` : value}</span></div><div className="h-4 bg-white/10"><div className="h-full bg-[#bda786]" style={{width:`${Math.max(2,100*value/max)}%`}} /></div></div>;})}</div> : <p className="mt-8 text-sm leading-7 text-[#c2b9ac]">Verified chart records are being compiled. No rankings or chart durations will be displayed until their sources are checked.</p>}
        {metric==="peak" && <p className="mt-6 text-xs leading-6 text-[#aaa094]">Peak rank is visualized using inverse position, so a No. 1 peak has the longest bar. Compare records within the same chart for meaningful results.</p>}
      </section>
      <section aria-label="Verified chart entries" className="mt-12"><h2 className="text-2xl font-black tracking-[-.04em]">VERIFIED ENTRIES.</h2>
        {entries.length ? <div className="mt-7 grid gap-4 md:grid-cols-2">{entries.map(entry => <article key={entry.id} className="border border-white/20 p-6"><p className="text-xs font-bold tracking-[.14em] text-[#bda786]">{entry.market.toUpperCase()} / {entry.kind.toUpperCase()}</p><h3 className="mt-4 text-xl font-bold">{entry.work}</h3><p className="mt-2 text-sm text-[#c2b9ac]">{entry.chart}</p><dl className="mt-6 grid grid-cols-2 gap-4 text-sm"><div><dt className="text-[#aaa094]">Peak</dt><dd className="mt-1 font-bold">#{entry.peak}</dd></div><div><dt className="text-[#aaa094]">Weeks at No. 1</dt><dd className="mt-1 font-bold">{entry.weeksAtOne ?? "Not verified"}</dd></div><div><dt className="text-[#aaa094]">Total weeks</dt><dd className="mt-1 font-bold">{entry.totalWeeks ?? "Not verified"}</dd></div><div><dt className="text-[#aaa094]">Latest position</dt><dd className="mt-1 font-bold">{entry.currentPosition ? `#${entry.currentPosition}` : "Not verified"}</dd></div></dl><p className="mt-5 text-xs text-[#aaa094]">Verified {entry.verifiedAt}{entry.observedAt ? ` · Chart observed ${entry.observedAt}` : ""}</p><a href={entry.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-xs font-bold tracking-[.12em] text-[#d6bc94] underline">SOURCE: {entry.sourceName} ↗</a></article>)}</div> : <p className="mt-7 border border-white/20 p-8 text-sm leading-7 text-[#c2b9ac]">The source-backed chart register is not populated yet. We are verifying peak positions, weeks and historical dates before publishing figures.</p>}
      </section>
      <p className="mt-12 text-xs leading-6 text-[#aaa094]">Historical peak, chart duration and current ranking are different measurements. A missing current position does not mean a song has left a chart. MR. MONEY FC USA is an independent fan community, not affiliated with Asake or chart providers.</p>
    </div>
  </main>;
}
