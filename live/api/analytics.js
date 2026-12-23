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
async function z(path){
 const r=await fetch('https://zernio.com/api/v1/'+path,{headers:{Authorization:'Bearer '+env.ZERNIO_API_KEY},signal:AbortSignal.timeout(22000),redirect:'error'})
 if(!r.ok)throw Error('Service '+r.status)
 return r.json()
}
const number=x=>Number.isFinite(x)?x:null
async function collect(a,i,t){
 const id=a._id||a.id, posts={}
 if(!id)throw Error()
 for(let page=1;page<=100;page++){
  const data=await z('analytics?'+new URLSearchParams({fromDate:day(t-364*86400000),toDate:day(t),accountId:id,page,limit:50}))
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
async function sync(force=false){
 const old=await read('inventory'),t=Date.now()
 if(old.value&&t-old.value.time<(force?60000:3600000))return {...old.value,cached:true}
 const {accounts}=await z('accounts')
 const posts=old.value?.posts||{},history=old.value?.history||{},today=day(t)
 const rows=await Promise.all(pages.map(async ([platform,handle],i)=>{
  const prior=old.value?.rows[i],row={...prior,platform,handle,ok:false}
  const matches=accounts.filter(a=>a.isActive===true&&a.platform===platform&&a.username?.replace(/^@/,'').toLowerCase()===handle)
  if(matches.length!==1)return {...row,error:'Check connection'}
  try{
   const batch=await collect(matches[0],i,t)
   Object.assign(posts,batch)
   return {platform,handle,ok:true,followers:number(matches[0].followersCount),time:t,count:Object.keys(batch).length}
  }catch{return {...row,error:'Sync failed'}}
 }))
 if(!rows.some(r=>r.ok))throw Error('No account returned data')
 const counts={}
 for(const p of Object.values(posts))if(rows[p.i].ok&&p.seen===today&&p.views!=null)counts[p.key]=p.views
 history[today]={followers:rows.map(r=>r.ok?r.followers:null),counts}
 const out={time:t,rows,posts,history}
 await write('inventory',out,old.etag)
 return out
}
const attempts=new Map()
const shell=login=>`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Owner’s Circle · ${login?'Sign in':'Studio'}</title><link rel="icon" href="/logo.jpg"><link rel="stylesheet" href="/studio.css"><script defer src="/studio.js"></script></head><body id="${login?'login':'studio'}"><div id="app">Opening Owner’s Circle…</div><dialog id="modal"></dialog></body></html>`
module.exports=async(req,res)=>{
 res.setHeader('Cache-Control','private, no-store')
 res.setHeader('X-Robots-Tag','noindex, nofollow')
 res.setHeader('Content-Security-Policy',"default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' https://i.ytimg.com; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
 const reply=(data,status=200)=>{res.statusCode=status;res.setHeader('Content-Type','application/json');res.end(JSON.stringify(data))}
 const go=url=>{res.statusCode=303;res.setHeader('Location',url);res.end()}
 const html=login=>{res.setHeader('Content-Type','text/html; charset=utf-8');res.end(shell(login))}
 const cookie=v=>res.setHeader('Set-Cookie','__Host-oc='+v+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age='+(v?43200:0))
 try{
  const url=new URL(req.url,'https://www.ownerscircle.club'), view=req.query?.view||url.searchParams.get('view')||url.pathname.slice(1)
  const post=req.method==='POST'
  if(!post&&req.method!=='GET')return reply({},405)
  if(post&&(req.headers.origin!=='https://'+req.headers.host||!req.headers['content-type']?.startsWith('application/json')))return reply({},403)
  if(!env.OC_SESSION_SECRET||!env.DASHBOARD_PASSWORD)return reply({error:'Login unavailable'},503)
  if(!post&&env.CRON_SECRET&&equal(req.headers.authorization,'Bearer '+env.CRON_SECRET)){
   const report=await sync(true);return reply({time:report.time,connected:report.rows.filter(r=>r.ok).length})
  }
  const [exp,signature]=(req.headers.cookie?.match(/(?:^|; )__Host-oc=([^;]+)/)?.[1]||'').split('.')
  const signed=Number(exp)>Date.now()&&equal(signature,mac('session:'+exp+':'+env.DASHBOARD_PASSWORD))
  if(!post&&view==='login')return signed?go('/dashboard'):html(true)
  if(!post&&view==='dashboard')return signed?html(false):go('/login')
  const body=post?req.body:{}
  if(post&&body.action==='login'){
   const ip=req.headers['x-real-ip']||req.socket.remoteAddress,t=Date.now()
   for(const [k,v] of attempts)if(v.until<t)attempts.delete(k)
   const a=attempts.get(ip)||{n:0,until:t+600000}
   if(a.n>=8)return reply({error:'Try again in ten minutes.'},429)
   if(body.username!=='admin'||typeof body.password!=='string'||!equal(body.password,env.DASHBOARD_PASSWORD)){
    a.n++;attempts.set(ip,a);return reply({error:'Check your username and password.'},401)
   }
   attempts.delete(ip)
   const until=t+43200000;cookie(until+'.'+mac('session:'+until+':'+env.DASHBOARD_PASSWORD));return reply({ok:true})
  }
  if(post&&body.action==='logout'){cookie('');return reply({ok:true})}
  if(!signed)return reply({error:'Sign in required'},401)
  if(post&&body.action==='save'){
   const b=body.board
   if(!b||!Array.isArray(b.records)||!b.tags||typeof b.tags!=='object'||JSON.stringify(b).length>500000)return reply({error:'Invalid workspace data'},400)
   const old=await read('board')
   if((old.etag||'')!==body.version)return reply({error:'Coast or Jaco changed this workspace. Reload before saving.'},409)
   const r=await write('board',b,old.etag);return reply({version:r.etag})
  }
  const board=await read('board')
  let data
  try{data=await sync(post&&body.action==='refresh')}catch{
   data=(await read('inventory')).value
   if(!data)throw Error('First sync failed')
   data.failed=true
  }
  reply({data,board:board.value||{records:[],tags:{}},version:board.etag||''})
 }catch(e){console.error('OC workspace',e.name,e.message?.startsWith('First sync')?'sync':'request');reply({error:'Could not load or save the workspace. Please retry.'},503)}
}
