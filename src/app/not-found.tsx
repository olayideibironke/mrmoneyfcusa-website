import Link from "next/link";

export default function NotFound() {
  return <main id="main-content" className="flex min-h-screen flex-col items-center justify-center bg-[#10100f] px-6 text-center text-[#f4f0e7]">
    <p className="text-xs font-bold tracking-[.28em] text-[#bda786]">MR. MONEY FC USA / 404</p>
    <h1 className="mt-8 text-[clamp(4rem,12vw,9rem)] font-black leading-[.9] tracking-[-.08em]">WRONG<br/><span className="text-[#bda786]">TURN.</span></h1>
    <p className="mt-9 max-w-md text-base leading-8 text-[#c2b9ac]">This page is not part of the journey. The movement continues from the homepage.</p>
    <Link href="/" className="mt-10 border border-[#bda786] px-9 py-4 text-xs font-bold tracking-[.16em] text-[#e4d3b7] transition hover:bg-[#bda786] hover:text-[#10100f]">BACK TO THE MOVEMENT</Link>
  </main>;
}
