"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { getSupabaseBrowser } from "@/lib/supabase/browser";

export default function StaffLoginPage() {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");

  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(busy)return;
    setBusy(true);setMessage("");
    const client=getSupabaseBrowser();
    try {
      const {error}=await client.auth.signInWithPassword({email,password});
      if(error)throw error;
      const {data:allowed,error:roleError}=await client.rpc("is_community_moderator");
      if(roleError || allowed!==true) {
        await client.auth.signOut();
        setMessage("Staff access denied. Use the member portal if you have a member account.");
        return;
      }
      window.location.assign("/moderation");
    } catch {
      setMessage("Unable to sign in. Check your staff credentials and try again.");
    } finally {
      setBusy(false);setPassword("");
    }
  }
  return <main id="main-content" className="min-h-screen bg-[#10100f] px-6 py-12 text-[#f4f0e7]">
    <div className="mx-auto max-w-lg">
      <Link href="/" className="text-lg font-black tracking-[-.05em]">MR. MONEY <span className="text-[#bda786]">FC USA.</span></Link>
      <p className="mt-20 text-xs font-bold tracking-[.22em] text-[#bda786]">PRIVATE OPERATIONS</p>
      <h1 className="mt-5 text-5xl font-black tracking-[-.07em]">STAFF SIGN IN.</h1>
      <p className="mt-5 text-sm leading-7 text-[#c2b9ac]">For authorized staff only. Community member accounts cannot access staff operations.</p>
      <form onSubmit={submit} className="mt-10 flex flex-col gap-5">
        <label className="text-xs font-bold tracking-[.1em]">STAFF EMAIL<input type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full border border-white/20 bg-white/5 px-4 py-4 text-base"/></label>
        <label className="text-xs font-bold tracking-[.1em]">PASSWORD<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 w-full border border-white/20 bg-white/5 px-4 py-4 text-base"/></label>
        <button type="submit" disabled={busy} className="mt-3 bg-[#bda786] px-7 py-5 text-xs font-black tracking-[.15em] text-[#10100f] disabled:opacity-50">{busy?"VERIFYING ACCESS...":"ENTER STAFF PORTAL"}</button>
        <p role="status" aria-live="polite" className="min-h-7 text-sm text-[#e3c99f]">{message}</p>
      </form>
      <Link href="/sign-in" className="mt-7 inline-block text-xs text-[#d6bc94] underline">Back to sign-in options</Link>
    </div>
  </main>;
}
