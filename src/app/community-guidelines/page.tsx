import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Community Guidelines | MR. MONEY FC USA" };

const rules = [
  ["Respect every fan", "No harassment, hate speech, threats, bullying or discrimination. Disagree about music without attacking people."],
  ["Protect privacy", "Do not post private contact information, personal messages, passwords or identifying details without permission."],
  ["Keep conversations authentic", "No impersonation of Asake, his representatives or fellow members. This is an independent, unofficial community."],
  ["No spam or scams", "Do not promote fraudulent tickets, fake giveaways, unsolicited advertisements or suspicious links."],
  ["Respect creators", "Share links to authorized music and media. Do not upload pirated recordings or copyrighted material without permission."],
  ["Report problems", "When membership and chat launch, reporting and moderation tools will be provided. Until then, community chat is not available."],
];

export default function CommunityGuidelines() {
  return <main id="main-content" className="min-h-screen bg-[#10100f] px-6 py-12 text-[#f4f0e7] md:px-12"><div className="mx-auto max-w-4xl"><Link href="/" className="text-xs font-bold tracking-[.18em] text-[#bda786]">← MR. MONEY FC USA</Link><p className="mt-24 text-xs font-bold tracking-[.22em] text-[#bda786]">OUR STANDARDS</p><h1 className="mt-6 text-5xl font-black tracking-[-.06em] md:text-7xl">RESPECT THE<br/><span className="text-[#bda786]">CULTURE.</span></h1><p className="mt-8 max-w-2xl text-lg leading-8 text-[#bcb4a8]">A global fan community works when everyone feels welcome, safe and heard. These are the principles that will guide MR. MONEY FC USA.</p><div className="mt-16 border-t border-white/20">{rules.map(([title,description],i)=><section key={title} className="grid gap-4 border-b border-white/15 py-8 md:grid-cols-[70px_1fr]"><span className="text-sm text-[#bda786]">{String(i+1).padStart(2,"0")}</span><div><h2 className="text-2xl font-bold">{title}</h2><p className="mt-3 leading-7 text-[#bcb4a8]">{description}</p></div></section>)}</div><p className="mt-12 text-sm leading-7 text-[#bcb4a8]">This community is not affiliated with, endorsed by or operated by Asake, his record labels or management. Detailed enforcement and appeal procedures will be published before membership opens.</p></div></main>;
}
