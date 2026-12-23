"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useRef, type FormEvent } from "react";
import { CountryPicker } from "@/components/country-picker";
import { getSupabaseBrowser } from "@/lib/supabase/browser";

export default function JoinPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"join" | "login" | "reset">("join");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [country, setCountry] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmationEmail,setConfirmationEmail] = useState<string | null>(null);
  const [recoveryEmail,setRecoveryEmail] = useState<string | null>(null);
  const [suggestions,setSuggestions] = useState<string[]>([]);
  const [usernameTaken,setUsernameTaken] = useState(false);

  useEffect(() => { if (new URLSearchParams(window.location.search).get("mode") === "login") queueMicrotask(() => setMode("login")); }, []);

  const request = useRef(0);
  async function checkUsername(name:string) {
    if (!/^[A-Za-z0-9_]{3,24}$/.test(name)) return;
    const id = ++request.current;
    const {data,error} = await getSupabaseBrowser().rpc("check_member_username",{candidate:name});
    if (request.current === id && !error && data) {setUsernameTaken(!data.available);setSuggestions(data.suggestions ?? []);}
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    if (mode === "join" && !/^[A-Za-z0-9_]{3,24}$/.test(username)) {
      setMessage("Choose a username of 3 to 24 letters, numbers or underscores.");
      return;
    }
    if (mode === "join" && !country.trim()) {setMessage("Country is required. Select a country from the list.");return;}
    request.current++;
    setBusy(true);
    try {
      const client = getSupabaseBrowser();
      if (mode === "reset") {
        const { error } = await client.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setRecoveryEmail(email.trim());
        setMessage("");
      } else if (mode === "join") {
        const {data:check,error:checkError}=await client.rpc("check_member_username",{candidate:username});
        if (checkError || !check) {setMessage("Unable to check your username. Please try again.");return;}
        if (!check.available) {setUsernameTaken(true);setSuggestions(check.suggestions ?? []);setMessage("Username is taken. Choose one of the available suggestions.");return;}
        const { data, error } = await client.auth.signUp({
          email, password,
          options: {
            emailRedirectTo: `${window.location.origin}/community`,
            data: { requested_username: username, requested_country: country.trim() },
          },
        });
        if (error) throw error;
        if (data.session) { router.replace("/community"); return; }
        setConfirmationEmail(email.trim());
        setPassword("");
        setMessage("");
      } else {
        const { error } = await client.auth.signInWithPassword({ email, password });
        if (error) throw error;
        const { data: staff, error: roleError } = await client.rpc("is_community_moderator");
        if (roleError) { await client.auth.signOut(); throw new Error("Unable to verify account type. Please try again."); }
        if (staff === true) { await client.auth.signOut(); setMessage("This is a staff account. Please use Staff Sign In."); return; }
        window.location.assign("/community");
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to complete your request.");
    } finally {
      setBusy(false);
    }
  }

  if (recoveryEmail) return <main id="main-content" className="flex min-h-screen items-center justify-center bg-[#10100f] px-6 py-16 text-[#f4f0e7]">
    <section className="w-full max-w-xl border border-[#bda786]/50 bg-[#191714] px-7 py-12 text-center shadow-[0_0_100px_rgba(188,167,133,.07)] sm:px-12" role="status" aria-live="polite">
      <Link href="/" className="text-lg font-black tracking-[-.05em]">MR. MONEY <span className="text-[#bda786]">FC USA.</span></Link>
      <div aria-hidden="true" className="mx-auto mt-12 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#bda786] text-4xl text-[#bda786]">✓</div>
      <p className="mt-9 text-xs font-bold tracking-[.24em] text-[#bda786]">REQUEST RECEIVED</p>
      <h1 className="mt-5 text-[clamp(2.4rem,6vw,4rem)] font-black leading-[1.02] tracking-[-.06em]">CHECK YOUR EMAIL.</h1>
      <p className="mt-7 text-base leading-8 text-[#e2d6c5]">If an account exists for this address, password recovery instructions will arrive shortly:</p>
      <p className="mt-3 break-all text-base font-bold text-[#f4f0e7]">{recoveryEmail}</p>
      <p className="mt-7 text-sm leading-7 text-[#c2b9ac]">Check your inbox, spam, or promotions folder. Open the email and select RESET MY PASSWORD to choose a new password.</p>
      <p className="mt-5 text-xs leading-6 text-[#bda786]">You do not need to request another email right now.</p>
      <button type="button" onClick={()=>{setRecoveryEmail(null);setMode("login");setMessage("");}} className="mt-10 inline-flex min-h-14 items-center justify-center bg-[#bda786] px-8 text-xs font-black tracking-[.12em] text-[#10100f]">RETURN TO SIGN IN</button>
    </section>
  </main>;

  if (confirmationEmail) return <main id="main-content" className="flex min-h-screen items-center justify-center bg-[#10100f] px-6 py-16 text-[#f4f0e7]">
    <section className="w-full max-w-xl border border-[#bda786]/50 bg-[#191714] px-7 py-12 text-center shadow-[0_0_100px_rgba(188,167,133,.07)] sm:px-12" role="status" aria-live="polite">
      <Link href="/" className="text-lg font-black tracking-[-.05em]">MR. MONEY <span className="text-[#bda786]">FC USA.</span></Link>
      <div aria-hidden="true" className="mx-auto mt-12 flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#bda786] text-4xl text-[#bda786]">✓</div>
      <p className="mt-9 text-xs font-bold tracking-[.24em] text-[#bda786]">ONE MORE STEP</p>
      <h1 className="mt-5 text-[clamp(2.4rem,6vw,4rem)] font-black leading-[1.02] tracking-[-.06em]">CHECK YOUR EMAIL.</h1>
      <p className="mt-7 text-base leading-8 text-[#e2d6c5]">Your signup request was received. If this is a new account, look for a verification link at</p>
      <p className="mt-3 break-all text-base font-bold text-[#f4f0e7]">{confirmationEmail}</p>
      <p className="mt-7 text-sm leading-7 text-[#c2b9ac]">In the same browser, open the verification link to activate your account. Check your spam or promotions folder if you do not see it.</p>
      <p className="mt-5 text-xs leading-6 text-[#bda786]">You do not need to complete the signup form again.</p>
      <Link href="/community" className="mt-10 inline-flex min-h-14 items-center justify-center bg-[#bda786] px-8 text-xs font-black tracking-[.12em] text-[#10100f]">CONTINUE AFTER VERIFICATION</Link>
      <div className="mt-9"><button type="button" onClick={()=>{setConfirmationEmail(null);setMode("login");}} className="text-xs text-[#d6bc94] underline">Already verified? Sign in</button></div>
    </section>
  </main>;

  return <main id="main-content" className="min-h-screen bg-[#10100f] px-6 py-10 text-[#f4f0e7]">
    <div className="mx-auto max-w-lg">
      <Link href="/" className="text-lg font-black tracking-[-.05em]">MR. MONEY <span className="text-[#bda786]">FC USA.</span></Link>
      <p className="mt-20 text-xs font-bold tracking-[.22em] text-[#bda786]">THE INNER CIRCLE</p>
      <h1 className="mt-5 text-5xl font-black tracking-[-.07em]">{mode === "join" ? "JOIN THE FAMILY." : mode === "login" ? "WELCOME BACK." : "RESET ACCESS."}</h1>
      <p className="mt-5 text-sm leading-7 text-[#c2b9ac]">Free membership. Verified email required. Private discussions are available only to active members.</p>
      <div className="mt-9 flex gap-5 border-b border-white/20 pb-4 text-xs font-bold tracking-[.1em]">
        <button type="button" disabled={busy} onClick={() => {setMode("join");setMessage("");}} aria-pressed={mode === "join"} className={mode === "join" ? "text-[#d6bc94]" : "text-[#a49b8e]"}>SIGN UP</button>
        <button type="button" disabled={busy} onClick={() => {setMode("login");setMessage("");}} aria-pressed={mode === "login"} className={mode === "login" ? "text-[#d6bc94]" : "text-[#a49b8e]"}>SIGN IN</button>
      </div>
      <form onSubmit={submit} className="mt-8 flex flex-col gap-5">
        <label className="text-xs font-bold tracking-[.1em]">EMAIL ADDRESS <span className="text-[#e3c99f]">*</span><input className="mt-2 w-full border border-white/20 bg-white/5 px-4 py-4 text-base" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} /></label>
        {mode !== "reset" && <label className="text-xs font-bold tracking-[.1em]">PASSWORD <span className="text-[#e3c99f]">*</span><input className="mt-2 w-full border border-white/20 bg-white/5 px-4 py-4 text-base" type="password" minLength={mode === "join" ? 8 : undefined} placeholder={mode === "join" ? "At least 8 characters" : undefined} autoComplete={mode === "join" ? "new-password" : "current-password"} required value={password} onChange={e => setPassword(e.target.value)} /></label>}
        {mode === "join" && <>
          <label className="text-xs font-bold tracking-[.1em]">USERNAME <span className="text-[#e3c99f]">*</span><input className="mt-2 w-full border border-white/20 bg-white/5 px-4 py-4 text-base" type="text" placeholder="3-24 letters, digits or underscores" minLength={3} maxLength={24} pattern="[A-Za-z0-9_]{3,24}" autoComplete="username" required value={username} onChange={e => {request.current++;setUsername(e.target.value);setUsernameTaken(false);setSuggestions([]);}} onBlur={() => void checkUsername(username)} /></label>
          <CountryPicker value={country} onChange={setCountry} />
          {usernameTaken && <div role="status" className="text-sm text-[#e3c99f]">Username already taken. {suggestions.length>0 && <>Available suggestions: {suggestions.map(name=><button key={name} type="button" onClick={()=>{request.current++;setUsername(name);setUsernameTaken(false);setSuggestions([]);}} className="mr-2 underline">@{name}</button>)}</>}</div>}
        </>}
        <button disabled={busy || (mode === "join" && usernameTaken)} className="mt-3 bg-[#bda786] px-7 py-5 text-xs font-black tracking-[.15em] text-[#10100f] disabled:opacity-50">{busy ? "PLEASE WAIT..." : mode === "join" ? "CREATE FREE ACCOUNT" : mode === "login" ? "SIGN IN" : "SEND RESET EMAIL"}</button>
        <p aria-live="polite" role="status" className="min-h-7 text-sm leading-7 text-[#e3c99f]">{message}</p>
      </form>
      {mode === "login" && <button type="button" disabled={busy} onClick={() => {setMode("reset");setMessage("");}} className="text-xs text-[#d6bc94] underline">Forgot your password?</button>}
      {mode === "reset" && <button type="button" disabled={busy} onClick={() => {setMode("login");setMessage("");}} className="text-xs text-[#d6bc94] underline">Return to sign in</button>}
      <p className="mt-8 text-xs text-[#aaa094]">Staff account? <Link href="/staff/login" className="text-[#d6bc94] underline">Staff Sign In</Link></p>
      <p className="mt-14 text-xs leading-6 text-[#aaa094]">By joining you agree to respect our <Link href="/community-guidelines" className="underline">community guidelines</Link> and acknowledge our <Link href="/privacy" className="underline">privacy notice</Link>. MR. MONEY FC USA is independent and unofficial.</p>
    </div>
  </main>;
}
