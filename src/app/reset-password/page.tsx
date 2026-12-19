"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { getSupabaseBrowser } from "@/lib/supabase/browser";

export default function ResetPasswordPage() {
  const [password,setPassword]=useState("");
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  async function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();setBusy(true);setMessage("");
    try{
      const client=getSupabaseBrowser();
      const {data:{session}}=await client.auth.getSession();
      if(!session){setMessage("Open the recovery link from your email before setting a new password.");return;}
      const {error}=await client.auth.updateUser({password});
      if(error)throw error;
      const {error:signOutError}=await client.auth.signOut();
      setPassword("");
      if(signOutError){setMessage("Password updated. Sign out from the community page before signing in again.");return;}
      setMessage("Password updated. Sign in with your new password.");
    }catch(error){setMessage(error instanceof Error?error.message:"Unable to update password.");}
    finally{setBusy(false);}
  }
  return <main id="main-content" className="min-h-screen bg-[#10100f] px-6 py-20 text-[#f4f0e7]"><div className="mx-auto max-w-lg"><Link href="/" className="text-xl font-black">MR. MONEY <span className="text-[#bda786]">FC USA.</span></Link><h1 className="mt-20 text-5xl font-black tracking-[-.06em]">NEW PASSWORD.</h1><form onSubmit={submit} className="mt-10 flex flex-col gap-6"><label className="text-sm">Choose a new password<input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)} className="mt-3 w-full border border-white/20 bg-white/5 px-4 py-4"/></label><button disabled={busy} className="bg-[#bda786] px-7 py-4 text-sm font-bold text-[#10100f] disabled:opacity-50">UPDATE PASSWORD</button></form><p role="status" aria-live="polite" className="mt-6 text-sm text-[#e3c99f]">{message}</p><Link href="/join" className="mt-9 inline-block text-sm underline">Back to account access</Link></div></main>;
}
