import Link from "next/link";

export default function SignInChoicePage() {
  return <main id="main-content" className="min-h-screen bg-[#10100f] px-6 py-12 text-[#f4f0e7]">
    <div className="mx-auto max-w-4xl">
      <Link href="/" className="text-lg font-black tracking-[-.05em]">MR. MONEY <span className="text-[#bda786]">FC USA.</span></Link>
      <p className="mt-24 text-xs font-bold tracking-[.22em] text-[#bda786]">CHOOSE YOUR ACCESS</p>
      <h1 className="mt-5 text-[clamp(3rem,8vw,5.5rem)] font-black tracking-[-.07em]">SIGN IN.</h1>
      <p className="mt-5 max-w-xl text-sm leading-7 text-[#c2b9ac]">Member discussions and staff operations have separate entry points. Choose the portal assigned to your account.</p>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        <Link href="/join?mode=login" className="group border border-white/20 p-8 transition hover:border-[#bda786]">
          <p className="text-xs font-bold tracking-[.2em] text-[#bda786]">THE COMMUNITY</p>
          <h2 className="mt-6 text-3xl font-black tracking-[-.05em]">MEMBER SIGN IN</h2>
          <p className="mt-4 text-sm leading-7 text-[#c2b9ac]">Access discussions and your community membership.</p>
          <p className="mt-10 text-xs font-bold tracking-[.12em] text-[#d6bc94]">CONTINUE ↗</p>
        </Link>
        <Link href="/staff/login" className="group border border-[#bda786]/50 bg-[#191714] p-8 transition hover:border-[#bda786]">
          <p className="text-xs font-bold tracking-[.2em] text-[#bda786]">PRIVATE OPERATIONS</p>
          <h2 className="mt-6 text-3xl font-black tracking-[-.05em]">STAFF SIGN IN</h2>
          <p className="mt-4 text-sm leading-7 text-[#c2b9ac]">Restricted administration for authorized staff accounts only.</p>
          <p className="mt-10 text-xs font-bold tracking-[.12em] text-[#d6bc94]">CONTINUE ↗</p>
        </Link>
      </div>
      <p className="mt-10 text-xs text-[#aaa094]">New to the community? <Link href="/join" className="text-[#d6bc94] underline">Join free</Link>.</p>
    </div>
  </main>;
}
