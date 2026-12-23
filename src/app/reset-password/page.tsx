"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { getSupabaseBrowser } from "@/lib/supabase/browser";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [updated, setUpdated] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    if (password !== confirmPassword) {
      setMessage("Passwords do not match. Please try again.");
      return;
    }
    setBusy(true);
    try {
      const client = getSupabaseBrowser();
      const { data: { session } } = await client.auth.getSession();
      if (!session) {
        setMessage("Open the recovery link from your email before setting a new password.");
        return;
      }
      const { error } = await client.auth.updateUser({ password });
      if (error) throw error;
      setPassword("");
      setConfirmPassword("");
      setUpdated(true);
      const { error: signOutError } = await client.auth.signOut();
      if (signOutError) {
        setMessage("Your password was updated. If you are still signed in, sign out before signing in with your new password.");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to update password.");
    } finally {
      setBusy(false);
    }
  }

  if (updated) return <main id="main-content" className="flex min-h-screen items-center justify-center bg-[#10100f] px-6 py-16 text-[#f4f0e7]">
    <section role="status" aria-live="polite" className="w-full max-w-xl border border-[#bda786]/50 bg-[#191714] px-7 py-12 text-center shadow-[0_0_100px_rgba(188,167,133,.07)] sm:px-12">
      <Link href="/" className="text-lg font-black tracking-[-.05em]">MR. MONEY <span className="text-[#bda786]">FC USA.</span></Link>
      <div aria-hidden="true" className="mx-auto mt-12 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#bda786] text-4xl text-[#bda786]">✓</div>
      <p className="mt-9 text-xs font-bold tracking-[.24em] text-[#bda786]">ACCOUNT RECOVERY COMPLETE</p>
      <h1 className="mt-5 text-[clamp(2.2rem,6vw,3.7rem)] font-black leading-[1.05] tracking-[-.06em]">PASSWORD UPDATED SUCCESSFULLY.</h1>
      <p className="mt-7 text-sm leading-7 text-[#e2d6c5]">Your new password has been saved. You can now sign in to MR. MONEY FC USA using your email address and new password.</p>
      {message && <p className="mt-5 text-sm leading-7 text-[#e3c99f]">{message}</p>}
      <Link href="/join?mode=login" className="mt-10 inline-flex min-h-14 items-center justify-center bg-[#bda786] px-8 text-xs font-black tracking-[.12em] text-[#10100f]">SIGN IN NOW</Link>
    </section>
  </main>;

  return <main id="main-content" className="min-h-screen bg-[#10100f] px-6 py-20 text-[#f4f0e7]">
    <div className="mx-auto max-w-lg">
      <Link href="/" className="text-xl font-black">MR. MONEY <span className="text-[#bda786]">FC USA.</span></Link>
      <h1 className="mt-20 text-5xl font-black tracking-[-.06em]">NEW PASSWORD.</h1>
      <p className="mt-5 text-sm leading-7 text-[#c2b9ac]">Choose a new password for your member account.</p>
      <form onSubmit={submit} className="mt-10 flex flex-col gap-6">
        <label className="text-sm">New password
          <input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)} className="mt-3 w-full border border-white/20 bg-white/5 px-4 py-4" />
        </label>
        <label className="text-sm">Confirm new password
          <input type="password" autoComplete="new-password" minLength={8} required value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)} className="mt-3 w-full border border-white/20 bg-white/5 px-4 py-4" />
        </label>
        <button type="submit" disabled={busy} className="bg-[#bda786] px-7 py-4 text-sm font-bold text-[#10100f] disabled:opacity-50">{busy ? "UPDATING PASSWORD..." : "UPDATE PASSWORD"}</button>
      </form>
      <p role="alert" aria-live="polite" className="mt-6 text-sm text-[#e3c99f]">{message}</p>
      <Link href="/join?mode=login" className="mt-9 inline-block text-sm underline">Back to account access</Link>
    </div>
  </main>;
}
