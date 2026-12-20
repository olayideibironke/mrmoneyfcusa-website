"use client";

import { useEffect, useState } from "react";
import { getSupabaseBrowser } from "@/lib/supabase/browser";

const chapters = [
  { year: "2022", title: "THE ARRIVAL", detail: "Omo Ope. A distinctive voice enters the conversation." },
  { year: "2023", title: "THE EVOLUTION", detail: "Work of Art. The sound expands beyond borders." },
  { year: "NOW", title: "THE LEGACY", detail: "New stages, new chapters, one worldwide community." },
];

const spaces = [
  { number: "01", title: "THE JOURNEY", detail: "Career milestones, defining moments and the road ahead." },
  { number: "02", title: "THE SOUND", detail: "Music, albums, lyrics and the artistry behind the records." },
  { number: "03", title: "THE STAGE", detail: "Concert experiences, live performances and fan memories." },
  { number: "04", title: "THE FAMILY", detail: "A global lounge for fans connected by Asake\u0027s music." },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [member, setMember] = useState<"loading" | "guest" | "signed-in" | "staff">("loading");
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    let mounted = true;
    const client = getSupabaseBrowser();
    async function refreshAccount() {
      const { data: { user }, error } = await client.auth.getUser();
      if (!mounted) return;
      if (error || !user?.email_confirmed_at) { setMember("guest"); return; }
      const { data: staff, error: roleError } = await client.rpc("is_community_moderator");
      if (!mounted) return;
      setMember(roleError ? "loading" : staff === true ? "staff" : "signed-in");
    }
    void refreshAccount().catch(() => { if (mounted) setMember("loading"); });
    const { data: { subscription } } = client.auth.onAuthStateChange((event) => {
      if (!mounted) return;
      if (event === "SIGNED_OUT") setMember("guest");
      if (event === "SIGNED_IN") queueMicrotask(() => void refreshAccount());
    });
    return () => { mounted = false; subscription.unsubscribe(); };
  }, []);

  async function signOut() {
    if (signingOut) return;
    setSigningOut(true);
    const { error } = await getSupabaseBrowser().auth.signOut();
    setSigningOut(false);
    if (!error) { setMember("guest"); window.location.assign("/"); }
    else window.alert("Unable to sign out. Please try again.");
  }

  return (
    <main id="main-content" className="overflow-x-hidden bg-[#10100f] text-[#f4f0e7]">
      <div className="border-b border-white/10 bg-[#191714] px-5 py-3 text-center text-[9px] font-semibold uppercase tracking-[0.24em] text-[#c7b89f] sm:text-[10px]">
        Independent in identity. United by the music.
      </div>

      <header onKeyDown={event => { if (menuOpen && event.key === "Escape") { setMenuOpen(false); event.currentTarget.querySelector("button")?.focus(); } }} className="relative z-20 border-b border-white/10">
        <div className="mx-auto flex h-24 max-w-[1480px] items-center justify-between px-6 md:px-12">
          <a href="#top" className="flex flex-col gap-1" aria-label="MR. MONEY FC USA home">
            <span className="text-xl font-black tracking-[-0.055em] sm:text-2xl">MR. MONEY <span className="text-[#bda786]">FC USA.</span></span>
            <span className="text-[8px] font-semibold uppercase tracking-[0.19em] text-[#bda786] sm:text-[9px]">Independent Asake Fan Community</span>
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
            <a className="text-[11px] tracking-[0.15em] text-[#c4bcb0] hover:text-white" href="#origin">OUR STORY</a>
            <a className="text-[11px] tracking-[0.15em] text-[#c4bcb0] hover:text-white" href="#culture">THE CULTURE</a>
            <a className="text-[11px] tracking-[0.15em] text-[#c4bcb0] hover:text-white" href="/community">MEMBERS</a><a className="text-[11px] tracking-[0.15em] text-[#c4bcb0] hover:text-white" href="/updates">THE DISPATCH</a><a className="text-[11px] tracking-[0.15em] text-[#c4bcb0] hover:text-white" href="/archive">THE ARCHIVE</a><a className="text-[11px] tracking-[0.15em] text-[#c4bcb0] hover:text-white" href="/upcoming-shows">LIVE SHOWS</a><a className="text-[11px] tracking-[0.15em] text-[#c4bcb0] hover:text-white" href="/awards">AWARDS</a>
          </nav>
          <div className="hidden min-w-[190px] items-center justify-end gap-3 xl:flex">{member === "guest" ? <><a href="/join" className="border border-[#bda786] px-6 py-4 text-[10px] font-bold tracking-[0.15em] text-[#e8d8bd] transition hover:bg-[#bda786] hover:text-[#10100f]">JOIN FREE</a><a href="/sign-in" className="border border-white/25 px-6 py-4 text-[10px] font-bold tracking-[0.15em] text-[#f4f0e7] transition hover:border-[#bda786] hover:text-[#d6bc94]">SIGN IN</a></> : (member === "signed-in" || member === "staff") ? <button type="button" disabled={signingOut} onClick={() => void signOut()} className="border border-[#bda786] px-6 py-4 text-[10px] font-bold tracking-[0.15em] text-[#e8d8bd] disabled:opacity-50">{signingOut ? "SIGNING OUT..." : "SIGN OUT"}</button> : null}</div>
          <button type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} className="flex h-12 w-12 flex-col items-center justify-center gap-1.5 border border-white/20 xl:hidden">
            <span className="h-px w-5 bg-white" /><span className="h-px w-5 bg-white" />
          </button>
        </div>
        {menuOpen && <nav id="mobile-menu" aria-label="Mobile navigation" className="flex flex-col border-t border-white/10 bg-[#191714] px-6 xl:hidden">
          {([["OUR STORY", "#origin"], ["THE CULTURE", "#culture"], ["MEMBERS", "/community"], ["THE DISPATCH", "/updates"], ["THE ARCHIVE", "/archive"], ["LIVE SHOWS", "/upcoming-shows"], ["AWARDS", "/awards"]] as const).map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="border-b border-white/10 py-5 text-xs tracking-[0.17em]">{label}</a>)}{member === "guest" ? <><a href="/join" className="border-b border-white/10 py-5 text-xs tracking-[0.17em]">JOIN FREE</a><a href="/sign-in" className="border-b border-white/10 py-5 text-xs tracking-[0.17em]">SIGN IN</a></> : (member === "signed-in" || member === "staff") ? <button type="button" onClick={() => void signOut()} disabled={signingOut} className="border-b border-white/10 py-5 text-left text-xs tracking-[0.17em]">{signingOut ? "SIGNING OUT..." : "SIGN OUT"}</button> : null}
        </nav>}
      </header>

      <section id="top" className="relative isolate flex md:min-h-[760px] items-center overflow-hidden border-b border-white/10 xl:min-h-[850px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{background:"radial-gradient(ellipse at 82% 42%,rgba(165,132,91,.2),transparent 42%),linear-gradient(120deg,#10100f 25%,#201c17 75%,#0b0b0a)"}} />
        <div aria-hidden="true" className="pointer-events-none absolute -right-44 top-1/2 h-[620px] w-[620px] -translate-y-1/2 rounded-full border border-[#bda786]/20 xl:right-[-70px] xl:h-[min(58vw,760px)] xl:w-[min(58vw,760px)]" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full border border-[#bda786]/20 xl:right-[5vw] xl:h-[min(44vw,580px)] xl:w-[min(44vw,580px)]" />
        <div className="relative mx-auto grid w-full max-w-[1480px] min-w-0 gap-12 px-6 py-16 md:px-12 md:py-28 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] xl:items-center">
          <div>
            <p className="mb-10 flex items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.23em] text-[#d4bea0]"><span className="h-px w-10 bg-[#bda786]" />THE GLOBAL ASAKE FAN MOVEMENT</p>
            <h1 className="text-[clamp(3.6rem,10vw,7rem)] xl:text-[clamp(5.4rem,7.8vw,8.5rem)] font-black leading-[.87] tracking-[-.085em]">MORE<br />THAN<br /><span className="text-[#bda786]">MUSIC.</span></h1>
            <p className="mt-11 max-w-xl text-base leading-8 text-[#c5bdb1] md:text-lg">A shared history. A global family. An enduring appreciation for the sound, artistry and journey of Asake.</p>
            <div className="mt-11 flex flex-wrap items-center gap-8">
              {member !== "loading" && <a href={member === "staff" ? "/moderation" : member === "signed-in" ? "/community" : "/join"} className="inline-flex min-h-14 items-center bg-[#c8b392] px-8 text-[11px] font-bold tracking-[0.13em] text-[#14110d] transition hover:bg-[#e1d1b7]">{member === "staff" ? "STAFF OPERATIONS" : member === "signed-in" ? "ENTER COMMUNITY" : "JOIN FREE"} <span className="ml-6 text-lg" aria-hidden="true">↗</span></a>}
              <a href="#origin" className="border-b border-[#bda786] pb-2 text-[11px] font-bold tracking-[0.15em]">OUR STORY</a>
            </div>
          </div>
          <div className="relative hidden min-h-[430px] min-w-0 items-center justify-center xl:flex">
            <div className="flex aspect-square w-[min(100%,360px)] flex-col items-center justify-center rounded-full border border-[#bda786]/50 bg-[#171511]/60 text-center shadow-[0_0_100px_rgba(188,167,133,.09)]">
              <span className="text-[10px] tracking-[0.35em] text-[#bda786]">EST. 2026</span>
              <span className="my-8 h-px w-16 bg-[#bda786]/70" />
              <span className="text-5xl font-black leading-[.93] tracking-[-.07em]">MR.<br />MONEY<br />FC USA</span>
              <span className="my-8 h-px w-16 bg-[#bda786]/70" />
              <span className="text-[9px] tracking-[.16em] text-[#c9b99e]">FROM OMO OPE TO THE WORLD</span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-6 right-6 flex justify-between border-t border-white/15 pt-5 text-[9px] tracking-[0.16em] text-[#a69c8d] md:left-12 md:right-12"><span>FOUNDED IN THE USA / OPEN TO THE WORLD</span><span>EXPLORE ↓</span></div>
      </section>

      <section id="origin" className="mx-auto grid max-w-[1480px] gap-14 px-6 py-28 md:px-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-24 lg:py-40">
        <div><p className="mb-8 text-[10px] font-bold tracking-[.25em] text-[#bda786]">01 / OUR ORIGIN</p><h2 className="text-[clamp(2.7rem,5.5vw,6.2rem)] font-black leading-[.94] tracking-[-.075em]">EVERY<br />LEGACY<br />HAS A<br /><span className="text-[#bda786]">BEGINNING.</span></h2></div>
        <div className="flex flex-col justify-end"><div className="mb-10 h-px bg-[#bda786]/50" /><p className="max-w-xl text-2xl font-medium leading-[1.5] tracking-[-.025em] md:text-3xl">It began with a sound, a moment and a belief in what the future could become.</p><div className="mt-9 max-w-xl space-y-6 text-[15px] leading-8 text-[#aca397]"><p>Our founding story reaches back to 2022 and the arrival of Omo Ope. From those early days, the music became the soundtrack to a remarkable artistic journey.</p><p>Founded in the United States, MR. MONEY FC USA brings together supporters from every corner of the world to celebrate the artistry, preserve the moments and connect the people.</p></div><p className="mt-12 border-l-2 border-[#bda786] pl-6 text-xs font-bold uppercase tracking-[.17em] text-[#d9c7aa]">From Omo Ope to the World.</p></div>
      </section>

      <section id="culture" className="bg-[#eae5dc] text-[#171512]"><div className="mx-auto max-w-[1480px] px-6 py-28 md:px-12 lg:py-36">
        <div className="flex flex-col justify-between gap-8 border-b border-black/20 pb-10 md:flex-row md:items-end"><div><p className="mb-7 text-[10px] font-bold tracking-[.25em] text-[#806a4e]">02 / THE CULTURE</p><h2 className="text-[clamp(2.8rem,6.5vw,7rem)] font-black leading-[.93] tracking-[-.075em]">THE SOUND.<br />THE STORY.</h2></div><p className="max-w-xs text-sm leading-7 text-[#5e574e]">A living appreciation of the artistry, influence and moments that define the journey.</p></div>
        <div className="grid md:grid-cols-3">{chapters.map(chapter => <article key={chapter.year} className="group border-b border-black/20 py-12 md:border-b-0 md:border-r md:px-9 md:first:pl-0 md:last:border-r-0"><p className="text-xs font-bold tracking-[.2em] text-[#806a4e]">{chapter.year}</p><div className="mt-20 h-px w-12 bg-[#806a4e] transition-all duration-500 group-hover:w-24" /><h3 className="mt-7 text-2xl font-black tracking-[-.04em]">{chapter.title}</h3><p className="mt-4 max-w-xs text-sm leading-7 text-[#625a50]">{chapter.detail}</p></article>)}</div>
      </div></section>

      <section id="community" className="mx-auto max-w-[1480px] px-6 py-28 md:px-12 lg:py-40">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><p className="mb-8 text-[10px] font-bold tracking-[.25em] text-[#bda786]">03 / THE COMMUNITY</p><h2 className="text-[clamp(3.5rem,7vw,7.5rem)] font-black leading-[.93] tracking-[-.075em]">FIND YOUR<br /><span className="text-[#bda786]">PEOPLE.</span></h2></div><p className="max-w-sm text-sm leading-8 text-[#aaa297]">Four dedicated spaces. One shared passion. A members-only experience for meaningful conversations, live now.</p></div>
        <div className="mt-16 border-t border-white/20">{spaces.map(space => <article key={space.number} className="grid gap-5 border-b border-white/20 py-9 transition-colors hover:bg-white/[.025] md:grid-cols-[70px_1fr_1fr] md:items-center md:gap-10"><span className="text-xs text-[#bda786]">{space.number}</span><h3 className="text-3xl font-black tracking-[-.045em] md:text-4xl">{space.title}</h3><p className="max-w-md text-sm leading-7 text-[#aaa297]">{space.detail}</p></article>)}</div>
        <p className="mt-7 text-xs text-[#a79e91]">Free membership is in early access. Verify your email and complete your profile to enter the discussion rooms.</p>
      </section>

      <section id="membership" className="bg-[#bda786] px-6 py-28 text-[#17130e] md:px-12 lg:py-40"><div className="mx-auto max-w-[1100px] text-center"><p className="text-[10px] font-bold tracking-[.28em]">04 / BELONG TO THE MOVEMENT</p><h2 className="mt-10 text-[clamp(3.6rem,9vw,9rem)] font-black leading-[.88] tracking-[-.08em]">THIS IS<br />YOUR<br />FAMILY.</h2><p className="mx-auto mt-10 max-w-xl text-base leading-8 text-[#30291f]">Founded in the USA. Open to the world. Built on genuine appreciation for Asake&apos;s music and journey. Membership is free.</p>{member !== "loading" && <a href={member === "staff" ? "/moderation" : member === "signed-in" ? "/community" : "/join"} className="mt-12 inline-flex min-h-14 items-center border border-[#17130e]/50 px-9 text-[11px] font-bold tracking-[.16em] transition hover:bg-[#17130e] hover:text-[#f4f0e7]">{member === "staff" ? "STAFF OPERATIONS ↗" : member === "signed-in" ? "ENTER COMMUNITY ↗" : "JOIN THE COMMUNITY ↗"}</a>}<p className="mt-7 text-[10px] font-bold tracking-[.2em]">NO MEMBERSHIP FEES. NO BORDERS.</p></div></section>

      <footer className="bg-[#0c0b0a] px-6 pb-10 pt-20 md:px-12"><div className="mx-auto max-w-[1480px]"><div className="flex flex-col justify-between gap-12 border-b border-white/15 pb-20 lg:flex-row"><div><p className="text-3xl font-black tracking-[-.055em] md:text-4xl">MR. MONEY <span className="text-[#bda786]">FC USA.</span></p><p className="mt-5 text-xs font-bold tracking-[.18em] text-[#bda786]">FROM OMO OPE TO THE WORLD.</p></div><nav aria-label="Footer navigation" className="flex flex-col gap-5 text-[11px] font-bold tracking-[.15em] text-[#c7bdae]"><a href="#origin">OUR STORY</a><a href="/community">MEMBERS</a><a href="/updates">THE DISPATCH</a><a href="/archive">THE ARCHIVE</a><a href="/upcoming-shows">UPCOMING SHOWS</a><a href="/show-history">SHOW HISTORY</a><a href="/awards">AWARDS</a><a href="/community-guidelines">GUIDELINES</a><a href="/privacy">PRIVACY</a><a href="https://www.instagram.com/mrmoneyfcusa/" target="_blank" rel="noopener noreferrer">INSTAGRAM ↗</a></nav></div><div className="flex flex-col justify-between gap-8 pt-9 text-xs leading-6 text-[#a49b8e] md:flex-row"><p>© {new Date().getFullYear()} MR. MONEY FC USA.</p><p className="max-w-2xl">MR. MONEY FC USA is an independent, unofficial fan community. It is not affiliated with, endorsed by or operated by Asake, his record labels or management.</p></div></div></footer>
    </main>
  );
}
