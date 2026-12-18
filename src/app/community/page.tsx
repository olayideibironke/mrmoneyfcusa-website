import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Members Community | MR. MONEY FC USA",
  description: "A private global fan community for verified MR. MONEY FC USA members.",
  robots: { index: false, follow: false },
};

const rooms = [
  ["01", "THE JOURNEY", "Career milestones, defining moments and the road ahead."],
  ["02", "THE SOUND", "New releases, albums, lyrics and production."],
  ["03", "THE STAGE", "Concerts, tours and live performances."],
  ["04", "THE FAMILY", "Connect with Asake fans across the world."],
] as const;

export default function CommunityPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#10100f] text-[#f4f0e7]">
      <header className="border-b border-white/15 px-6 py-8 md:px-12">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6">
          <Link href="/" className="text-xl font-black tracking-[-.05em]">MR. MONEY <span className="text-[#bda786]">FC USA.</span></Link>
          <Link href="/" className="text-xs font-bold tracking-[.15em] text-[#bda786]">← HOME</Link>
        </div>
      </header>
      <div className="mx-auto max-w-[1440px] px-6 py-24 md:px-12">
        <p className="text-xs font-bold tracking-[.22em] text-[#bda786]">MEMBERS ONLY / COMING SOON</p>
        <h1 className="mt-8 text-[clamp(3.8rem,9vw,9rem)] font-black leading-[.9] tracking-[-.08em]">THE INNER<br/><span className="text-[#bda786]">CIRCLE.</span></h1>
        <p className="mt-10 max-w-2xl text-lg leading-8 text-[#c2b9ac]">An exclusive space in access, not in price. Membership will be free, global and available after email verification. Conversations will be private to registered members.</p>
        <div className="mt-14 border-l-2 border-[#bda786] bg-white/[.035] px-7 py-6">
          <h2 className="text-lg font-bold">Registration has not opened.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#bcb3a6]">We are building secure authentication, moderation and privacy protections before admitting members. No chat messages or member details are being collected yet.</p>
        </div>
        <h2 className="mt-24 text-xs font-bold tracking-[.22em] text-[#bda786]">THE FOUR ROOMS</h2>
        <div className="mt-7 border-t border-white/20">{rooms.map(([number,title,detail])=><div key={number} className="grid gap-5 border-b border-white/15 py-9 md:grid-cols-[80px_1fr_1fr] md:items-center"><span className="text-sm text-[#bda786]">{number}</span><h3 className="text-3xl font-black tracking-[-.05em]">{title}</h3><p className="text-sm leading-7 text-[#bcb3a6]">{detail}</p></div>)}</div>
        <div className="mt-14 flex flex-wrap gap-7 text-xs font-bold tracking-[.12em]"><Link href="/community-guidelines" className="border-b border-[#bda786] pb-2">COMMUNITY GUIDELINES</Link><Link href="/privacy" className="border-b border-[#bda786] pb-2">PRIVACY</Link><Link href="/updates" className="border-b border-[#bda786] pb-2">EXPLORE THE DISPATCH</Link></div>
      </div>
    </main>
  );
}
