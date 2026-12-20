"use client";

import Link from "next/link";
import { useCallback, useRef, useEffect, useState, type FormEvent } from "react";
import { CountryPicker } from "@/components/country-picker";
import { getSupabaseBrowser } from "@/lib/supabase/browser";

type Room = { id: string; title: string; description: string };
type Post = { id: number; room_id: string; body: string; created_at: string; author_id: string; reply_to_id: number | null };
type Profile = { user_id: string; username: string; country: string | null };

type ThreadPost = Post & { depth: number };

function groupThreadPosts(posts: Post[]): ThreadPost[] {
  const byId = new Map(posts.map(post => [post.id, post]));
  const children = new Map<number, Post[]>();
  const roots: Post[] = [];
  for (const post of posts) {
    const parent = post.reply_to_id === null ? null : byId.get(post.reply_to_id);
    if (!parent || parent.id === post.id) {
      roots.push(post);
    } else {
      const siblings = children.get(parent.id) ?? [];
      siblings.push(post);
      children.set(parent.id, siblings);
    }
  }
  const chronological = (a: Post, b: Post) =>
    a.created_at.localeCompare(b.created_at) || a.id - b.id;
  roots.sort(chronological);
  for (const siblings of children.values()) siblings.sort(chronological);

  const ordered: ThreadPost[] = [];
  const visited = new Set<number>();
  const visit = (post: Post, depth: number) => {
    if (visited.has(post.id)) return;
    visited.add(post.id);
    ordered.push({ ...post, depth });
    for (const child of children.get(post.id) ?? []) visit(child, depth + 1);
  };
  for (const root of roots) visit(root, 0);
  // Keep records visible even if historical data contains a broken reply cycle.
  for (const post of posts) visit(post, 0);
  return ordered;
}

export default function CommunityPage() {
  const [phase, setPhase] = useState<"loading"|"guest"|"profile"|"ready"|"error">("loading");
  const [userId, setUserId] = useState("");
  const [username, setUsername] = useState("");
  const [country, setCountry] = useState("");
  const [rooms, setRooms] = useState<Room[]>([]);
  const [roomId, setRoomId] = useState("journey");
  const [posts, setPosts] = useState<Post[]>([]);
  const [authorNames, setAuthorNames] = useState<Record<string,string>>({});
  const [replyTo, setReplyTo] = useState<Post | null>(null);
  const [draft, setDraft] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [action, setAction] = useState<"posting"|"activating"|"refreshing"|"signing-out"|null>(null);
  const [reported, setReported] = useState<number[]>([]);
  const [suggestions,setSuggestions] = useState<string[]>([]);

  const latest = useRef(0);
  const loadPosts = useCallback(async (selectedRoom: string) => {
    const request = ++latest.current;
    const { data, error } = await getSupabaseBrowser().from("forum_posts")
      .select("id,room_id,body,created_at,author_id,reply_to_id")
      .is("removed_at", null).eq("room_id", selectedRoom).order("created_at", { ascending: false }).limit(50);
    if (request !== latest.current) return false;
    if (error) { setPosts([]); setMessage("Unable to load posts. Please try again."); return false; }
    const nextPosts = (data ?? []).reverse() as Post[];
    setPosts(nextPosts);
    const authorIds = [...new Set(nextPosts.map(post => post.author_id))];
    if (authorIds.length) {
      const { data: names, error: namesError } = await getSupabaseBrowser().from("member_public_names")
        .select("user_id,username").in("user_id", authorIds);
      if (request !== latest.current) return false;
      if (!namesError) setAuthorNames(Object.fromEntries((names ?? []).map(profile => [profile.user_id, profile.username])));
    } else setAuthorNames({});
    return true;
  }, []);

  const initialize = useCallback(async () => {
    const client = getSupabaseBrowser();
    const { data: { user }, error } = await client.auth.getUser();
    if (error || !user || !user.email_confirmed_at) { setPhase("guest"); return; }
    setUserId(user.id);
    const { data: profile, error: profileError } = await client.from("member_profiles")
      .select("user_id,username,country").eq("user_id",user.id).maybeSingle();
    if (profileError) { setMessage("Unable to check membership. Please try again."); setPhase("error"); return; }
    if (!profile) {
      setUsername(typeof user.user_metadata?.requested_username === "string" ? user.user_metadata.requested_username : "");
      setCountry(typeof user.user_metadata?.requested_country === "string" ? user.user_metadata.requested_country : "");
      setPhase("profile"); return;
    }
    const { data: roomData, error: roomsError } = await client.from("forum_rooms").select("id,title,description").order("id");
    if (roomsError || !roomData?.length) { setMessage("Your account may be suspended or unavailable. Contact the moderators."); setPhase("error"); return; }
    setUsername((profile as Profile).username);
    setRooms((roomData ?? []) as Room[]);
    setPhase("ready");
    const initial = roomData.find(room => room.id === "journey") ?? roomData[0];
    setRoomId(initial.id);
    await loadPosts(initial.id);
  }, [loadPosts]);

  useEffect(() => {
    const { data: { subscription } } = getSupabaseBrowser().auth.onAuthStateChange(event => {
      if (event === "INITIAL_SESSION") queueMicrotask(() => void initialize());
      if (event === "SIGNED_OUT") window.location.replace("/join");
    });
    return () => subscription.unsubscribe();
  }, [initialize]);

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();setMessage("");
    if (!/^[A-Za-z0-9_]{3,24}$/.test(username)) {setMessage("Username must be 3 to 24 letters, numbers or underscores.");return;}
    if (!country.trim()) {setMessage("Country is required. Select your country.");return;}
    if (busy) return;
    setBusy(true);setAction("activating");
    const {data:check}=await getSupabaseBrowser().rpc("check_member_username",{candidate:username});
    if (check && !check.available) {setBusy(false);setAction(null);setSuggestions(check.suggestions ?? []);setMessage("Username already taken. Choose an available suggestion.");return;}
    const {error}=await getSupabaseBrowser().from("member_profiles")
      .insert({user_id:userId,username,country:country.trim() || null});
    setBusy(false);setAction(null);
    if(error){setMessage(error.code==="23505"?"A profile or username already exists. Sign out and sign back in to check access.":"Unable to create your profile. Please try again.");return;}
    await initialize();
  }

  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft.trim() || draft.length>2000 || busy) return;
    setBusy(true);setAction("posting");setMessage("Publishing your message...");
    const {error}=await getSupabaseBrowser().from("forum_posts")
      .insert({room_id:roomId,author_id:userId,body:draft.trim(),reply_to_id:replyTo?.id ?? null});
    if(error){setBusy(false);setAction(null);setMessage("Unable to publish. Check your membership and try again.");return;}
    setDraft("");setReplyTo(null);const loaded = await loadPosts(roomId);
    setBusy(false);setAction(null);setMessage(loaded ? "Your message was posted successfully." : "Message posted. Refresh to see it.");
  }

  async function report(postId:number) {
    const reason=window.prompt("Briefly describe the concern (10 to 500 characters).");
    if(!reason)return;
    if(reason.trim().length<10 || reason.trim().length>500){setMessage("Report reason must be 10 to 500 characters.");return;}
    const {error}=await getSupabaseBrowser().from("forum_reports")
      .insert({post_id:postId,reporter_id:userId,reason:reason.trim()});
    if(error){setMessage("Unable to submit this report, or you have already reported this post.");return;}
    setReported(previous=>[...previous,postId]);setMessage("Thank you. Your report has been submitted for review.");
  }

  async function signOut() {
    if (busy) return;
    setBusy(true);setAction("signing-out");
    const {error}=await getSupabaseBrowser().auth.signOut();
    setBusy(false);setAction(null);
    if(error){setMessage("Unable to sign out. Please try again.");return;}
    setPhase("guest");setPosts([]);setUserId("");
  }

  async function refreshPosts() {
    if (busy) return;
    setBusy(true);setAction("refreshing");setMessage("Refreshing messages...");
    const loaded = await loadPosts(roomId);
    setBusy(false);setAction(null);if (loaded) setMessage("Messages refreshed.");
  }

  return <main id="main-content" className="min-h-screen bg-[#10100f] px-6 py-10 text-[#f4f0e7] md:px-12">
    <div className="mx-auto max-w-[1300px]">
      <header className="flex flex-wrap items-center justify-between gap-5 border-b border-white/20 pb-8">
        <Link href="/" className="text-xl font-black tracking-[-.05em]">MR. MONEY <span className="text-[#bda786]">FC USA.</span></Link>
        <div className="flex items-center gap-6"><Link href="/updates" className="text-xs font-bold tracking-[.1em] text-[#bda786]">THE DISPATCH</Link>{(phase==="ready"||phase==="profile")&&<button disabled={busy} onClick={signOut} className="text-xs font-bold tracking-[.1em] transition-opacity hover:opacity-70 active:opacity-40 disabled:cursor-wait disabled:opacity-40">{action==="signing-out"?"SIGNING OUT...":"SIGN OUT"}</button>}</div>
      </header>
      <p className="mt-16 text-xs font-bold tracking-[.22em] text-[#bda786]">THE INNER CIRCLE / PRIVATE</p>
      <h1 className="mt-5 text-[clamp(3.5rem,8vw,7rem)] font-black leading-[.95] tracking-[-.07em]">THE FAMILY.</h1>
      {phase==="loading"&&<p className="mt-10 text-[#c2b9ac]">Checking your membership...</p>}
      {phase==="guest"&&<div className="mt-12 max-w-xl border-t border-[#bda786] pt-8"><h2 className="text-2xl font-black">MEMBERS ONLY.</h2><p className="mt-5 text-sm leading-7 text-[#c2b9ac]">Join free and verify your email to enter the private fan rooms. Visitors cannot view discussions.</p><Link href="/join" className="mt-9 inline-block bg-[#bda786] px-8 py-4 text-xs font-bold tracking-[.12em] text-[#10100f]">JOIN OR SIGN IN</Link></div>}
      {phase==="error"&&<div className="mt-10"><p role="alert" className="text-[#e3c99f]">{message}</p><button onClick={()=>{setPhase("loading");void initialize();}} className="mt-5 border border-[#bda786] px-6 py-3 text-sm">RETRY</button><button onClick={signOut} className="ml-4 text-sm underline">SIGN OUT</button></div>}
      {phase==="profile"&&<section className="mt-12 max-w-lg"><h2 className="text-2xl font-black">COMPLETE YOUR PROFILE.</h2><p className="mt-4 text-sm leading-7 text-[#c2b9ac]">Your email is verified. Choose a unique username to activate your free membership.</p><form onSubmit={saveProfile} className="mt-8 flex flex-col gap-6"><label className="text-xs font-bold">USERNAME <span className="text-[#e3c99f]">*</span><input required minLength={3} maxLength={24} pattern="[A-Za-z0-9_]{3,24}" value={username} onChange={e=>{setUsername(e.target.value);setSuggestions([]);}} className="mt-2 w-full border border-white/20 bg-white/5 p-4 text-base"/></label><CountryPicker value={country} onChange={setCountry}/>{suggestions.length>0 && <p className="text-sm text-[#e3c99f]">Available usernames: {suggestions.map(name=><button type="button" key={name} onClick={()=>{setUsername(name);setSuggestions([]);setMessage("");}} className="mr-3 underline">@{name}</button>)}</p>}<button disabled={busy} className="bg-[#bda786] px-6 py-4 text-sm font-bold text-[#10100f] transition-all hover:brightness-110 active:scale-[.98] active:brightness-75 disabled:cursor-wait disabled:bg-[#756c60] disabled:text-[#d2cbc0]"> {action==="activating"?"ACTIVATING...":"ACTIVATE MEMBERSHIP"}</button></form><p role="status" className="mt-5 text-sm text-[#e3c99f]">{message}</p></section>}
      {phase==="ready"&&<section className="mt-12"><p className="text-sm text-[#c2b9ac]">Welcome, <strong className="text-[#e3c99f]">@{username}</strong>. This space is for verified members only.</p><div className="mt-10 grid gap-10 lg:grid-cols-[300px_1fr]"><nav aria-label="Private discussion rooms" className="flex flex-col gap-3">{rooms.map(room=><button key={room.id} disabled={busy} onClick={()=>{setPosts([]);setReplyTo(null);setRoomId(room.id);setMessage("");void loadPosts(room.id);}} aria-current={roomId===room.id?"page":undefined} className={`border p-5 text-left ${roomId===room.id?"border-[#bda786] bg-[#bda786]/10":"border-white/15 hover:border-[#bda786]/60"}`}><span className="block text-lg font-black">{room.title.toUpperCase()}</span><span className="mt-2 block text-xs leading-5 text-[#c2b9ac]">{room.description}</span></button>)}</nav><div><h2 className="text-2xl font-black">{rooms.find(room=>room.id===roomId)?.title.toUpperCase()}</h2><div className="mt-7 min-h-48 border-y border-white/15 py-6">{posts.length===0?<p className="text-sm text-[#c2b9ac]">No messages yet. Start the conversation.</p>:groupThreadPosts(posts).map(post=>{const parent=post.reply_to_id?posts.find(item=>item.id===post.reply_to_id):null;return <article key={post.id} id={`post-${post.id}`} className={`border-b border-white/10 py-5 ${post.depth>0?"ml-4 border-l-2 border-[#bda786]/40 pl-4 sm:ml-8":""}`}><p className="text-xs text-[#bda786]"><strong>@{authorNames[post.author_id] ?? (post.author_id===userId?username:"Member")}</strong>{post.author_id===userId?" (you)":""} · {new Date(post.created_at).toLocaleString()}</p>{post.reply_to_id&&<p className="mt-2 text-xs text-[#c2b9ac]">Reply to {parent?`@${authorNames[parent.author_id] ?? "Member"}`:"an earlier message"}</p>}<p className="mt-3 whitespace-pre-wrap break-words text-sm leading-7">{post.body}</p><div className="mt-3 flex gap-5"><button type="button" onClick={()=>{setReplyTo(post);setMessage("");document.getElementById("forum-message")?.focus();}} className="text-xs text-[#d6bc94] underline">REPLY</button>{post.author_id!==userId&&<button disabled={reported.includes(post.id)} onClick={()=>void report(post.id)} className="text-xs text-[#bcb3a6] underline disabled:opacity-50">REPORT</button>}</div></article>})}</div><form onSubmit={publish} className="mt-7">{replyTo&&<div className="mb-4 flex items-center justify-between border-l-2 border-[#bda786] bg-white/5 px-4 py-3 text-xs"><span>Replying to @{authorNames[replyTo.author_id] ?? (replyTo.author_id===userId?username:"Member")}</span><button type="button" onClick={()=>setReplyTo(null)} className="underline">CANCEL REPLY</button></div>}<label htmlFor="forum-message" className="text-xs font-bold tracking-[.12em]">YOUR MESSAGE</label><textarea id="forum-message" value={draft} onChange={e=>setDraft(e.target.value)} maxLength={2000} required rows={4} className="mt-3 w-full border border-white/20 bg-white/5 p-4 text-base" placeholder={replyTo?"Write your reply...":"Add something meaningful to the conversation..."}/><div className="mt-4 flex flex-wrap items-center justify-between gap-5"><span className="text-xs text-[#bcb3a6]">{draft.length}/2000 characters</span><button disabled={busy||!draft.trim()} className="bg-[#bda786] px-7 py-4 text-xs font-bold tracking-[.1em] text-[#10100f] transition-all hover:brightness-110 active:scale-[.98] active:brightness-75 disabled:cursor-wait disabled:bg-[#756c60] disabled:text-[#d2cbc0]">{action==="posting"?"POSTING...":replyTo?"POST REPLY":"POST MESSAGE"}</button></div></form><p role="status" aria-live="polite" className="mt-5 text-sm text-[#e3c99f]">{message}</p><button disabled={busy} onClick={()=>void refreshPosts()} className="mt-3 text-xs text-[#bda786] underline transition-opacity hover:opacity-70 active:opacity-40 disabled:cursor-wait disabled:opacity-40">{action==="refreshing"?"REFRESHING...":"REFRESH MESSAGES"}</button></div></div></section>}
      <footer className="mt-28 border-t border-white/15 py-9 text-xs leading-6 text-[#aaa094]">Respect the community. <Link href="/community-guidelines" className="underline">Guidelines</Link> · <Link href="/privacy" className="underline">Privacy</Link> · Independent and not affiliated with Asake.</footer>
    </div>
  </main>;
}
