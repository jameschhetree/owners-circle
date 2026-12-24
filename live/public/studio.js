const episodes=[{"n":"Ep. 08","g":"Riz Tha Great","t":"Building DMVWholesale Dept, Losing 100+ Pounds & GTA Stories","d":"47:01","id":"TbPTeoAuCu0","s":"Riz Tha Great on building DMVWholesale Dept, losing more than 100 pounds, and his GTA stories."},{"n":"Ep. 07","g":"Jaco","t":"Behind the Business Mask: Jaco on His Immigrant Mindset, Entrepreneurship & AI","d":"32:38","id":"EwMJ1-6F_CA","s":"Jaco on growing up in a village, how his immigrant experience shaped his approach to business, and where AI fits in."},{"n":"Ep. 06","g":"Champ Powell","t":"Building Brands, Athlete Management & Creating Opportunities","d":"56:37","id":"5YnRv_YfU5E","s":"The Imperial Sports Agency founder on athlete branding, relationships and opening doors in sports and entertainment."},{"n":"Ep. 05","g":"Jodieous","t":"From Hooks to Hits: The Discipline Behind Making Music","d":"58:31","id":"pwChjt8ecOY","s":"An artist, songwriter and producer on developing a sound, creative discipline and turning ideas into finished records."},{"n":"Ep. 04","g":"Eclectic","t":"Your Network Can Change Everything","d":"1:28:09","id":"c0nzVO9jPK8","s":"The co-founders of DC's young-entrepreneur community on why who you know shapes what you build."},{"n":"Ep. 03","g":"G. Pack","t":"Betting on Yourself & Building Your Own Lane","d":"1:10:19","id":"1qZTEoDdIg0","s":"A Baltimore portrait artist on turning a craft into a business on his own terms."},{"n":"Ep. 02","g":"LaShonda DeVaughn","t":"Can AI Replace Authors? The Business of Writing & Publishing","d":"50:40","id":"TxRIcqLHmy4","s":"An author and founder of LSDV Productions on the economics of self-publishing and what AI means for writers."},{"n":"Ep. 01","g":"Boss Beez","t":"Leadership, Building Community, and Entrepreneurship","d":"1:15:07","id":"ampuBdNQ2Ao","s":"Where it started: leading people, building community and what entrepreneurship really takes."}],icons={"layout-dashboard":" <svg class=\"lucide lucide-layout-dashboard\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\" /> <rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\" /> <rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\" /> </svg> ","clapperboard":" <svg class=\"lucide lucide-clapperboard\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"m12.296 3.464 3.02 3.956\" /> <path d=\"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z\" /> <path d=\"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" /> <path d=\"m6.18 5.276 3.1 3.899\" /> </svg> ","users":" <svg class=\"lucide lucide-users\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" /> </svg> ","panels-top-left":" <svg class=\"lucide lucide-panels-top-left\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /> <path d=\"M3 9h18\" /> <path d=\"M9 21V9\" /> </svg> ","chart-no-axes-combined":" <svg class=\"lucide lucide-chart-no-axes-combined\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 16v5\" /> <path d=\"M16 14.639V21\" /> <path d=\"M20 10.656V21\" /> <path d=\"m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15\" /> <path d=\"M4 18.463V21\" /> <path d=\"M8 14.656V21\" /> </svg> ","sparkles":" <svg class=\"lucide lucide-sparkles\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /> <path d=\"M20 2v4\" /> <path d=\"M22 4h-4\" /> <circle cx=\"4\" cy=\"20\" r=\"2\" /> </svg> ","handshake":" <svg class=\"lucide lucide-handshake\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"m11 17 2 2a1 1 0 1 0 3-3\" /> <path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\" /> <path d=\"m21 3 1 11h-2\" /> <path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\" /> <path d=\"M3 4h8\" /> </svg> ","wallet":" <svg class=\"lucide lucide-wallet\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" /> <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" /> </svg> ","settings":" <svg class=\"lucide lucide-settings\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" /> </svg> ","log-out":" <svg class=\"lucide lucide-log-out\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"m16 17 5-5-5-5\" /> <path d=\"M21 12H9\" /> <path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" /> </svg> ","menu":" <svg class=\"lucide lucide-menu\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M4 5h16\" /> <path d=\"M4 12h16\" /> <path d=\"M4 19h16\" /> </svg> ","refresh-cw":" <svg class=\"lucide lucide-refresh-cw\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\" /> <path d=\"M21 3v5h-5\" /> <path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\" /> <path d=\"M8 16H3v5\" /> </svg> ","eye":" <svg class=\"lucide lucide-eye\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\" /> <circle cx=\"12\" cy=\"12\" r=\"3\" /> </svg> ","heart":" <svg class=\"lucide lucide-heart\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" /> </svg> ","radio":" <svg class=\"lucide lucide-radio\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M16.247 7.761a6 6 0 0 1 0 8.478\" /> <path d=\"M19.075 4.933a10 10 0 0 1 0 14.134\" /> <path d=\"M4.925 19.067a10 10 0 0 1 0-14.134\" /> <path d=\"M7.753 16.239a6 6 0 0 1 0-8.478\" /> <circle cx=\"12\" cy=\"12\" r=\"2\" /> </svg> ","arrow-up-right":" <svg class=\"lucide lucide-arrow-up-right\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M7 7h10v10\" /> <path d=\"M7 17 17 7\" /> </svg> ","x":" <svg class=\"lucide lucide-x\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" /> </svg> ","download":" <svg class=\"lucide lucide-download\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" /> </svg> ","plus":" <svg class=\"lucide lucide-plus\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 12h14\" /> <path d=\"M12 5v14\" /> </svg> ","pencil":" <svg class=\"lucide lucide-pencil\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /> <path d=\"m15 5 4 4\" /> </svg> ","trash-2":" <svg class=\"lucide lucide-trash-2\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M10 11v6\" /> <path d=\"M14 11v6\" /> <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /> <path d=\"M3 6h18\" /> <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" /> </svg> ","calendar-days":" <svg class=\"lucide lucide-calendar-days\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M8 2v3\" /> <path d=\"M16 2v3\" /> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /> <path d=\"M3 9h18\" /> <path d=\"M8 13h.01\" /> <path d=\"M12 13h.01\" /> <path d=\"M16 13h.01\" /> <path d=\"M8 17h.01\" /> <path d=\"M12 17h.01\" /> <path d=\"M16 17h.01\" /> </svg> ","check":" <svg class=\"lucide lucide-check\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M20 6 9 17l-5-5\" /> </svg> ","list-checks":" <svg class=\"lucide lucide-list-checks\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M13 5h8\" /> <path d=\"M13 12h8\" /> <path d=\"M13 19h8\" /> <path d=\"m3 17 2 2 4-4\" /> <path d=\"m3 7 2 2 4-4\" /> </svg> ","play":" <svg class=\"lucide lucide-play\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" /> </svg> ","circle-check":" <svg class=\"lucide lucide-circle-check\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m16 9-5.5 5.5L8 12\" /> </svg> ","chevron-right":" <svg class=\"lucide lucide-chevron-right\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"m9 18 6-6-6-6\" /> </svg> ","search":" <svg class=\"lucide lucide-search\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"m21 21-4.34-4.34\" /> <circle cx=\"11\" cy=\"11\" r=\"8\" /> </svg> ", "send":" <svg class=\"lucide lucide-send\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\" /> <path d=\"m21.854 2.147-10.94 10.939\" /> </svg> "};
const $=s=>document.querySelector(s), app=$('#app'), modal=$('#modal')
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const icon=n=>icons[n]||'',brand=`<div class="brand"><img src="/logo.jpg" alt=""><div>Owner’s Circle<small>PRODUCER STUDIO</small></div></div>`
async function api(body,onRetry){
 const retryable=!body||body.action==='refresh'
 for(let attempt=0;attempt<(retryable?2:1);attempt++){
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),45000)
  let response
  try{
   response=await fetch('/api/analytics',{...(body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{}),cache:'no-store',signal:controller.signal})
   if(response.status===401&&body?.action!=='login'){
    location.replace('/login')
    const err=Error('Your session expired. Please sign in again.');err.sessionExpired=true;throw err
   }
   const out=await response.json()
   if(!response.ok)throw Error(out.error||'The server is temporarily unavailable.')
   return out
  }catch(err){
   if(err.sessionExpired)throw err
   const interrupted=!response||[408,429,500,502,503,504].includes(response.status)||err.name==='SyntaxError'||err.name==='AbortError'
   if(retryable&&attempt===0&&interrupted){onRetry?.();await new Promise(resolve=>setTimeout(resolve,1000));continue}
   if(retryable&&interrupted)throw Error('Refresh could not connect. Your existing stats are still shown. Try again when your connection is available.')
   throw err
  }finally{clearTimeout(timer)}
 }
}
const menu=['Overview','Episodes','Guests','Content','Intelligence','AI Analyst','Tasks','Sponsorships','Revenue','Outreach','Settings','Weekly brief','Media kit'],glyphs=['layout-dashboard','clapperboard','users','panels-top-left','chart-no-axes-combined','sparkles','list-checks','handshake','wallet','send','settings','calendar-days','download']
let data,board,version,posts=[],all=[],page=0,days=30,scope='all',filter='',sort='views',channel='',episode='',feedback='',refreshNotice='',outreachFilter='',outreachStage='',outreachDue=false
const fmt=n=>n==null||!Number.isFinite(n)?'—':Math.round(n).toLocaleString('en-US'),pct=(a,b)=>b&&a!=null?(100*a/b).toFixed(2)+'%':'—',money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:2})
const sum=(list,k)=>list.reduce((n,p)=>n+(Number(p[k])||0),0),avg=(list,k)=>{let a=list.filter(p=>p[k]!=null);return a.length?sum(a,k)/a.length:null},median=a=>{a=a.filter(n=>n!=null).sort((x,y)=>x-y);return a.length?(a[Math.floor(a.length/2)]+a[Math.ceil(a.length/2)-1])/2:null}
const date=t=>new Date(t).toISOString().slice(0,10),stamp=t=>t?new Date(t).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit',timeZone:'America/New_York'})+' ET':'—',day=86400000
const btn=(a,t,i='',cls='')=>`<button class="${cls}" data-a="${esc(a)}">${icon(i)}${esc(t)}</button>`
const options=(items,val)=>items.map(([k,n])=>`<option value="${esc(k)}" ${String(k)===String(val)?'selected':''}>${esc(n)}</option>`).join('')
const stat=(label,n,sub,i,hero=false)=>`<div class="card stat ${hero?'hero':''}"><div class="between">${label}${icon(i)}</div><b>${n}</b><small>${sub}</small></div>`
const table=(headers,rows)=>rows.length?`<div class="table"><table><thead><tr>${headers.map(h=>'<th>'+h+'</th>').join('')}</tr></thead><tbody>${rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`:'<div class="empty">No matching records in this selection.</div>'
const account=p=>data.rows[p.i],name=p=>account(p).platform+' · @'+account(p).handle
const episodeOpts=episodes.map((e,i)=>[8-i,e.n+' · '+e.g]),epName=n=>episodes[8-Number(n)]?.g||'Unassigned'
const groups=(list,fn)=>Object.entries(Object.groupBy(list,fn)),range=()=>days?date(Date.now()-(days-1)*day):'0000',scopeOK=i=>scope==='all'||(scope==='show'?i<3:i>=3)
const link=p=>/^https:\/\/(?:[\w.-]+\.)?(?:youtube\.com|youtu\.be|instagram\.com|tiktok\.com)\//i.test(p.url)?`<a href="${esc(p.url)}" target="_blank" rel="noreferrer">Open post ${icon('arrow-up-right')}</a>`:'No link'
function enrich(p){
 const title=p.caption.trim().split('\n')[0]||'Untitled '+(p.type||'post'),full=episodes.find(e=>p.key==='0-'+e.id)
 const match=p.caption.match(/\bep(?:isode)?[. #]*0?([1-8])\b/i)
 const found=episodes.filter(e=>p.caption.toLowerCase().includes(e.g.toLowerCase()))
 const guess=full||episodes[8-Number(match?.[1])]||(found.length===1?found[0]:null)
 const tag=board.tags[p.key]||{}
 const ep=tag.ep??(guess?8-episodes.indexOf(guess):0)
 const type=tag.type||(full?'Episode':p.url?.includes('/stories/')?'Story':p.type==='video'?'Clip':'Post')
 const hook=tag.hook||(/^(who|what|why|when|how|where|is|are|do|can|would)\b/i.test(title)||title.includes('?')?'Question':/\d|\$/.test(title)?'Number':'Statement')
 const topic=tag.topic||([['AI',/\b(ai|chatgpt)\b/i],['Money',/\$|money|profit|revenue/i],['Brand',/brand|marketing/i],['Community',/network|community|dmv/i],['Leadership',/leader|team|hiring/i]].find(x=>x[1].test(p.caption))?.[0]||'Other')
 const d7=Object.entries(data.history).find(([d,h])=>Date.parse(d)-Date.parse(date(p.date))===7*day&&h.counts[p.key]!=null)?.[1].counts[p.key]
 return {...p,ep,type,title,topic,hook,d7,tagged:!!tag.ep,actions:sum([p],'likes')+(p.comments||0)+(p.shares||0)+(p.saves||0)}
}
function clips(list,limit=10){
 return table(['Publication','Episode','Views','Likes','Comments','Shares','Saves','Engagement',''],list.slice(0,limit).map(p=>[`<button class="plain clip" style="text-align:left" data-a="post:${esc(p.key)}">${esc(p.title.slice(0,80))}<small>${esc(name(p))} · ${date(p.date)} · ${esc(p.type)}</small></button>`,esc(epName(p.ep)),fmt(p.views),fmt(p.likes),fmt(p.comments),fmt(p.shares),fmt(p.saves),pct(p.actions,p.views),link(p)]))
}
function chart(){
 const first=days?Date.parse(range()):Math.min(...posts.map(p=>Date.parse(date(p.date))),Date.parse(date(Date.now())))
 const len=Math.round((Date.parse(date(Date.now()))-first)/day)+1,step=Math.max(1,Math.ceil(len/31))
 let vals=[]
 for(let j=0;j<len;j+=step){let a=date(first+j*day),b=date(first+(j+step)*day),v=sum(posts.filter(p=>date(p.date)>=a&&date(p.date)<b),'views');vals.push([a,v])}
 const max=Math.max(1,...vals.map(x=>x[1]))
 return `<div class="card"><h2>Views by publish date</h2><small>Lifetime views grouped by ${step===1?'day':step+'-day period'} · Peak ${fmt(max)}</small><div class="chart">${vals.map(([d,v])=>`<button class="bar" aria-label="${d} · ${fmt(v)}" style="height:${Math.max(1,100*v/max)}%"></button>`).join('')}</div><div class="between"><small>${date(first)}</small><small>${date(Date.now())}</small></div></div>`
}
function overview(){
 const rows=data.rows.filter((_,i)=>scopeOK(i)),views=sum(posts,'views'),actions=sum(posts,'actions')
 const publishedEpisodes=posts.filter(p=>p.type==='Episode').length
 const totalEpisodes=all.filter(p=>p.type==='Episode').length
 const episodeLabel=scope==='jaco'?'Host accounts only':publishedEpisodes+' full episode'+(publishedEpisodes===1?'':'s')+(days?' in '+days+' days · '+totalEpisodes+' total':' all time')
 const breakdown=data.rows.map((r,i)=>({...r,i,n:sum(posts.filter(p=>p.i===i),'views')})).filter(r=>scopeOK(r.i)).sort((a,b)=>b.n-a.n)
 const h=Object.keys(data.history).sort().filter(d=>d>=range()),start=data.history[h[0]],end=data.history[h.at(-1)],both=all.filter(p=>start?.counts[p.key]!=null&&end?.counts[p.key]!=null),ids=data.rows.map((_,i)=>i).filter(scopeOK)
 const delta=h.length>1?both.reduce((n,p)=>n+end.counts[p.key]-start.counts[p.key],0):null
 const growth=h.length>1&&ids.every(i=>end.followers[i]!=null&&start.followers[i]!=null)?ids.reduce((n,i)=>n+end.followers[i]-start.followers[i],0):null
 return `<div class="grid">${stat('Views',fmt(views),fmt(posts.filter(p=>p.views!=null).length)+' measured publications','eye',true)}${stat('Followers',fmt(sum(rows,'followers')),growth==null?'Current · includes subscribers':fmt(growth)+' since '+h[0],'users')}${stat('Published',fmt(posts.length),posts.filter(p=>p.type==='Clip').length+' clips<br>'+episodeLabel,'clapperboard')}${stat('Engagement',pct(actions,views),fmt(actions)+' interactions / views','heart')}</div>
 <div class="grid split">${chart()}<div class="card"><h2>Account mix</h2>${breakdown.map(r=>`<div style="margin-top:13px"><div class="between"><small>@${esc(r.handle)}</small><strong>${fmt(r.n)}</strong></div><div class="track"><div style="width:${100*r.n/(views||1)}%;background:${r.i<3?'var(--wine)':'var(--gold)'}"></div></div></div>`).join('')}</div></div>
 <div class="card"><div class="between"><h2>Top publications</h2>${btn('page:3','All content','chevron-right','plain')}</div>${clips([...posts].sort((a,b)=>b.views-a.views),5)}</div>
 <div class="grid two"><div class="card"><h2>Observed view change</h2><b class="money">${fmt(delta)}</b><p>${delta==null?'A second daily reading is needed. Tracking began '+h[0]+'.':h[0]+' to '+h.at(-1)+' · '+both.length+' publications measured on both dates, including older posts.'}</p></div><div class="card"><h2>Production queue</h2>${board.records.filter(r=>r.kind==='Tasks'&&r.status!=='Done').slice(0,4).map(record).join('')||'<p>No open tasks.</p>'}${btn('new:Tasks','Add task','plus')}</div></div>`
}
function episodesView(){
 return '<p class="space"><strong>'+episodes.length+' full episodes in the YouTube catalog.</strong> Views and publication counts below follow your filters.</p><div class="grid two">'+episodes.map((e,i)=>{
 const list=posts.filter(p=>p.ep==8-i), original=data.posts['0-'+e.id]
 return `<button class="card ep" data-a="episode:${8-i}"><img src="https://i.ytimg.com/vi/${e.id}/mqdefault.jpg" alt=""><div><span class="over">${e.n} · ${e.d}</span><h2>${e.g}</h2><small>${original?'YouTube · '+date(original.date):'YouTube'}</small><small>${fmt(sum(list,'views'))} views · ${list.length} posts</small></div></button>`}).join('')+'</div><p>Episode links use YouTube IDs, episode numbers and guest names. Review suggested matches in Content.</p>'
}
function guests(){
 const list=posts.filter(p=>p.type==='Clip'),base=median(list.map(p=>p.views))
 return '<div class="card"><h2>Guest leaderboard</h2><p>Ranked by median lifetime clip views. Baseline is the median across all selected clips.</p>'+table(['Guest','Clips','Median','vs. baseline','Day 7 median','Share rate','Save rate','Completion','Opportunities'],episodes.map((e,i)=>{
 let a=list.filter(p=>p.ep==8-i),m=median(a.map(p=>p.views)),v=sum(a,'views')
 return {m,row:[btn('episode:'+(8-i),e.g,'','plain'),a.length,fmt(m),base&&m!=null?(m/base).toFixed(2)+'×':'—',fmt(median(a.map(p=>p.d7))),pct(sum(a,'shares'),v),pct(sum(a,'saves'),v),pct(avg(a.filter(p=>account(p).platform==='tiktok'&&p.completion>0),'completion'),1),board.records.filter(r=>r.kind==='Sponsorships'&&r.ep==8-i).length]}
 }).sort((a,b)=>(b.m??-1)-(a.m??-1)).map(x=>x.row))+'<p class="fine">Day 7 uses snapshots on the seventh UTC calendar day after publication. Completion uses positive TikTok readings only. Small samples and differing post ages affect rankings.</p></div>'
}
const filtered=()=>posts.filter(p=>(!channel||p.i===+channel)&&(!episode||episode==p.ep)&&[p.caption,p.topic,p.hook,p.type,epName(p.ep)].join(' ').toLowerCase().includes(filter.toLowerCase())).sort((a,b)=>sort==='date'?b.date.localeCompare(a.date):b[sort]-a[sort])
function content(){
 const ep=episodes[8-Number(episode)]
 return `${ep?`<div class="card hero space"><div class="over" style="color:#e1bb7c">${ep.n} · ${ep.d}</div><h2>${ep.g}</h2><p>${esc(ep.t)}</p><a href="https://youtube.com/watch?v=${ep.id}" target="_blank" rel="noreferrer">Watch episode</a> · ${fmt(sum(filtered(),'views'))} views across ${filtered().length} publications</div>`:''}
 <div class="card"><div class="row wrap"><input id="search" class="grow" placeholder="Search captions or tags" value="${esc(filter)}"><select id="channel" aria-label="Account">${options([['','All accounts'],...data.rows.map((r,i)=>[i,'@'+r.handle])],channel)}</select><select id="episode" aria-label="Episode">${options([['','All episodes'],[0,'Unassigned'],...episodeOpts],episode)}</select><select id="sort" aria-label="Sort by">${options(['views','date','shares','likes','comments','saves'].map(k=>[k,'By '+k]),sort)}</select>${btn('export','CSV','download')}</div><p class="fine">Select a title to review the episode, hook, topic and format.</p><div id="results">${clips(filtered(),Infinity)}</div></div>`
}
function intelligence(){
 const a=posts.filter(p=>p.type==='Clip'),w=posts.filter(p=>p.watch>0)
 return `<div class="grid">${stat('Avg. clip views',fmt(avg(a,'views')),a.length+' clips','eye',true)}${stat('Avg. episode views',fmt(avg(posts.filter(p=>p.type==='Episode'),'views')),'Full episodes','play')}${stat('Watch time',w.length?(sum(w,'watch')/3600000).toFixed(1)+' h':'—',w.length+' posts reporting time','radio')}${stat('Shares & saves',fmt(sum(a,'shares')+sum(a,'saves')),'Clips only','heart')}</div><div class="grid two">${['hook','topic','type','platform'].map(key=>`<div class="card"><h2>${({hook:'Opening lines',topic:'Topics',type:'Formats',platform:'Platforms'})[key]}</h2>${table(['Group','Posts','Median views','Shares','Saves'],groups(['hook','topic'].includes(key)?a:posts,p=>key==='platform'?account(p).platform:p[key]).map(([k,v])=>[esc(k),v.length,median(v.map(p=>p.views)),fmt(sum(v,'shares')),fmt(sum(v,'saves'))]).sort((a,b)=>b[2]-a[2]).map(r=>[r[0],r[1],fmt(r[2]),...r.slice(3)]))}</div>`).join('')}</div><p>Hooks and topics use caption patterns until you edit them. Watch time includes only positive reported milliseconds. Platform coverage varies.</p>`
}
function analyst(){
 return `<div class="card"><h2>Ask about the show</h2><p>Search the selected publications by guest, platform or topic. Rank by views, comments, shares or saves.</p><form id="ask" class="row wrap"><input name="q" required class="grow" placeholder="Which Instagram clips got the most shares?" maxlength="220"><button class="primary">Analyze</button></form><div class="row wrap space">${['Top clips by views','Most saved Instagram clips','Top AI clips','Sponsor summary'].map(q=>btn('ask:'+q,q)).join('')}</div><div id="answer"></div></div>`
}
async function analyze(q){
 const dest=$('#answer'),s=q.toLowerCase()
 const platform=['instagram','youtube','tiktok'].find(k=>s.includes(k))
 const guest=episodes.find(e=>s.includes(e.g.toLowerCase())||s.includes(e.g.split(' ')[0].toLowerCase()))
 const metric=/shar/.test(s)?'shares':/sav/.test(s)?'saves':/comment/.test(s)?'comments':/like/.test(s)?'likes':'views'
 const terms=s.match(/\b(ai|money|brand|community|leadership|entrepreneurship|marketing|business|networking|music|real estate|fitness)\b/g)||[]
 const a=posts.filter(p=>(!platform||account(p).platform===platform)&&(!guest||epName(p.ep)===guest.g)&&(!/clips?/.test(s)||p.type==='Clip')&&terms.every(t=>(p.topic+' '+p.caption).toLowerCase().includes(t))).sort((a,b)=>b[metric]-a[metric])
 const summary=`${days?range():'Earliest available'} through ${date(Date.now())} · ${scope==='all'?'Show and host accounts':scope==='show'?'Show only':'Jaco only'}. ${a.length} publications, ${fmt(sum(a,'views'))} lifetime views, ${fmt(sum(a,'shares'))} shares and ${fmt(sum(a,'saves'))} saves. Median views per post: ${fmt(median(a.map(p=>p.views)))}.`
 dest.innerHTML=`<div class="card hero"><h2>${s.includes('sponsor')?'Sponsor summary':'Ranked by '+metric}</h2><p>${summary}</p></div><p id="model">Using local filters and calculations. On-device AI commentary requires an available browser model.</p>${clips(a,5)}`
 if(!a.length||!window.LanguageModel)return
 let session
 try{
 if(await LanguageModel.availability()!=='available')return
 session=await LanguageModel.create()
 const facts=a.slice(0,5).map(p=>[p.type,account(p).platform,p.views,p.shares,p.saves])
 const result=await session.prompt('Answer briefly using only these aggregates and rows (format,platform,views,shares,saves). Flag unavailable evidence. Do not infer causality. '+summary+' '+JSON.stringify(facts)+' Question: '+q)
 dest.querySelector('#model').textContent='On-device analysis · '+result
 }catch{}finally{session?.destroy()}
}
const stages={Tasks:['To do','In progress','Waiting','Done'],Sponsorships:['Prospect','Contacted','Negotiating','Signed','Delivered','Lost'],Revenue:['Invoiced','Received','Expense']}
function record(r){
 return `<div class="item between"><div><strong>${esc(r.title)}</strong><small>${esc([r.owner,r.status,r.date].filter(Boolean).join(' · '))}</small></div>${btn('edit:'+r.id,'Edit','pencil','plain')}</div>`
}
function business(kind){
 const list=board.records.filter(r=>r.kind===kind).sort((a,b)=>a.date.localeCompare(b.date))
 const by=status=>sum(list.filter(r=>status.includes(r.status)),'amount')
 const stats=kind==='Revenue'?[['Received',by(['Received'])],['Invoiced',by(['Invoiced'])],['Expenses',by(['Expense'])],['Net cash',by(['Received'])-by(['Expense'])]]:kind==='Sponsorships'?[['Open pipeline',by(stages[kind].slice(0,3))],['Contracted',by(['Signed','Delivered'])]]:[]
 return `<div class="grid ${stats.length===2?'two':''}">${stats.map(([label,n],i)=>stat(label,money(n),'All records · USD','wallet',!i)).join('')}</div><div class="card"><div class="between wrap"><h2>${kind==='Revenue'?'Cash ledger':kind==='Tasks'?'Production queue':'Partnership pipeline'}</h2>${btn('new:'+kind,'Add '+({Tasks:'task',Revenue:'entry',Sponsorships:'sponsor'})[kind],'plus','primary')}</div><p>${kind==='Sponsorships'?'Track commitments and deliverables here. Record payments separately in Revenue.':kind==='Tasks'?'Shared between Jaco and Coast, ordered by due date.':'Enter payments and costs manually. Mark an invoice received when paid.'}</p>
 ${table(['Name','Episode','Status',kind==='Revenue'?'Date':'Due','Owner',...(kind==='Tasks'?[]:['USD']),''],list.map(r=>[`<strong>${esc(r.title)}</strong><small class="clip note">${esc(r.notes)}</small>`,r.ep?esc(epName(r.ep)):'—',`<span class="chip">${esc(r.status)}</span>`,esc(r.date||'—'),esc(r.owner),...(kind==='Tasks'?[]:[money(Number(r.amount))]),btn('edit:'+r.id,'Edit','pencil','plain')]))}</div>`
}
const outreachStages=['Identified','Contacted','Replied','Scheduled','Recorded','Passed']
const outreachChannels=['Email','Instagram DM','LinkedIn','SMS/Phone','In-person']
const outreachTouchStatus=['Planned','Sent','Replied','Skipped']
const guestKitURL='https://www.ownerscircle.club/guest-kit'
const blankTouch=()=>({date:'',channel:'Email',status:'Planned',note:''})
const outreachToday=()=>new Date().toLocaleDateString('en-CA',{timeZone:'America/New_York'})
const outreachList=()=>Array.isArray(board.outreach)?board.outreach:[]
function touchesOf(r){
 const list=Array.isArray(r?.touches)?r.touches.map(t=>({...blankTouch(),...t})):[]
 while(list.length<5)list.push(blankTouch())
 return list.slice(0,20)
}
const touchDone=r=>touchesOf(r).filter(t=>t.status==='Sent'||t.status==='Replied').length
const dueFollow=r=>!!r.followUp&&r.followUp<=outreachToday()&&!['Recorded','Passed'].includes(r.stage)
function outreachPitch(r={}){
 const first=(r.name||'').trim().split(/\s+/)[0]
 return `${first?'Hey '+first+',\n\n':''}We're recording Owner's Circle in person only at HighLife Studios DC, 3307 Connecticut Ave NW.${r.hook?' '+r.hook.trim():''}\n\nReply "I'm in" for time slots.\n\nGuest kit: ${guestKitURL}`
}
function outreachHay(r){
 return [r.name,r.company,r.location,r.email,r.social,r.phone,r.hook,r.stage,r.owner,r.followUp,r.notes,...touchesOf(r).flatMap(t=>[t.channel,t.status,t.note,t.date])].join(' ').toLowerCase()
}
function outreachFiltered(){
 const q=outreachFilter.trim().toLowerCase()
 return outreachList().filter(r=>(!outreachStage||r.stage===outreachStage)&&(!outreachDue||dueFollow(r))&&(!q||outreachHay(r).includes(q))).sort((a,b)=>(a.followUp||'9999').localeCompare(b.followUp||'9999')||(a.name||'').localeCompare(b.name||''))
}
function outreachRows(list){
 return `<div class="outreachTable">${table(['Prospect','Location','Stage','Touches','Follow-up','Owner','Contact',''],list.map(r=>{
  const done=touchDone(r),total=touchesOf(r).length,due=dueFollow(r)
  return [`<strong>${esc(r.name||'Untitled')}</strong><small class="clip note">${esc(r.company||r.hook||'')}</small>`,`<span class="chip">${esc(r.location||'—')}</span>`,`<span class="chip">${esc(r.stage||'Identified')}</span>`,`<div class="touchMeter"><strong>${done}/${total} touches</strong><div class="track"><div style="width:${total?100*done/total:0}%"></div></div></div>`,`<span class="${due?'chip due':''}">${esc(r.followUp||'—')}</span>`,esc(r.owner||'—'),`<small class="clip">${esc([r.email,r.social,r.phone].filter(Boolean).join(' · ')||'—')}</small>`,btn('edito:'+r.id,'Edit','pencil','plain')]
 }))}</div>`
}
function outreach(){
 const all=outreachList(),list=outreachFiltered()
 const counts=Object.fromEntries(outreachStages.map(s=>[s,all.filter(r=>r.stage===s).length]))
 const due=all.filter(dueFollow).length
 return `<div class="card"><div class="between outreachHead"><div><h2>Guest outreach</h2><p>In person only at HighLife Studios DC, 3307 Connecticut Ave NW. Ask prospects to reply “I'm in” for time slots, and send the <a href="/guest-kit" target="_blank" rel="noopener">Guest Kit</a>.</p></div>${btn('newo','Add prospect','plus','primary')}</div>
 <div class="obar" role="toolbar" aria-label="Outreach summary">${btn('ostage:','All · '+all.length,'','chipBtn'+(!outreachStage&&!outreachDue?' on':''))}${outreachStages.map(s=>btn('ostage:'+s,s+' · '+counts[s],'','chipBtn'+(outreachStage===s&&!outreachDue?' on':''))).join('')}${btn('odue','Due follow-ups · '+due,'calendar-days','chipBtn'+(outreachDue?' on':''))}</div>
 <div class="row wrap space"><input id="osearch" class="grow" placeholder="Search name, company, hook, or contact" value="${esc(outreachFilter)}"><select id="ostage" aria-label="Stage">${options([['','All stages'],...outreachStages.map(s=>[s,s])],outreachStage)}</select></div>
 <div id="oresults">${outreachRows(list)}</div>
 <p class="fine">Touches count Sent and Replied. Default sequence is five planned touches; add more from the prospect editor. Follow-ups due today or earlier stay highlighted until the guest is recorded or passed.</p></div>`
}
function readOutreachForm(f){
 const val=n=>f.elements[n]?.value||''
 const n=Math.max(5,Math.min(20,+f.dataset.touches||5)),touches=[]
 for(let i=0;i<n;i++)touches.push({date:val('t'+i+'date'),channel:val('t'+i+'channel')||'Email',status:val('t'+i+'status')||'Planned',note:val('t'+i+'note')})
 return {id:f.dataset.id||'',name:val('name'),company:val('company'),location:val('location'),email:val('email'),social:val('social'),phone:val('phone'),hook:val('hook'),stage:val('stage')||'Identified',owner:val('owner')||'Jaco',followUp:val('followUp'),notes:val('notes'),touches}
}
function outreachForm(r={}){
 const touches=touchesOf(r)
 return `<form id="outreach" data-id="${esc(r.id||'')}" data-touches="${touches.length}" autocomplete="off">
 ${input('Name','name',r.name,'required maxlength="120" autocomplete="off"')}
 <div class="pair">${input('Company / Role','company',r.company,'maxlength="160" autocomplete="off"')}${input('Location','location',r.location,'maxlength="80" placeholder="DC / MD / VA" autocomplete="off"')}</div>
 <div class="pair">${input('Email','email',r.email,'type="email" maxlength="160" autocomplete="off"')}${input('Phone','phone',r.phone,'maxlength="40" autocomplete="off"')}</div>
 ${input('Instagram / Social','social',r.social,'maxlength="200" placeholder="@handle or URL" autocomplete="off"')}
 <label>Why we're reaching out<textarea name="hook" maxlength="500" placeholder="Specific hook or episode angle">${esc(r.hook)}</textarea></label>
 <div class="pair">${select('Stage','stage',outreachStages,r.stage||'Identified')}${select('Owner','owner',['Jaco','Coast'],r.owner||'Jaco')}</div>
 ${input('Next follow-up','followUp',r.followUp,'type="date"')}
 <label>Notes<textarea name="notes" maxlength="2000">${esc(r.notes)}</textarea></label>
 <div class="between wrap space"><h3>Touchpoints</h3>${touches.length<20?btn('addtouch','Add touch','plus'):''}</div>
 <div class="touches">${touches.map((t,i)=>`<fieldset class="touch"><legend>Touch ${i+1}</legend><div class="pair">${input('Date','t'+i+'date',t.date,'type="date"')}${select('Channel','t'+i+'channel',outreachChannels,t.channel||'Email')}</div>${select('Status','t'+i+'status',outreachTouchStatus,t.status||'Planned')}<label>Note<input name="t${i}note" value="${esc(t.note)}" maxlength="280" placeholder="Short summary"></label></fieldset>`).join('')}</div>
 <div class="pitch"><div class="between wrap"><strong>Suggested first message</strong>${btn('copypitch','Copy message')}</div><p class="note">${esc(outreachPitch(r))}</p><small>CTA: Reply “I'm in” for time slots. Include the Guest Kit at ${guestKitURL}.</small></div>
 <div class="between space"><button class="primary">Save</button>${r.id?'<button type="button" data-a="deleteo:'+esc(r.id)+'">Delete</button>':''}</div></form>`
}
function editOutreach(r={}){
 popup(r.id?'Edit prospect':'Add prospect',outreachForm(r))
}
function settings(){
 return `<div class="card"><h2>Zernio connections</h2><p>Daily sync at 10:15 UTC. Manual refresh rechecks the provider after a one-minute cooldown.</p>${table(['Account','Platform','Followers','Imported','Last successful check','Status'],data.rows.map(r=>['@'+esc(r.handle),esc(r.platform),fmt(r.followers),fmt(r.count),stamp(r.time),`<span class="chip ${r.ok?'ok':''}">${r.ok?'Connected':esc(r.error)}</span>`]))}</div>
 <div class="card space"><h2>Coverage &amp; history</h2><p>${Object.keys(data.history).length} daily readings since ${Object.keys(data.history).sort()[0]}. Latest provider measurement: ${stamp(Object.values(data.posts).map(p=>p.updated).filter(Boolean).sort().at(-1))}.</p><p>Discovery covers up to 365 days. Previously captured publications remain in the inventory. ${Object.values(data.posts).filter(p=>p.seen!==date(data.time)).length} publications were retained from earlier readings. The same clip posted to different accounts counts once per publication. Views do not represent unique people.</p><p>Followers include subscribers and may overlap. Engagement adds available likes, comments, shares and saves, divided by views. Missing platform metrics can understate comparisons.</p>${btn('history','Download daily readings','download')}</div>`
}
let weeklyReport
const showTitles=['YouTube','TikTok','Instagram','TikTok','Instagram']
function sponsorData(){
 const end=date(data.time),start=date(data.time-29*day)
 const platforms=showTitles.map((label,i)=>{
  const list=Object.values(data.posts).filter(p=>p.i===i&&date(p.date)>=start&&date(p.date)<=end)
  const measured=list.filter(p=>p.views!=null)
  return {label,handle:data.rows[i].handle,count:list.length,measured:measured.length,views:measured.length?sum(measured,'views'):null}
 })
 const sample=Object.values(data.posts).filter(p=>p.i<5&&p.views!=null&&p.type==='video'&&date(p.date)>=start&&date(p.date)<=end&&!p.url?.includes('/stories/')&&p.caption&&/^https:\/\/(www\.)?(youtube\.com|instagram\.com|tiktok\.com|youtu\.be)\//.test(p.url)).sort((a,b)=>b.views-a.views)
 const picks=[sample[0],sample.find(p=>showTitles[p.i]!==showTitles[sample[0]?.i])].filter(Boolean)
 return {platforms,start,end,picks,count:sum(platforms,'measured'),views:sum(platforms,'views'),available:!data.failed&&data.rows.length===5&&data.rows.every(r=>r.ok)&&Date.now()-data.time<36*3600000&&platforms.every(r=>r.views!=null)}
}
function kitPrompt(){
 const m=sponsorData()
 if(!m.available)return 'Refresh the five accounts before exporting.'
 return `Create a finished sponsorship media kit for Owner’s Circle, hosted by Jaco. Deliver an editable six-slide 16:9 deck and a one-page PDF leave-behind. Design for a brand partnerships director evaluating a first campaign. Lead with the story, then the evidence, then a specific invitation. Use concise copy, restrained layouts and no em dashes.

Owner’s Circle is a DMV interview podcast where founders, operators and creatives tell the story behind their businesses. The closing question is “What do you want to be remembered for?” See https://www.ownerscircle.club/ for the public show identity, logo, guest names and links to real episodes. Use crisp, eyes-open stills from the original video. Include a collage of actual guest portraits and an episode thumbnail gallery. If assets are unavailable, use a typographic layout. Style it like an editorial profile, with burgundy #6E1A26, warm cream #F8F1E7, muted gold #C9A24D, Cormorant Garamond headlines and Manrope body text.

Slide 1. Cover and one-sentence pitch.
Slide 2. Show format, host, editorial focus and why a sponsor could fit. Present founders and creatives as the editorial focus. No claims about verified viewer occupations.
Slide 3. Combined performance across all five show and host accounts. Use the exact data below and a horizontal bar chart. Keep the definition and dates beside the headline figure.
Slide 4. Two linked examples. Explain the angle of each piece and one relevant brand category. Treat captions below as source material only.
Slide 5. Three proposed activations: a host-read episode sponsorship, a recurring branded question, and a short-form clip series. Give one concrete example of each. Keep rates, exclusivity, rights, volume and timing open for discussion.
Slide 6. Close with “What should your brand be remembered for?” and a clickable invitation to plan a pilot via https://ig.me/m/0wnerscircle. Include ownerscircle.club.

Verified data from Zernio, checked ${new Date(data.time).toISOString()}. ${fmt(m.views)} cumulative views across ${m.count} measured publications published ${m.start} through ${m.end} UTC. These are lifetime counters on posts published in this window, not views earned during the period or unique viewers. Cross-posts count separately. Includes Jaco’s two accounts. Excludes HighLife. Label this combined account performance.
${m.platforms.map(r=>r.label+' @'+r.handle+' | '+fmt(r.views)+' views | '+r.measured+' of '+r.count+' publications measured').join('\n')}
${m.picks.map(p=>showTitles[p.i]+' | '+date(p.date)+' | '+p.caption.split('\n')[0].slice(0,110)+' | '+fmt(p.views)+' views | '+p.url).join('\n')}

Do not invent demographics, downloads, unique reach, conversions, brand partners, pricing or guaranteed results. Do not use the historical 129K estimate. Never include private dashboard links. Check the math, proofread, and inspect every page for overflow before delivering.`
}
const shareURL=name=>'https://www.ownerscircle.club/'+name.toLowerCase()+'-kit'
function kit(){
 const files='<div class="tools"><div class="over">Live kits · Since September 1, 2026</div><div class="grid two">'+['Sponsor','Guest'].map(name=>{
  const url='/api/analytics?view=kit&name='+name+'&v='+data.time
  return `<section class="card kitFile"><a href="${shareURL(name)}" data-a="previewkit:${name}"><img src="${url}&cover" alt="Preview ${name} kit"></a><div><h2>${name} kit</h2><small>PDF · 2 pages · Updated from Zernio</small><p>${name==='Sponsor'?'Audience, featured clips and partnership options.':'Interview format, past guests and how to prepare.'}</p><div class="row wrap">${btn("previewkit:"+name,"Preview","","primary")}<a href="${shareURL(name)}" target="_blank" rel="noopener">Open PDF</a><a href="${url}&download" download>Download</a></div><div class="row wrap" style="margin-top:10px">${btn("sharekit:"+name,"Copy public link")}<small role="status">No login needed</small></div></div></section>`
 }).join('')+'</div><small>Each PDF shows its last successful sync date. Guest charts use episode tags and caption matches.</small><h2 class="space">Live performance report</h2></div>'

 const m=sponsorData()
 if(!m.available)return files+'<div class="warn">Refresh required. Check all five connections in Settings before exporting sponsor figures.</div>'
 return files+`<div class="between wrap space tools"><small>Five accounts including Jaco · Updated ${stamp(data.time)}</small><div class="row wrap">${btn('copykit','Copy Claude prompt')}${btn('getkit','Prompt .txt','download')}${btn('printkit','Print / Save PDF','download','primary')}</div></div>
 <section id="sheet">
 <div class="kitTop"><div class="between"><div class="row"><img src="/logo.jpg" class="logo" alt=""><strong>Owner’s Circle</strong></div><span>PARTNERSHIPS &nbsp; / &nbsp; SEASON 01</span></div>
 <h2>What do you want to <br>be remembered for?</h2>
 <p>Jaco closes every interview with this question. Along the way, DMV founders, operators and creatives share the deals, setbacks and decisions behind their businesses.</p></div>
 <div class="kitBody"><div class="over">Combined performance &nbsp; / &nbsp; ${m.start} to ${m.end} UTC</div>
 <div class="kitNumbers"><div><b>${fmt(m.views)}</b><strong>cumulative views</strong><small>${m.count} measured publications</small></div>
 <div>${m.platforms.slice().sort((a,b)=>b.views-a.views).map(r=>`<div class="kitLine"><div class="between"><span>${r.label} · @${esc(r.handle)}</span><strong>${fmt(r.views)}</strong></div><div class="track"><div style="width:${100*r.views/Math.max(1,...m.platforms.map(x=>x.views))}%"></div></div></div>`).join('')}</div></div>
 <small>Source: Zernio, checked ${date(data.time)} UTC. Lifetime views on posts published in the dates above. Cross-posts count separately. Views do not represent unique viewers.</small>
 <div class="kitRule"><div class="over">Watch the work</div><div class="kitPicks">${m.picks.map(p=>`<a href="${esc(p.url)}" target="_blank" rel="noreferrer"><small>${showTitles[p.i]} · ${fmt(p.views)} views</small>${esc((episodes.find(e=>p.key==='0-'+e.id)?.t||p.caption.split('\n')[0]).slice(0,83))}</a>`).join('')}</div></div>
 <div class="kitRule"><div class="over">Ways to partner</div>
 <div class="offer"><strong>Episode sponsor</strong><span>Jaco introduces your brand in a host read tied to the guest’s story.</span>
 <strong>Branded question</strong><span>Ask each guest about a decision that changed their business.</span>
 <strong>Clip series</strong><span>Bring one theme, like landing a first customer, to short videos across the show’s channels.</span></div></div>
 <div class="kitBottom between wrap"><a href="https://ig.me/m/0wnerscircle">Plan a pilot with us · @0wnerscircle</a><a href="https://www.ownerscircle.club/">ownerscircle.club</a></div></div></section><small id="copyState" role="status"></small>`
}
function brief(){
 const w=weeklyReport
 if(!w)return '<p>Refresh to load the weekly briefing.</p>'
 const list=w.accounts,top=list.slice(0,3).filter(x=>x.best).sort((a,b)=>b.best.views-a.best.views)[0]
 const weak=list.slice(0,3).filter(x=>x.review&&x.median>0).sort((a,b)=>a.review.views/a.median-b.review.views/b.median)[0]
 const example=(label,r,p)=>`<div class="card"><div class="over">${label}</div>${p?`<h2 class="space">${esc(p.title)}</h2><p>@${esc(r.handle)} · ${fmt(p.views)} views vs. ${fmt(r.median)} median across ${r.clipCount} clips.</p>${link(p)}`:'<p>Waiting for enough qualifying clips.</p>'}</div>`
 return `<div class="card hero space"><h2>${w.week} to ${w.through} · UTC</h2><p>${w.frozen?'Monday snapshot':'Latest reading'} · ${stamp(w.checked)}. Lifetime views on posts published that week. Different post ages affect comparisons.</p></div>
 ${w.archiveError||list.some(r=>!r.healthy)||Date.now()-Date.parse(w.checked)>8*day?'<div class="warn">Check sync and archive status before using this report.</div>':''}
 <div class="grid two">${example('Highest viewed show clip',top,top?.best)}${example('Below its account median',weak,weak?.review)}</div>
 <div class="card"><h2>Publishing by account</h2>${table(['Account','Group','Published','Measured','Views','Follower change'],list.map(r=>['@'+esc(r.handle),r.group,r.posts,r.measured,fmt(r.views),fmt(r.followerChange)]))}<small>Follower changes require both Monday readings. Highlights require 48 hours of post age. A comparison needs at least three eligible clips.</small></div>
 <div class="card space"><h2>Next moves</h2><p><strong>Jaco</strong> · ${top?'Record a follow-up to “'+esc(top.best.title)+'” with a specific decision and its outcome.':'Pick a guest decision to revisit in a short follow-up.'}</p><p><strong>Coast</strong> · ${weak?'Recut “'+esc(weak.review.title)+'” with the payoff first.':'Test a question opening against a direct quote.'} Compare both versions at the same age on the same platform.</p>${btn('page:6','Open tasks','list-checks')}</div>`
}

function draw(){
 all=Object.values(data.posts).filter(p=>scopeOK(p.i)).map(enrich)
 posts=all.filter(p=>date(p.date)>=range())
 const connected=data.rows.filter(r=>r.ok).length
 const body=[overview,episodesView,guests,content,intelligence,analyst,()=>business('Tasks'),()=>business('Sponsorships'),()=>business('Revenue'),outreach,settings,brief,kit][page]()
 app.innerHTML=`<aside>${brand}<div class="profile"><span class="avatar">JC</span><div>Jaco &amp; Coast<small>Shared workspace</small></div>${btn('close','','x','mobile plain')}</div><nav>${menu.map((n,i)=>((({0:'Performance',4:'Insights',6:'Operations',10:'Workspace',11:'Reports'})[i])?'<span class="over">'+({0:'Performance',4:'Insights',6:'Operations',10:'Workspace',11:'Reports'})[i]+'</span>':'')+btn('page:'+i,n,glyphs[i],page===i?'active':'')).join('')}</nav>${btn('logout','Sign out','log-out')}</aside>
 <main><header class="between"><div class="row">${btn('nav','Menu','menu','plain mobile')}<strong class="wide">Owner’s Circle &nbsp; / &nbsp; ${menu[page]}</strong></div><div class="row"><span class="chip ${connected===5&&!data.failed?'ok':''}">${connected}/5 ${data.failed?'cached':'connected'}</span><small class="wide">${feedback||'Checked'} · ${stamp(data.time)}</small>${btn('refresh','Refresh','refresh-cw')}</div></header>
 <article><div class="title between"><div><div class="over">Owner’s Circle &nbsp; / &nbsp; Season 01</div><h1>${page===0?'Show overview':menu[page]}</h1></div>${page<6?`<div class="row wrap"><select id="scope" aria-label="Accounts">${options([['all','All five accounts'],['show','Show only'],['jaco','Jaco only']],scope)}</select><select id="days" aria-label="Publish window">${options([[7,'Last 7 days'],[30,'Last 30 days'],[90,'Last 90 days'],[0,'All tracked']],days)}</select></div>`:''}</div>
 ${refreshNotice?'<div class="warn" role="status">'+esc(refreshNotice)+'</div>':''}
 ${data.failed||connected<5||Date.now()-data.time>36*3600000?'<div class="warn">Some data may be stale. See Settings for the last successful sync.</div>':''}
 ${page<6?`<small>Lifetime counters for posts published ${days?'from '+range()+' to '+date(Date.now())+' UTC':'across available history'}.${scope!=='show'?' Includes Jaco’s accounts.':''}</small>`:''}
 ${body}<small class="fine">Owner’s Circle · Private workspace · ${stamp(data.time)}</small></article></main>`
}
function popup(title,html){
 modal.innerHTML=`<div class="between"><h2>${esc(title)}</h2>${btn('cancel','Close','x','plain')}</div>${html}<p class="err" role="alert"></p>`
 modal.showModal()
}
const input=(title,k,v='',attrs='')=>`<label>${title}<input name="${k}" value="${esc(v)}" ${attrs}></label>`
const select=(title,k,list,val)=>`<label>${title}<select name="${k}">${options(list.map(n=>Array.isArray(n)?n:[n,n]),val)}</select></label>`
function edit(kind,r={}){
 popup(r.id?'Edit record':kind,`<form id="record" data-kind="${kind}" data-id="${esc(r.id)}">${input(kind==='Tasks'?'Task':'Name', 'title',r.title,'required maxlength="120"')}${select('Status','status',stages[kind],r.status)}${kind!=='Tasks'?input('Amount (USD)','amount',r.amount,'type="number" min="0" max="100000000" step=".01" required'):''}${input(kind==='Revenue'?'Date':'Due date','date',r.date,'type="date"')}${select('Owner','owner',['Jaco','Coast'],r.owner)}${select('Episode','ep',[['','None'],...episodeOpts],r.ep)}<label>${kind==='Sponsorships'?'Contact, placements & deliverables':'Notes'}<textarea name="notes" maxlength="2000">${esc(r.notes)}</textarea></label><div class="between"><button class="primary">Save</button>${r.id?'<button type="button" data-a="delete:'+esc(r.id)+'">Delete</button>':''}</div></form>`)
}
function postDetail(p){
 popup(p.title.slice(0,95),`<p>${esc(name(p))} · ${date(p.date)} · ${link(p)}</p><p class="note">${esc(p.caption)}</p><small>${fmt(p.views)} views · ${fmt(p.d7)} day 7 · ${p.avg>0?(p.avg/1000).toFixed(1)+'s average watch':'Watch time unavailable'} · Measured ${stamp(p.updated)}</small><form id="tag" data-id="${esc(p.key)}">${select('Episode'+(p.tagged?'':' · suggested'),'ep',[[0,'Unassigned'],...episodeOpts],p.ep)}${select('Format','type',['Clip','Episode','Post','Story'],p.type)}${input('Opening line style','hook',p.hook,'required maxlength="50"')}${input('Topic','topic',p.topic,'required maxlength="50"')}<button class="primary">Save tags</button></form>`)
}
async function save(next){
 const result=await api({action:'save',board:next,version})
 board=next;version=result.version;modal.close();draw()
}
function download(body,file){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));a.download=file;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
async function load(refresh){
 const r=await api(refresh?{action:'refresh'}:null,()=>{const button=$('[data-a=refresh]');if(button)button.textContent='Retrying…'})
 weeklyReport=r.weekly
 if(!data)page=location.hash==='#weekly'?11:location.hash==='#media-kit'?12:location.hash==='#outreach'?9:0
 data=r.data;board=r.board||{records:[],tags:{}};if(!Array.isArray(board.records))board.records=[];if(!board.tags||typeof board.tags!=='object')board.tags={};if(!Array.isArray(board.outreach))board.outreach=[]
 version=r.version;feedback=refresh?(data.failed?'Last saved':data.cached?'Cached':'Refreshed'):''
 refreshNotice=data.failed?'Zernio did not finish refreshing. Showing the last saved stats. You can try Refresh again.':''
 draw()
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-a]')
 if(!b)return
 e.preventDefault()
 const [a,k]=b.dataset.a.split(':')
 try{
 if(a==='previewkit'){
  const url='/api/analytics?view=kit&name='+k+'&v='+data.time
  popup(k+' kit',`<div class="pdfPreview"><div class="row wrap"><a href="${shareURL(k)}" target="_blank" rel="noopener">Open PDF</a><a href="${url}&download" download>Download</a>${btn('sharekit:'+k,'Copy public link')}<small role="status"></small></div>${[1,2].map(n=>' <figure><figcaption>Page '+n+' of 2</figcaption><img src="'+url+'&cover='+n+'" alt="'+k+' kit, page '+n+'"></figure>').join('')}</div>`)
  modal.scrollTop=0
  return
 }
 if(a==='sharekit'){
  const url=shareURL(k)
  try{await navigator.clipboard.writeText(url);b.nextElementSibling.textContent='Link copied!'}catch{window.prompt('Copy this public link',url)}
  return
 }
 if(a==='copykit'){try{await navigator.clipboard.writeText(kitPrompt());$('#copyState').textContent='Copied. Paste into Claude.'}catch{download(kitPrompt(),'Owners_Circle_Claude.txt')}return}
 if(a==='getkit'){download(kitPrompt(),'Owners_Circle_Claude.txt');return}
 if(a==='printkit'){window.print();return}
 if(a==='nav'||a==='close')$('aside').classList.toggle('open')
 if(a==='page'||a==='episode'){
 page=a==='page'?+k:3;history.replaceState(null,'',location.pathname+(page===9?'#outreach':page===11?'#weekly':page===12?'#media-kit':''));episode=a==='episode'?k:'';channel='';filter='';if(a==='page'){outreachFilter='';outreachStage='';outreachDue=false}draw();scrollTo(0,0)
 }
 if(a==='cancel')modal.close()
 if(a==='post')postDetail(posts.find(p=>p.key===k))
 if(a==='new')edit(k)
 if(a==='edit'){const r=board.records.find(x=>x.id===k);edit(r.kind,r)}
 if(a==='delete'&&confirm('Delete this record?'))await save({...board,records:board.records.filter(r=>r.id!==k)})
 if(a==='newo')editOutreach()
 if(a==='edito')editOutreach(outreachList().find(x=>x.id===k)||{})
 if(a==='deleteo'&&confirm('Delete this prospect?'))await save({...board,outreach:outreachList().filter(r=>r.id!==k)})
 if(a==='ostage'){outreachDue=false;outreachStage=k;draw()}
 if(a==='odue'){outreachDue=!outreachDue;if(outreachDue)outreachStage='';draw()}
 if(a==='addtouch'){
  const f=$('#outreach');if(!f)return
  const draft=readOutreachForm(f)
  if(draft.touches.length<20)draft.touches.push(blankTouch())
  modal.querySelector('h2').textContent=draft.id?'Edit prospect':'Add prospect'
  modal.querySelector('#outreach').outerHTML=outreachForm(draft)
  modal.querySelector('.err').textContent=''
 }
 if(a==='copypitch'){
  const f=$('#outreach'),text=outreachPitch(f?readOutreachForm(f):{})
  try{await navigator.clipboard.writeText(text);b.textContent='Copied'}catch{window.prompt('Copy this outreach message',text)}
 }
 if(a==='refresh'){b.disabled=true;b.textContent='Syncing…';await load(true)}
 if(a==='logout'){await api({action:'logout'});location.replace('/login')}
 if(a==='ask'){$('#ask input').value=k;await analyze(k)}
 if(a==='history')download(JSON.stringify(data.history),'oc-daily.json')
 if(a==='export'){
 const cols=['date','account','url','title','episode','type','topic','hook','views','likes','comments','shares','saves','updated']
 download([cols,...filtered().map(p=>cols.map(k=>k==='episode'?epName(p.ep):k==='account'?name(p):p[k]))].map(r=>r.map(v=>'"'+String(v??'').replace(/^[=+@\-\t\r]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\n'),'oc-publications.csv')
 }
 }catch(err){if(err.sessionExpired)return;if(a==='refresh'){refreshNotice=err.message;draw()}else if(modal.open)modal.querySelector('.err').textContent=err.message;else alert(err.message)}
})
document.addEventListener('change',e=>{
 const el=e.target
 if(el.id==='showPass'){$('#sign [name=password]').type=el.checked?'text':'password';return}
 if(el.id==='days')days=+el.value
 else if(el.id==='scope'){scope=el.value;channel=''}
 else if(el.id==='channel')channel=el.value
 else if(el.id==='sort')sort=el.value
 else if(el.id==='episode')episode=el.value
 else if(el.id==='ostage'){outreachStage=el.value;outreachDue=false;draw()}
 else return
 draw()
})
document.addEventListener('input',e=>{
 if(e.target.id==='search'){filter=e.target.value;$('#results').innerHTML=clips(filtered(),Infinity)}
 if(e.target.id==='osearch'){outreachFilter=e.target.value;$('#oresults').innerHTML=outreachRows(outreachFiltered())}
})
document.addEventListener('submit',async e=>{
 e.preventDefault()
 const f=e.target,obj=Object.fromEntries(new FormData(f)),id=f.dataset.id
 const b=f.querySelector('button.primary')||f.querySelector('button');b.disabled=true
 try{
 if(f.id==='sign'){await api({...obj,remember:obj.remember==='on',action:'login'});location.replace('/dashboard'+location.hash)}
 if(f.id==='ask')await analyze(obj.q)
 if(f.id==='tag')await save({...board,tags:{...board.tags,[id]:obj}})
 if(f.id==='record')await save({...board,records:[...board.records.filter(x=>x.id!==id),{...obj,kind:f.dataset.kind,id:id||crypto.randomUUID()}]})
 if(f.id==='outreach'){
  const rec=readOutreachForm(f)
  rec.id=id||crypto.randomUUID()
  rec.touches=touchesOf(rec)
  await save({...board,outreach:[...outreachList().filter(x=>x.id!==id),rec]})
 }
 }catch(err){(modal.open?modal.querySelector('.err'):$('.err')).textContent=err.message}
 finally{b.disabled=false}
})
addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
if(document.body.id==='login'){
 app.innerHTML=`<form id="sign">${brand}<h1>Welcome back</h1><p>Sign in to the producer workspace.</p>${input('Username','username','','autocomplete="username" autocapitalize="none" spellcheck="false" required')}${input('Password','password','','type="password" autocomplete="current-password" required')}<label class="row"><input id="showPass" style="width:auto;margin:0" type="checkbox">Show password</label><label class="row"><input name="remember" style="width:auto;margin:0" type="checkbox">Remember me for 30 days</label><div class="err" role="alert"></div><button class="primary">Sign in ${icon('chevron-right')}</button><small class="center"><a href="/">Back to Owner’s Circle</a></small></form>`
}else{
 app.innerHTML='<div class="card center" style="margin:15vh auto;max-width:420px"><h2>Owner’s Circle</h2><p>Loading the latest readings…</p></div>'
 load(false).catch(()=>{app.innerHTML='<div class="card center">Workspace unavailable. <a href="/dashboard">Retry</a></div>'})
}
