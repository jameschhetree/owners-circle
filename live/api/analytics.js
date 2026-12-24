const {get,put}=require('@vercel/blob')
const crypto=require('node:crypto')
const env=process.env
const pages=[['youtube','ownerscircletalk'],['tiktok','owners.circle'],['instagram','0wnerscircle'],['tiktok','jacolaflare'],['instagram','jaco.iv']]
const day=t=>new Date(t).toISOString().slice(0,10)
const mac=s=>crypto.createHmac('sha256',env.OC_SESSION_SECRET).update(s).digest('hex')
const equal=(a,b)=>crypto.timingSafeEqual(Buffer.from(mac(String(a))),Buffer.from(mac(String(b))))
const storage={access:'private',useCache:false}
async function read(name){
 const r=await get('oc-v1/'+name+'.json',storage)
 return r?{value:await new Response(r.stream).json(),etag:r.blob.etag}:{value:null}
}
async function write(name,value,etag){
 return put('oc-v1/'+name+'.json',JSON.stringify(value),{access:'private',addRandomSuffix:false,allowOverwrite:!!etag,ifMatch:etag,contentType:'application/json'})
}
async function z(path,signal){
 const timeout=AbortSignal.timeout(22000)
 const r=await fetch('https://zernio.com/api/v1/'+path,{headers:{Authorization:'Bearer '+env.ZERNIO_API_KEY},signal:signal?AbortSignal.any([signal,timeout]):timeout,redirect:'error'})
 if(!r.ok)throw Error('Service '+r.status)
 return r.json()
}
const number=x=>Number.isFinite(x)?x:null
async function collect(a,i,t,signal){
 const id=a._id||a.id, posts={}
 if(!id)throw Error()
 for(let page=1;page<=100;page++){
  const data=await z('analytics?'+new URLSearchParams({fromDate:day(t-364*86400000),toDate:day(t),accountId:id,page,limit:50}),signal)
  if(data.hasAnalyticsAccess===false||!data.pagination||!Array.isArray(data.posts))throw Error()
  for(const post of data.posts){
   const p=post.platforms.find(p=>(p.accountId?._id||p.accountId)===id&&p.platform===a.platform)
   if(!p||post.status!=='published'||!post.publishedAt)continue
   const m=p.analytics||{}, key=i+'-'+(p.platformPostId||post._id)
   posts[key]={key,i,date:post.publishedAt,url:p.platformPostUrl||post.platformPostUrl,caption:(post.content||'').slice(0,850),type:post.mediaType,views:number(m.views),likes:number(m.likes),comments:number(m.comments),shares:number(m.shares),saves:number(m.saves),duration:number(m.videoDurationSeconds),watch:number(m.igReelsVideoViewTotalTime),avg:number(m.igReelsAvgWatchTime),completion:number(m.completionRate),updated:m.lastUpdated,seen:day(t)}
  }
  if(page>=data.pagination.pages){
   if(!Object.keys(posts).length)throw Error()
   return posts
  }
 }
 throw Error()
}
let activeSync
function sync(force=false){
 if(!activeSync)activeSync=collectSnapshot(force).finally(()=>{activeSync=null})
 return activeSync
}
async function collectSnapshot(force=false){
 const old=await read('inventory'),t=Date.now()
 if(old.value&&t-old.value.time<(force?60000:3600000))return {...old.value,cached:true}
 const signal=AbortSignal.timeout(32000)
 const {accounts}=await z('accounts',signal)
 const posts=old.value?.posts||{},history=old.value?.history||{},today=day(t)
 const rows=await Promise.all(pages.map(async ([platform,handle],i)=>{
  const prior=old.value?.rows[i],row={...prior,platform,handle,ok:false}
  const matches=accounts.filter(a=>a.isActive===true&&a.platform===platform&&a.username?.replace(/^@/,'').toLowerCase()===handle)
  if(matches.length!==1)return {...row,error:'Check connection'}
  try{
   const batch=await collect(matches[0],i,t,signal)
   Object.assign(posts,batch)
   return {platform,handle,ok:true,followers:number(matches[0].followersCount),time:t,count:Object.keys(batch).length}
  }catch{return {...row,error:'Sync failed'}}
 }))
 if(!rows.some(r=>r.ok))throw Error('No account returned data')
 const counts={}
 for(const p of Object.values(posts))if(rows[p.i].ok&&p.seen===today&&p.views!=null)counts[p.key]=p.views
 history[today]={followers:rows.map(r=>r.ok?r.followers:null),counts}
 const out={time:t,rows,posts,history}
 try{await write('inventory',out,old.etag)}catch(err){
  // A simultaneous refresh can win the write. Never discard a fresh result.
  const latest=await read('inventory').catch(()=>null)
  if(latest?.value?.time>=t&&latest.value.rows.every(r=>r.ok))return latest.value
  if(latest&&latest.value?.time===old.value?.time&&latest.etag===old.etag){
   await put('oc-v1/inventory.json',JSON.stringify(out),{access:'private',addRandomSuffix:false,allowOverwrite:true,contentType:'application/json'}).catch(()=>console.warn('Snapshot cache unavailable'))
  }
 }
 return out
}
const DAY=86400000
function weekly(data,now=Date.now()){
 const end=Date.parse(day(now))-((new Date(now).getUTCDay()+6)%7)*DAY
 const start=end-7*DAY
 const history=data.history||{},mon=history[day(start)],next=history[day(end)]
 const median=values=>{
  const v=values.filter(Number.isFinite).sort((a,b)=>a-b),i=Math.floor(v.length/2)
  return v.length?(v[i]+v[Math.floor((v.length-1)/2)])/2:null
 }
 const accounts=data.rows.map((row,i)=>{
  const from=mon?.followers[i],to=next?.followers[i]
  const latest=Object.values(data.posts).filter(p=>p.i===i&&Date.parse(p.date)>=start&&Date.parse(p.date)<end)
  const measured=latest.filter(p=>p.views!=null)
  const clips=measured.filter(p=>p.type==='video'&&!p.url?.includes('/stories/')&&!(p.i===0&&p.duration>600))
  const mid=median(clips.map(p=>p.views))
  const example=p=>p?{title:p.caption.split('\n')[0].slice(0,110)||'Untitled clip',views:p.views,url:p.url,shares:p.shares,ageDays:Math.floor((data.time-Date.parse(p.date))/DAY)}:null
  const eligible=clips.filter(p=>data.time-Date.parse(p.date)>=48*3600000).sort((a,b)=>b.views-a.views)
  return {handle:row.handle,platform:row.platform,group:i<3?'Show':'Host',healthy:row.ok,posts:latest.length,measured:measured.length,views:measured.length?measured.reduce((n,p)=>n+p.views,0):null,followers:row.followers,followerChange:from!=null&&to!=null?to-from:null,clipCount:clips.length,median:mid,best:example(eligible[0]),review:eligible.length>=3&&eligible.at(-1).views<mid?example(eligible.at(-1)):null}
 })
 return {week:day(start),through:day(end-DAY),checked:new Date(data.time).toISOString(),accounts}
}
async function getBrief(data){
 const current=weekly(data)
 try{
  const name='week-'+current.week,old=await read(name)
  if(old.value)return {...old.value,frozen:true}
  if(new Date().getUTCDay()===1&&data.rows.every(r=>r.ok)&&day(data.time)===day(Date.now())){
   await write(name,current)
   return {...current,frozen:true}
  }
 }catch{ return {...current,archiveError:true} }
 return current
}

const outreachStages=['Identified','Contacted','Replied','Scheduled','Recorded','Passed']
const outreachChannels=['Email','Instagram DM','LinkedIn','SMS/Phone','In-person']
const outreachTouchStatus=['Planned','Sent','Replied','Skipped']
const outreachOwners=['Jaco','Coast']
const clip=(s,n)=>String(s??'').slice(0,n)
const dayOK=s=>!s||/^\d{4}-\d{2}-\d{2}$/.test(s)
function blankTouch(){return {date:'',channel:'Email',status:'Planned',note:''}}
function cleanOutreach(list){
 if(list==null)return []
 if(!Array.isArray(list)||list.length>400)throw Error('Invalid workspace data')
 return list.map(r=>{
  if(!r||typeof r!=='object'||Array.isArray(r))throw Error('Invalid workspace data')
  const name=clip(r.name,120).trim()
  if(!name)throw Error('Invalid workspace data')
  const raw=Array.isArray(r.touches)?r.touches:[]
  if(raw.length>20)throw Error('Invalid workspace data')
  const touches=raw.map(t=>{
   if(t!=null&&(typeof t!=='object'||Array.isArray(t)))throw Error('Invalid workspace data')
   const date=clip(t?.date,10)
   return {date:dayOK(date)?date:'',channel:outreachChannels.includes(t?.channel)?t.channel:'Email',status:outreachTouchStatus.includes(t?.status)?t.status:'Planned',note:clip(t?.note,280)}
  })
  while(touches.length<5)touches.push(blankTouch())
  const followUp=clip(r.followUp,10)
  return {id:clip(r.id,80).trim()||crypto.randomUUID(),name,company:clip(r.company,160),location:clip(r.location,80),email:clip(r.email,160),social:clip(r.social,200),phone:clip(r.phone,40),hook:clip(r.hook,500),stage:outreachStages.includes(r.stage)?r.stage:'Identified',owner:outreachOwners.includes(r.owner)?r.owner:'Jaco',followUp:dayOK(followUp)?followUp:'',notes:clip(r.notes,2000),touches}
 })
}
function cleanBoard(b,prior){
 if(!b||!Array.isArray(b.records)||!b.tags||typeof b.tags!=='object'||Array.isArray(b.tags))throw Error('Invalid workspace data')
 const outreach=b.outreach==null?(Array.isArray(prior?.outreach)?prior.outreach:[]):cleanOutreach(b.outreach)
 const next={records:b.records,tags:b.tags,outreach}
 if(JSON.stringify(next).length>750000)throw Error('Invalid workspace data')
 return next
}
const shell=login=>`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Owner’s Circle · ${login?'Sign in':'Studio'}</title><link rel="icon" href="/logo.jpg"><link rel="stylesheet" href="/studio.css?v=20261224b"><script defer src="/studio.js?v=20261224b"></script></head><body id="${login?'login':'studio'}"><div id="app">Opening Owner’s Circle…</div><dialog id="modal"></dialog></body></html>`
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','private, no-store')
 res.setHeader('X-Robots-Tag','noindex, nofollow')
 res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' https://i.ytimg.com; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
 const reply=(data,status=200)=>{res.statusCode=status;res.setHeader('Content-Type','application/json');res.end(JSON.stringify(data))}
 const go=url=>{res.statusCode=303;res.setHeader('Location',url);res.end()}
 const html=login=>{res.setHeader('Content-Type','text/html; charset=utf-8');res.end(shell(login))}
 const cookie=(v,remember=false)=>res.setHeader('Set-Cookie','__Host-oc='+v+'; Path=/; Secure; HttpOnly; SameSite=Lax'+(!v?'; Max-Age=0':remember?'; Max-Age=2592000':''))
 try{
  const url=new URL(req.url,'https://www.ownerscircle.club'), view=req.query?.view||url.searchParams.get('view')||url.pathname.slice(1)
  const post=req.method==='POST'
  const shared=view==='guest-kit'?'Guest':view==='sponsor-kit'?'Sponsor':null
  if(!post&&req.method!=='GET'&&!(shared&&req.method==='HEAD'))return reply({},405)
  if(post&&(req.headers.origin!=='https://'+req.headers.host||!req.headers['content-type']?.startsWith('application/json')))return reply({},403)
  if(!env.OC_SESSION_SECRET||!env.DASHBOARD_PASSWORD)return reply({error:'Login unavailable'},503)
  if(!post&&env.CRON_SECRET&&equal(req.headers.authorization,'Bearer '+env.CRON_SECRET)){
   const report=await sync(true);await getBrief(report);return reply({time:report.time,connected:report.rows.filter(r=>r.ok).length})
  }
  if(!post&&view==='weekly'&&env.OC_BRIEF_READER&&equal(req.headers.authorization,'Bearer '+env.OC_BRIEF_READER)){
   const data=(await read('inventory')).value
   if(!data)return reply({error:'Awaiting first sync'},503)
   return reply(await getBrief(data))
  }
  const [exp,signature]=(req.headers.cookie?.match(/(?:^|; )__Host-oc=([^;]+)/)?.[1]||'').split('.')
  const signed=Number(exp)>Date.now()&&equal(signature,mac('session:'+exp+':'+env.DASHBOARD_PASSWORD))
  if(!post&&view==='login')return signed?go('/dashboard'):html(true)
  if(!post&&view==='dashboard')return signed?html(false):go('/login')
  const body=post?req.body:{}
  if(post&&body.action==='login'){
   const t=Date.now()
   if(typeof body.username!=='string'||body.username.trim().toLowerCase()!=='admin'||typeof body.password!=='string'||!equal(body.password,env.DASHBOARD_PASSWORD)){
    await new Promise(resolve=>setTimeout(resolve,900))
    return reply({error:'Check your username and password.'},401)
   }
   const remember=body.remember===true
   const until=t+(remember?2592000000:43200000);cookie(until+'.'+mac('session:'+until+':'+env.DASHBOARD_PASSWORD),remember);return reply({ok:true})
  }
  if(post&&body.action==='logout'){cookie('');return reply({ok:true})}
  if(!post&&(shared||(signed&&view==='kit'))){
   const name=shared||url.searchParams.get('name')
   if(!['Guest','Sponsor'].includes(name))return reply({},404)
   const preview=!shared&&url.searchParams.has('cover')
   const media=require('../media.cjs')
   let saved
   try{
    const [data,board]=await Promise.all([sync(),read('board')])
    const kit=media.build(data,board.value?.tags)
    saved=await media.generate(name,kit,read,async(key,value)=>put('oc-v1/'+key+'.json',JSON.stringify(value),{access:'private',addRandomSuffix:false,allowOverwrite:true,contentType:'application/json'}))
   }catch(err){
    console.error('Media render',String(err.message).slice(0,180))
    saved=(await read('media-v1-'+name)).value
    if(!saved)return reply({error:'Kit not available. Check the five accounts and retry.'},503)
    res.setHeader('X-Kit-Status','last-successful')
   }
   const image=url.searchParams.get('cover')==='2'?saved.second:saved.cover
   if(preview&&!image)return reply({error:'Preview unavailable'},503)
   const bytes=Buffer.from(preview?image:saved.pdf,'base64')
   res.setHeader('Content-Type',preview?'image/jpeg':'application/pdf')
   if(!preview)res.setHeader('Content-Disposition',(url.searchParams.has('download')?'attachment':'inline')+'; filename="Owners_Circle_'+name+'_Kit.pdf"')
   res.setHeader('Content-Length',bytes.length)
   return res.end(req.method==='HEAD'?undefined:bytes)
  }
  if(!signed)return reply({error:'Sign in required'},401)
  if(post&&body.action==='save'){
   const old=await read('board')
   if((old.etag||'')!==body.version)return reply({error:'Coast or Jaco changed this workspace. Reload before saving.'},409)
   let next
   try{next=cleanBoard(body.board,old.value)}catch{return reply({error:'Invalid workspace data'},400)}
   const r=await write('board',next,old.etag);return reply({version:r.etag})
  }
  const board=await read('board')
  let data
  try{data=await sync(post&&body.action==='refresh')}catch{
   data=(await read('inventory')).value
   if(!data)throw Error('First sync failed')
   data.failed=true
  }
  const saved=board.value||{}
  reply({data,weekly:await getBrief(data),board:{records:Array.isArray(saved.records)?saved.records:[],tags:saved.tags&&typeof saved.tags==='object'&&!Array.isArray(saved.tags)?saved.tags:{},outreach:Array.isArray(saved.outreach)?saved.outreach:[]},version:board.etag||''})
 }catch(e){console.error('OC workspace',e.name,e.message?.startsWith('First sync')?'sync':'request');reply({error:'Could not load or save the workspace. Please retry.'},503)}
}
