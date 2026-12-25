const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const root=path.join(process.cwd(),'livekit')
const window={}
require('node:vm').runInNewContext(fs.readFileSync(path.join(root,'content.js'),'utf8'),{window})
const fmt=t=>new Date(t).toLocaleDateString('en-US',{month:'long',year:'numeric',day:'numeric',timeZone:'UTC'})
const normalize=s=>s.toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,44)
const rules=[/boss\s*beez/i,/lashonda/i,/\bg[. ]*pack\b|_gpack/i,/eclectic/i,/jodieous/i,/champ+\s*powell|champ+owell/i,null,/\briz\b|rizthagreat/i]
function build(data,tags={}){
 if(data.failed||data.rows.length!==5||data.rows.some(r=>!r.ok||!Number.isFinite(r.followers)))throw Error('Incomplete sync')
 const kit=structuredClone(window.KIT),s=kit.stats,items=kit.guest.episodes.items
 s.to=s.checked=fmt(data.time)
 if(new Date(data.time).getUTCFullYear()>2026)s.from='September 1, 2026'
 s.followers=data.rows.reduce((v,r)=>v+r.followers,0)
 const accounts=data.rows.map(r=>s.accounts.find(a=>a.handle==='@'+r.handle&&a.platform.toLowerCase()===r.platform))
 if(new Set(accounts).size!==5||accounts.includes(undefined))throw Error('Account mismatch')
 kit.jaco.reach.followersNote='followers and subscribers, '+data.rows[4].followers.toLocaleString('en-US')+' of them on @jaco.iv'
 for(const x of [...accounts,...kit.guests])x.views=x.posts=0
 const posts=Object.values(data.posts).filter(p=>p.date>='2026-09-01'&&Number.isFinite(p.views))
 const captions=new Set(posts.filter(p=>p.i<3).map(p=>normalize(p.caption)).filter(c=>c.length===44))
 const videos=new Set(items.map(x=>new URL(x.url).searchParams.get('v')))
 for(const p of posts){
  const c=p.caption,full=items.findIndex(x=>p.key==='0-'+new URL(x.url).searchParams.get('v'))+1
  const matches=rules.flatMap((r,i)=>r?.test(c)?[i+1]:[])
  const ep=Number(tags[p.key]?.ep??(full||Number(c.match(/\bep(?:isode)?[. #]*0?(\d+)\b/i)?.[1])||(matches.length===1?matches[0]:0)))
  if(p.i>=3&&!ep&&!/owner[’']?s?\s*circle/i.test(c)&&!captions.has(normalize(c)))continue
  if(p.i===0&&p.duration>=600)videos.add(p.key.slice(2))
  const guest=kit.guests.find(g=>g.name===items[ep-1]?.name)
  for(const x of [accounts[p.i],guest])if(x){x.posts++;x.views+=p.views}
 }
 s.episodes=videos.size
 if(accounts.some(a=>!a.posts))throw Error('No measured posts')
 return kit
}
async function render(name,kit){
 const {default:bin}=await import('@sparticuz/chromium')
 const {chromium}=require('playwright-core')
 const browser=await chromium.launch({executablePath:await bin.executablePath(),args:bin.args.filter(x=>!x.includes('disable-web-security'))})
 try{
  const page=await browser.newPage({viewport:{width:816,height:1056}})
  await page.emulateMedia({media:'print'})
  await page.route('**/*',route=>{
   const u=new URL(route.request().url()),f=u.pathname.slice(1)
   if(u.origin!=='https://kit.local'||!/^([\w.-]+\/)*[\w.-]+$/.test(f)||f.includes('..'))return route.abort()
   if(f==='content.js')return route.fulfill({contentType:'application/javascript',body:'window.KIT='+JSON.stringify(kit)})
   return route.fulfill({path:path.join(root,f)})
  })
  await page.goto('https://kit.local/'+name.toLowerCase()+'.html')
  await page.waitForSelector('body[data-ready="1"]',{timeout:6000})
  const warn=await page.locator('#warn').textContent()
  if(warn||await page.locator('.page').count()!==2)throw Error('Layout '+warn)
  const pdf=await page.pdf({preferCSSPageSize:true,printBackground:true})
  const cover=await page.locator('.page').first().screenshot({type:'jpeg',quality:80})
  const second=await page.locator('.page').nth(1).screenshot({type:'jpeg',quality:88})
  return {pdf:pdf.toString('base64'),cover:cover.toString('base64'),second:second.toString('base64')}
 }finally{await browser.close()}
}
let queue=Promise.resolve()
const jobs=new Map()
async function generate(name,kit,read,write){
 const hash=crypto.createHash('sha256').update(JSON.stringify(kit)).digest('hex'),key='media-v1-'+name
 const old=await read(key)
 if(old.value?.hash===hash&&old.value.second)return old.value
 if(!jobs.has(key+hash))jobs.set(key+hash,(async()=>{
  const task=queue.then(()=>render(name,kit))
  queue=task.catch(()=>{})
  const value={hash,...await task}
  try{await write(key,value,old.etag)}catch{console.warn('Media cache write skipped')}
  return value
 })().finally(()=>jobs.delete(key+hash)))
 return jobs.get(key+hash)
}
module.exports={build,render,generate}
