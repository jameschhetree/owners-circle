const { timingSafeEqual, createHash } = require('node:crypto')
const pages = [
  ['youtube','ownerscircletalk'], ['tiktok','owners.circle'], ['instagram','0wnerscircle'],
  ['tiktok','jacolaflare'], ['instagram','jaco.iv']
]
const digest = s => createHash('sha256').update(s).digest()
const fmt = n => n == null ? '—' : n.toLocaleString('en-US')
async function read(path) {
  const res = await fetch('https://zernio.com/api/v1/' + path, {
    headers: {Authorization:'Bearer ' + process.env.ZERNIO_API_KEY},
    redirect:'error', signal:AbortSignal.timeout(12000)
  })
  if (!res.ok) throw Error('Unavailable')
  return res.json()
}
async function metrics(account, range) {
  const id = account._id || account.id
  if (!id) throw Error()
  let posts = 0, views = 0, missing = 0
  const seen = new Set()
  for (let page = 1; page <= 20; page++) {
    const data = await read('analytics?' + new URLSearchParams({...range,accountId:id,page,limit:50}))
    if (data.hasAnalyticsAccess === false || !Array.isArray(data.posts) || !data.pagination) throw Error()
    for (const post of data.posts) {
      const item = post.platforms.find(p => (p.accountId?._id || p.accountId) === id && p.platform === account.platform)
      if (!item || post.status !== 'published' || seen.has(post._id)) continue
      seen.add(post._id)
      posts++
      if (Number.isFinite(item.analytics?.views)) views += item.analytics.views
      else missing++
    }
    if (page >= data.pagination.pages) {
      if (data.posts.length && !posts) throw Error()
      return {posts, views:missing ? null : views}
    }
  }
  throw Error()
}
let cached
async function report() {
  if (cached && Date.now() - cached.time < 300000) return cached
  const time = Date.now()
  const day = t => new Date(t).toISOString().slice(0,10)
  const range = {fromDate:day(time-29*86400000),toDate:day(time)}
  const {accounts} = await read('accounts')
  const rows = await Promise.all(pages.map(async ([platform,handle]) => {
    const row = {platform,handle}
    const matches = accounts.filter(a => a.platform === platform && a.username?.replace(/^@/,'').toLowerCase() === handle && a.isActive === true)
    if (matches.length !== 1) return {...row,state:matches.length ? 'Check connection' : 'Pending'}
    const a = matches[0]
    if (Number.isFinite(a.followersCount)) row.followers = a.followersCount
    try {return {...row,...await metrics(a,range),state:'Connected'}}
    catch {return {...row,state:'Stats unavailable'}}
  }))
  return cached = {rows,time,...range}
}
function render({rows,fromDate,toDate,time}) {
  const table = (title, group) => `<h2>${title}</h2><table><thead><tr><th>Account</th><th>Followers</th><th>Posts</th><th>Views</th></tr></thead><tbody>${group.map(r=>`<tr><td>@${r.handle}<small>${r.platform} · ${r.state}</small></td><td>${fmt(r.followers)}</td><td>${fmt(r.posts)}</td><td>${fmt(r.views)}</td></tr>`).join('')}</tbody></table>`
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Owner’s Circle | Social analytics</title>
<style>body{background:#151312;color:#fff7e7;font:16px system-ui;margin:6vh auto;padding:0 4%;max-width:850px}h1{font:clamp(38px,7vw,74px) Georgia;margin:16px 0}h2{margin:44px 0 12px;font:28px Georgia}b{color:#f89784;letter-spacing:.15em}p,small,th{color:#c5bcb2;font-weight:400}table{width:100%;border-collapse:collapse;text-align:right;font-variant-numeric:tabular-nums}th,td{padding:16px 0;border-bottom:1px solid #49423d}small{display:block;margin-top:5px}td:first-child,th:first-child{text-align:left}p{line-height:1.6;font-size:14px}@media(max-width:540px){table{font-size:12px}small{max-width:128px}}</style>
<b>OWNER’S CIRCLE</b><h1>Social analytics</h1><p>${fromDate} to ${toDate} · 30 days, UTC</p>
${table('The show',rows.slice(0,3))}${table('Jaco',rows.slice(3))}
<p>Views are cumulative for posts published in this window. Followers include YouTube subscribers. Jaco’s accounts include personal posts. A dash means data is unavailable.</p><p>Zernio · Checked ${new Date(time).toUTCString()}</p></html>`
}
module.exports = async (req,res) => {
  res.setHeader('Cache-Control','private, no-store')
  res.setHeader('X-Robots-Tag','noindex, nofollow')
  res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'")
  const password = process.env.DASHBOARD_PASSWORD
  const expected = 'Basic ' + Buffer.from('owner:' + password).toString('base64')
  if (!password || !timingSafeEqual(digest(expected),digest(req.headers.authorization || ''))) {
    res.setHeader('WWW-Authenticate','Basic realm="Owners Circle", charset="UTF-8"')
    res.statusCode = 401
    return res.end('Sign in required')
  }
  if (req.method !== 'GET') {res.statusCode=405; return res.end()}
  try {
    const html = render(await report())
    res.setHeader('Content-Type','text/html; charset=utf-8')
    res.end(html)
  } catch {res.statusCode=503; res.end('Zernio unavailable. Try again shortly.')}
}
