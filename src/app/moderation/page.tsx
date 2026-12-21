"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getSupabaseBrowser } from "@/lib/supabase/browser";

type Report = { id: number; post_id: number; reason: string; created_at: string };
type DirectoryMember = { user_id:string; username:string; country:string; joined_at:string; suspended_at:string|null };
type Post = { id: number; body: string; room_id: string; removed_at: string | null; created_at: string };

export default function ModerationPage() {
  const [phase,setPhase] = useState<"loading"|"denied"|"ready">("loading");
  const [reports,setReports] = useState<Report[]>([]);
  const [directory,setDirectory] = useState<DirectoryMember[]>([]);
  const [directoryStatus,setDirectoryStatus] = useState<"idle"|"loading"|"ready"|"unavailable">("idle");
  const [memberSearch,setMemberSearch] = useState("");
  const [memberAction,setMemberAction] = useState<string|null>(null);
  const [memberReason,setMemberReason] = useState("");
  const [memberActionMessage,setMemberActionMessage] = useState("");
  const [posts,setPosts] = useState<Post[]>([]);
  const [reportedPosts,setReportedPosts] = useState<Post[]>([]);
  const [busy,setBusy] = useState<number|null>(null);
  const [tab,setTab] = useState<"overview"|"posts"|"reports"|"members">("overview");
  const [postSearch,setPostSearch] = useState("");
  const [reportSearch,setReportSearch] = useState("");
  const [reportFilter,setReportFilter] = useState<"all"|"visible"|"removed"|"missing">("all");
  const [postFilter,setPostFilter] = useState<"all"|"visible"|"removed">("all");
  const [message,setMessage] = useState("");

  const filteredReports=reports.filter(report=>{
    const post=reportedPosts.find(p=>p.id===report.post_id)??posts.find(p=>p.id===report.post_id);
    const status=post?(post.removed_at?"removed":"visible"):"missing";
    const matchesStatus=reportFilter==="all"||reportFilter===status;
    const query=reportSearch.trim().toLowerCase();
    return matchesStatus&&(!query||report.reason.toLowerCase().includes(query)||String(report.id)===query||String(report.post_id)===query||(post?.body.toLowerCase().includes(query)??false));
  });
  const filteredMembers=directory.filter(m=>(m.username+" "+m.country).toLowerCase().includes(memberSearch.trim().toLowerCase()));
  const filteredPosts=posts.filter(post=>(postFilter==="all"||(postFilter==="visible"?!post.removed_at:!!post.removed_at)) && (post.body.toLowerCase().includes(postSearch.trim().toLowerCase())||post.room_id.toLowerCase().includes(postSearch.trim().toLowerCase())||String(post.id)===postSearch.trim()));

  async function loadDirectory() {
    setDirectoryStatus("loading");
    const {data,error}=await getSupabaseBrowser().rpc("super_admin_member_directory");
    if(error){setDirectoryStatus("unavailable");return;}
    setDirectory((data??[]) as DirectoryMember[]);
    setDirectoryStatus("ready");
  }

  async function changeMemberSuspension(member:DirectoryMember) {
    if(busy!==null || memberAction!==member.user_id)return;
    const reason=memberReason.trim();
    if(reason.length<5||reason.length>500){setMemberActionMessage("Please enter a reason between 5 and 500 characters.");return;}
    const suspend=!member.suspended_at;
    if(!window.confirm(`Confirm ${suspend?"suspension":"restoration"} of @${member.username}? This action is recorded for accountability.`))return;
    setBusy(-1);setMemberActionMessage("");
    const {data,error}=await getSupabaseBrowser().rpc("super_admin_set_member_suspension",{
      target_user_id:member.user_id,
      should_suspend:suspend,
      action_reason:reason
    });
    if(error){setMemberActionMessage("Member management is unavailable or this action was denied. No change has been confirmed.");}
    else if(data!==true){setMemberActionMessage("No status change was made. Refresh the directory to check the current status.");}
    else{setMemberActionMessage(`@${member.username} ${suspend?"suspended":"restored"} successfully.`);setMemberAction(null);setMemberReason("");await loadDirectory();}
    setBusy(null);
  }

  async function refresh() {
    const client=getSupabaseBrowser();
    const [r,p]=await Promise.all([
      client.from("forum_reports").select("id,post_id,reason,created_at").order("created_at",{ascending:false}).limit(100),
      client.from("forum_posts").select("id,body,room_id,removed_at,created_at").order("created_at",{ascending:false}).limit(200),
    ]);
    if(r.error || p.error){setMessage("Unable to load moderation data. Please refresh.");return;}
    setMessage("");
    setReports(r.data ?? []);setPosts(p.data ?? []);
    const missingIds=(r.data??[]).map(report=>report.post_id).filter(id=>!(p.data??[]).some(post=>post.id===id));
    if(missingIds.length===0){setReportedPosts([]);return;}
    const {data:older,error:olderError}=await client.from("forum_posts").select("id,body,room_id,removed_at,created_at").in("id",Array.from(new Set(missingIds)));
    if(olderError){setReportedPosts([]);setMessage("Some reported posts could not be retrieved. Try refreshing.");return;}
    setReportedPosts(older??[]);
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
      <h1 className="mt-5 text-[clamp(2.5rem,7vw,5.5rem)] font-black tracking-[-.07em]">STAFF OPERATIONS.</h1>
      {phase==="loading" && <p className="mt-12 text-[#bcb3a6]" role="status">Checking staff access...</p>}
      {phase==="denied" && <p className="mt-12 text-[#bcb3a6]">Staff access is restricted. <a href="/staff/login" className="text-[#d6bc94] underline">Staff Sign In</a></p>}
      {phase==="ready" && <>
        <p className="mt-5 max-w-2xl text-sm leading-7 text-[#bcb3a6]">Oversee community discussions, review reports, and moderate posts. Every action is protected by database permissions.</p>
        <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3" aria-label="Community activity overview">
          {([["FORUM POSTS",posts.length],["ACTIVE POSTS",posts.filter(p=>!p.removed_at).length],["REPORTS",reports.length]] as const).map(([label,value])=><div key={label} className="border border-white/15 bg-white/[.03] p-5"><p className="text-[10px] font-bold tracking-[.15em] text-[#bda786]">{label}</p><p className="mt-3 text-4xl font-black tabular-nums">{value}</p></div>)}
        </div>
        <p className="mt-3 text-xs text-[#9d9387]">Recent activity window: up to 200 posts and 100 reports. Counts are not lifetime totals.</p>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/20 pb-5">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Staff dashboard sections">
            {(["overview","posts","reports","members"] as const).map(value=><button key={value} type="button" onClick={()=>{setTab(value);if(value==="members"&&directoryStatus==="idle")void loadDirectory();}} aria-pressed={tab===value} className={`border px-5 py-3 text-xs font-bold uppercase tracking-[.1em] transition ${tab===value?"border-[#bda786] bg-[#bda786] text-[#10100f]":"border-white/20 text-[#d6bc94] hover:border-[#bda786]"}`}>{value==="posts"?"All posts":value==="reports"?"Reports":value==="members"?"Members":"Overview"}</button>)}
          </div>
          <button type="button" disabled={busy!==null} onClick={()=>void refresh()} className="text-xs font-bold text-[#d6bc94] underline disabled:opacity-40">REFRESH DATA</button>
        </div>
        {message && <p role="status" className="mt-5 text-sm text-[#d6bc94]">{message}</p>}
        {tab==="overview" && <div className="grid gap-5 py-10 md:grid-cols-2">
          <div className="border border-white/15 p-7"><p className="text-xs font-bold tracking-[.15em] text-[#bda786]">POST MODERATION</p><h2 className="mt-5 text-2xl font-black">Review discussions.</h2><p className="mt-3 text-sm leading-7 text-[#bcb3a6]">See all recent posts, including those without reports. Remove posts that violate community guidelines.</p><button type="button" onClick={()=>setTab("posts")} className="mt-7 border border-[#bda786] px-5 py-3 text-xs font-bold text-[#e5d2b4]">OPEN ALL POSTS</button></div>
          <div className="border border-white/15 p-7"><p className="text-xs font-bold tracking-[.15em] text-[#bda786]">MEMBER REPORTS</p><h2 className="mt-5 text-2xl font-black">{reports.length===0?"No reports pending.":"Review submitted reports."}</h2><p className="mt-3 text-sm leading-7 text-[#bcb3a6]">Review submitted reports and take action when appropriate. Reports are retained as history, not marked resolved automatically.</p><button type="button" onClick={()=>setTab("reports")} className="mt-7 border border-[#bda786] px-5 py-3 text-xs font-bold text-[#e5d2b4]">OPEN REPORTS</button></div>
        </div>}
        {tab==="members" && <section aria-label="Member directory" className="py-8">
          <h2 className="text-xl font-black">MEMBER DIRECTORY</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#bcb3a6]">Super Admin-only read access. Member suspension and role changes are not available from this view.</p>
          <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
            <label className="w-full max-w-md text-xs font-bold tracking-[.1em] text-[#bda786]">FIND MEMBER<input type="search" value={memberSearch} onChange={e=>setMemberSearch(e.target.value)} placeholder="Username or country" className="mt-2 w-full border border-white/20 bg-white/5 px-4 py-3 text-base font-normal tracking-normal text-[#f4f0e7] placeholder:text-[#a89d8e]"/></label>
            <button type="button" disabled={directoryStatus==="loading"} onClick={()=>void loadDirectory()} className="border border-[#bda786] px-5 py-3 text-xs font-bold text-[#e5d2b4] disabled:opacity-40">REFRESH MEMBERS</button>
          </div>
          {memberActionMessage&&<p role="status" className="mt-5 text-sm text-[#e3c99f]">{memberActionMessage}</p>}
          {directoryStatus==="loading"&&<p role="status" className="mt-8 text-sm text-[#bcb3a6]">Loading authorized member directory...</p>}
          {directoryStatus==="unavailable"&&<p role="alert" className="mt-8 text-sm text-[#e3c99f]">Member directory is not available yet. Its database permission must be activated before this feature can be used.</p>}
          {directoryStatus==="ready"&&<><p className="mt-6 text-xs text-[#9d9387]">Showing {filteredMembers.length} of {directory.length} loaded members. Directory limited to 500 newest member profiles; staff accounts are excluded.</p><div className="mt-4 divide-y divide-white/15">{filteredMembers.map(m=><article key={m.user_id} className="flex flex-wrap items-center justify-between gap-3 py-5"><div><p className="text-base font-bold text-[#f4f0e7]">@{m.username}</p><p className="mt-2 text-xs text-[#bcb3a6]">{m.country} · Joined {new Date(m.joined_at).toLocaleDateString()}</p></div><div className="flex flex-wrap items-center gap-4"><span className="text-xs font-bold tracking-[.12em] text-[#bda786]">{m.suspended_at?"SUSPENDED":"ACTIVE"}</span><button type="button" onClick={()=>{setMemberAction(memberAction===m.user_id?null:m.user_id);setMemberReason("");setMemberActionMessage("");}} className="border border-white/25 px-4 py-2 text-xs font-bold text-[#e5d2b4]">{memberAction===m.user_id?"CANCEL":m.suspended_at?"RESTORE MEMBER":"SUSPEND MEMBER"}</button></div>{memberAction===m.user_id&&<div className="w-full border-l-2 border-[#bda786] bg-white/[.03] p-5"><label className="block text-xs font-bold tracking-[.1em] text-[#bda786]">REQUIRED REASON<textarea value={memberReason} onChange={e=>setMemberReason(e.target.value)} maxLength={500} rows={3} placeholder="Explain the reason for this action (5 to 500 characters)" className="mt-3 w-full border border-white/20 bg-[#191714] p-3 text-base font-normal tracking-normal text-[#f4f0e7]"/></label><button type="button" disabled={busy!==null||memberReason.trim().length<5} onClick={()=>void changeMemberSuspension(m)} className="mt-4 border border-[#bda786] px-5 py-3 text-xs font-bold text-[#e5d2b4] disabled:cursor-not-allowed disabled:opacity-40">{busy===-1?"PROCESSING...":m.suspended_at?"CONFIRM RESTORATION":"CONFIRM SUSPENSION"}</button></div>}</article>)}</div>{filteredMembers.length===0&&<p className="mt-6 text-sm text-[#bcb3a6]">{directory.length===0?"No member profiles available.":"No members match your search."}</p>}</>}
        </section>}
        {tab==="posts" && <section aria-label="Recent community posts" className="py-8"><h2 className="text-xl font-black">ALL RECENT POSTS</h2><div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]"><label className="text-xs font-bold tracking-[.1em] text-[#bda786]">SEARCH POSTS<input type="search" value={postSearch} onChange={e=>setPostSearch(e.target.value)} placeholder="Search text, room or post ID" className="mt-2 w-full border border-white/20 bg-white/5 px-4 py-3 text-base font-normal tracking-normal text-[#f4f0e7] placeholder:text-[#a89d8e]"/></label><label className="text-xs font-bold tracking-[.1em] text-[#bda786]">STATUS<select value={postFilter} onChange={e=>setPostFilter(e.target.value as "all"|"visible"|"removed")} className="mt-2 block w-full border border-white/20 bg-[#191714] px-4 py-3 text-base font-normal tracking-normal text-[#f4f0e7]"><option value="all">All</option><option value="visible">Visible</option><option value="removed">Removed</option></select></label></div>{posts.length===0&&<p className="mt-8 text-sm text-[#bcb3a6]">No posts yet.</p>}{posts.length>0&&filteredPosts.length===0&&<p className="mt-8 text-sm text-[#bcb3a6]">No posts match the selected filters.</p>}<p className="mt-5 text-xs text-[#9d9387]">Showing {filteredPosts.length} of {posts.length} recent posts.</p><div className="mt-5 divide-y divide-white/15">{filteredPosts.map(post=><article key={post.id} className="py-7"><p className="text-xs tracking-[.12em] text-[#bda786]">POST #{post.id} · {post.room_id} · {post.removed_at?"REMOVED":"VISIBLE"}</p><p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-[#e0d5c7]">{post.body}</p><p className="mt-3 text-xs text-[#9d9387]">{new Date(post.created_at).toLocaleString()}</p>{!post.removed_at&&<button type="button" disabled={busy!==null} onClick={()=>void removePost(post.id)} className="mt-5 border border-[#bda786] px-5 py-3 text-xs font-bold tracking-[.1em] text-[#e5d2b4] disabled:opacity-40">{busy===post.id?"REMOVING...":"REMOVE POST"}</button>}</article>)}</div></section>}
        {tab==="reports" && <section aria-label="Member reports" className="py-8"><h2 className="text-xl font-black">RECENT REPORTS · {reports.length}</h2><div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]"><label className="text-xs font-bold tracking-[.1em] text-[#bda786]">SEARCH REPORTS<input type="search" value={reportSearch} onChange={e=>setReportSearch(e.target.value)} placeholder="Reason, post text or ID" className="mt-2 w-full border border-white/20 bg-white/5 px-4 py-3 text-base font-normal tracking-normal text-[#f4f0e7] placeholder:text-[#a89d8e]"/></label><label className="text-xs font-bold tracking-[.1em] text-[#bda786]">POST STATUS<select value={reportFilter} onChange={e=>setReportFilter(e.target.value as "all"|"visible"|"removed"|"missing")} className="mt-2 block w-full border border-white/20 bg-[#191714] px-4 py-3 text-base font-normal tracking-normal text-[#f4f0e7]"><option value="all">All reports</option><option value="visible">Visible post</option><option value="removed">Removed post</option><option value="missing">Post unavailable</option></select></label></div>{reports.length===0&&<p className="mt-8 text-sm text-[#bcb3a6]">No reports submitted yet.</p>}{reports.length>0&&filteredReports.length===0&&<p className="mt-8 text-sm text-[#bcb3a6]">No reports match your filters.</p>}<p className="mt-5 text-xs text-[#9d9387]">Showing {filteredReports.length} of {reports.length} recent reports.</p><div className="mt-5 divide-y divide-white/15">{filteredReports.map(report=>{const post=reportedPosts.find(p=>p.id===report.post_id)??posts.find(p=>p.id===report.post_id);return <article key={report.id} className="py-8"><p className="text-xs tracking-[.12em] text-[#bda786]">REPORT #{report.id} · POST #{report.post_id}</p><p className="mt-3 text-sm text-[#e0d5c7]">Reason: {report.reason}</p>{post?<><p className="mt-4 whitespace-pre-wrap break-words border-l-2 border-[#bda786] pl-5 text-sm leading-7 text-[#bcb3a6]">{post.body}</p><p className="mt-3 text-xs text-[#9d9387]">Room: {post.room_id} · {post.removed_at?"Removed":"Visible"}</p>{!post.removed_at&&<button type="button" disabled={busy!==null} onClick={()=>void removePost(post.id)} className="mt-5 border border-[#bda786] px-5 py-3 text-xs font-bold tracking-[.1em] text-[#e5d2b4] disabled:opacity-40">{busy===post.id?"REMOVING...":"REMOVE POST"}</button>}</>:<p className="mt-4 text-xs text-[#bcb3a6]">Reported post is unavailable or access is restricted.</p>}</article>})}</div></section>}
      </>}
    </div>
  </main>;
}
