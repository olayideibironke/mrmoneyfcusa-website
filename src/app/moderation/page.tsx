"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabaseBrowser } from "@/lib/supabase/browser";

type Report = { id: number; post_id: number; reason: string; created_at: string };
type Post = { id: number; body: string; room_id: string; removed_at: string | null; created_at: string };

export default function ModerationPage() {
  const [phase,setPhase] = useState<"loading"|"denied"|"ready">("loading");
  const [reports,setReports] = useState<Report[]>([]);
  const [posts,setPosts] = useState<Post[]>([]);
  const [busy,setBusy] = useState<number|null>(null);
  const [message,setMessage] = useState("");

  async function refresh() {
    const client=getSupabaseBrowser();
    const [r,p]=await Promise.all([
      client.from("forum_reports").select("id,post_id,reason,created_at").order("created_at",{ascending:false}).limit(100),
      client.from("forum_posts").select("id,body,room_id,removed_at,created_at").order("created_at",{ascending:false}).limit(200),
    ]);
    if(r.error || p.error){setMessage("Unable to load moderation data.");return;}
    setReports(r.data ?? []);setPosts(p.data ?? []);
  }

  useEffect(()=>{
    let mounted=true;
    async function init(){
      const client=getSupabaseBrowser();
      const {data:user,error:userError}=await client.auth.getUser();
      if(userError || !user.user?.email_confirmed_at){if(mounted)setPhase("denied");return;}
      const {data,error}=await client.rpc("is_community_moderator");
      if(!mounted)return;
      if(error || data!==true){setPhase("denied");return;}
      setPhase("ready");
      await refresh();
    }
    const { data: { subscription } } = getSupabaseBrowser().auth.onAuthStateChange(event => {
      if (event === "SIGNED_OUT") window.location.replace("/sign-in");
    });
    void init();
    return ()=>{mounted=false;subscription.unsubscribe();};
  },[]);

  async function signOut(){
    const {error}=await getSupabaseBrowser().auth.signOut();
    if(error){setMessage("Unable to sign out. Please try again.");return;}
    window.location.assign("/sign-in");
  }

  async function removePost(id:number){
    if(busy!==null)return;
    if(!window.confirm("Remove this message from member discussions?"))return;
    setBusy(id);setMessage("");
    const {error}=await getSupabaseBrowser().from("forum_posts").update({removed_at:new Date().toISOString()}).eq("id",id).is("removed_at",null).select("id").single();
    if(error){setMessage("Unable to remove message. Please try again.");}
    else {setMessage("Message removed from member discussions.");await refresh();}
    setBusy(null);
  }

  return <main id="main-content" className="min-h-screen bg-[#10100f] px-6 py-12 text-[#f4f0e7] md:px-12">
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-5 border-b border-white/20 pb-8">
        <Link href="/" className="text-xl font-black tracking-[-.05em]">MR. MONEY <span className="text-[#bda786]">FC USA.</span></Link>
        <button type="button" onClick={()=>void signOut()} className="text-xs font-bold tracking-[.12em] text-[#bda786]">STAFF SIGN OUT</button>
      </div>
      <p className="mt-16 text-xs font-bold tracking-[.2em] text-[#bda786]">STAFF / PRIVATE OPERATIONS</p>
      <h1 className="mt-5 text-[clamp(2.5rem,7vw,5.5rem)] font-black tracking-[-.07em]">MODERATION.</h1>
      {phase==="loading" && <p className="mt-12 text-[#bcb3a6]" role="status">Checking staff access...</p>}
      {phase==="denied" && <p className="mt-12 text-[#bcb3a6]">Staff access is restricted. <a href="/staff/login" className="text-[#d6bc94] underline">Staff Sign In</a></p>}
      {phase==="ready" && <>
        <p className="mt-5 max-w-2xl text-sm leading-7 text-[#bcb3a6]">Review member reports and remove posts that violate community guidelines. Actions are enforced by database permissions.</p>
        <div className="mt-9 flex items-center justify-between border-y border-white/20 py-5">
          <p className="text-xs font-bold tracking-[.12em] text-[#bda786]">RECENT REPORTS · {reports.length}</p>
          <button type="button" disabled={busy!==null} onClick={()=>void refresh()} className="text-xs font-bold text-[#d6bc94] underline disabled:opacity-40">REFRESH</button>
        </div>
        {message && <p role="status" className="mt-5 text-sm text-[#d6bc94]">{message}</p>}
        {reports.length===0 && <p className="py-14 text-sm text-[#bcb3a6]">No reports submitted yet.</p>}
        <div className="divide-y divide-white/15">
          {reports.map(report=>{
            const post=posts.find(p=>p.id===report.post_id);
            return <article key={report.id} className="py-8">
              <p className="text-xs tracking-[.12em] text-[#bda786]">REPORT #{report.id} · POST #{report.post_id}</p>
              <p className="mt-3 text-sm text-[#e0d5c7]">Reason: {report.reason}</p>
              {post ? <>
                <p className="mt-4 whitespace-pre-wrap break-words border-l-2 border-[#bda786] pl-5 text-sm leading-7 text-[#bcb3a6]">{post.body}</p>
                <p className="mt-3 text-xs text-[#9d9387]">Room: {post.room_id} · {post.removed_at ? "Removed" : "Visible"}</p>
                {!post.removed_at && <button type="button" disabled={busy!==null} onClick={()=>void removePost(post.id)} className="mt-5 border border-[#bda786] px-5 py-3 text-xs font-bold tracking-[.1em] text-[#e5d2b4] transition hover:bg-[#bda786] hover:text-[#10100f] disabled:cursor-wait disabled:opacity-40">{busy===post.id?"REMOVING...":"REMOVE POST"}</button>}
              </> : <p className="mt-4 text-xs text-[#bcb3a6]">Post not in the recent moderation window.</p>}
            </article>;
          })}
        </div>
      </>}
    </div>
  </main>;
}
