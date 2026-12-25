/* LOCKED DESIGN. Edit content.js instead. */
(function(){
var root=document.getElementById('kit'),warn=document.getElementById('warn'),K=window.KIT;
if(!K){warn.textContent='content.js has a typing error, most likely a missing comma or quote. Undo the last edit and reload.';return}
try{
var S=K.stats,kind=document.body.dataset.kit,problems=[];
var num=function(v,w){var n=typeof v==='string'?Number(v.replace(/,/g,'')):v;if(typeof n!=='number'||!isFinite(n)){problems.push(w+' needs a plain number.');return 0}return n};
S.accounts.forEach(function(a){a.views=num(a.views,a.handle+' views');a.posts=num(a.posts,a.handle+' posts')});
K.guests.forEach(function(g){g.views=num(g.views,g.name+' views');g.posts=num(g.posts,g.name+' posts')});
var sum=function(a,k){return a.reduce(function(t,x){return t+x[k]},0)},f=function(n){return n.toLocaleString('en-US')};
var tok={views:f(sum(S.accounts,'views')),posts:f(sum(S.accounts,'posts')),followers:f(num(S.followers,'followers')),episodes:f(num(S.episodes,'episodes')),from:S.from,to:S.to,checked:S.checked};
var e=function(s){return String(s==null?'':s).replace(/\{(\w+)\}/g,function(m,k){return k in tok?tok[k]:m}).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/\n/g,'<br>')};
var u=function(s){return /^(https?:|mailto:)/i.test(s||'')?e(s):'#'};
var img=function(n){return /^https:/i.test(n||'')?e(n):'design/img/'+e(n)};
var bar=function(label,w,v,max,top,lw,st){return '<div class="bar'+(top?' l':'')+'"><span class="n" style="width:'+lw+'in">'+label+'</span><i style="'+(st||'')+'width:'+(max?w*v/max:0).toFixed(3)+'in"></i><b class="v">'+f(v)+'</b></div>'};
var h2=function(t,g){return '<h2 style="margin-bottom:'+(g||.12)+'in">'+e(t)+'</h2>'};
var three=function(a){return '<div class="c3">'+a.map(function(x){return '<div><h3>'+e(x.title)+'</h3><p class="soft">'+e(x.text)+'</p></div>'}).join('')+'</div>'};
var brand='<div class="brand"><img src="design/img/crest_badge.png" alt="Owner’s Circle crest">Owner’s Circle</div>';
function page(o){return '<section class="page"><div class="hero"><div class="txt" style="width:'+o.tw+'in">'+brand+o.head+'<p>'+e(o.intro)+'</p></div><img class="ph" style="width:'+o.pw+'in" src="'+img(o.photo)+'" alt="'+e(o.alt)+'"></div><div class="main">'+o.body+'</div><div class="ft"><a class="btn" href="'+u(o.btn.url)+'">'+e(o.btn.text)+'</a><span><a href="https://www.ownerscircle.club/">ownerscircle.club</a> &nbsp;|&nbsp; <a href="'+o.link[1]+'">'+o.link[0]+'</a></span></div></section>'}
function build(list,map,where){return list.map(function(n,i){if(!map[n]){problems.push('"'+n+'" is not a section on the '+where+' page.');return ''}return map[n](i)}).join('')}
var R=function(i){return i?'rule ':''};
var OC=['@owners.circle','https://www.instagram.com/owners.circle'],JV=['@jaco.iv','https://www.instagram.com/jaco.iv/'];
var first;
if(kind==='sponsor'){var P=K.sponsor;
 var pl={};S.accounts.forEach(function(a){pl[a.platform]=(pl[a.platform]||0)+a.views});
 var pa=Object.keys(pl).map(function(k){return[k,pl[k]]}).sort(function(a,b){return b[1]-a[1]});
 first=page({tw:4.05,pw:3.6,head:'<h1 style="font-size:29pt">'+e(P.headline)+'</h1>',intro:P.intro,photo:P.photo,alt:'Jaco and Owner’s Circle guests',btn:P.button,link:OC,body:build(P.sections,{
  stats:function(i){return '<div class="'+R(i)+'c2" style="grid-template-columns:2.55in 1fr;align-items:start"><div><div class="num">'+tok.views+'</div><p class="lab" style="margin-top:.06in">'+e(P.stats.label)+'</p><p class="note">'+e(P.stats.detail)+'</p></div><div class="bars">'+pa.map(function(x,j){return bar('<b>'+e(x[0])+'</b>',2.5,x[1],pa[0][1],!j,1.05)}).join('')+'<p style="margin-top:.03in"><b class="lab">'+tok.followers+'</b> followers and subscribers &nbsp; <b class="lab">'+tok.episodes+'</b> full episodes</p></div></div><p class="note">'+e(P.stats.note)+'</p>'},
  watch:function(i){return '<div class="'+R(i)+'">'+h2(P.watch.title)+'<div class="c3" style="gap:.2in">'+P.watch.items.map(function(x){var g=K.guests.filter(function(y){return y.name===x.guest})[0];if(!g)problems.push('"'+x.guest+'" is not in the guests list.');return '<div style="display:flex;gap:.12in"><img src="'+img(x.image)+'" alt="'+e(x.title)+'" style="width:.95in;height:1.69in;object-fit:cover"><div><h3 style="font-size:14.5pt"><a href="'+u(x.url)+'">'+e(x.title)+'</a></h3><p class="note">'+(g?f(g.views)+' views, '+f(g.posts)+' posts':'')+'</p><p style="margin-top:.05in;font-size:9.5pt;line-height:1.4">'+e(x.text)+'</p></div></div>'}).join('')+'</div></div>'},
  partner:function(i){return '<div class="'+R(i)+'">'+h2(P.partner.title)+three(P.partner.items)+'</div>'},
  terms:function(){return '<p class="note">'+e(P.terms)+'</p>'}},'sponsor')});
}else{var G=K.guest,gs=K.guests.slice().sort(function(a,b){return b.views-a.views}),mx=gs.length?gs[0].views:0;
 first=page({tw:3.3,pw:4.3,head:'<h1>'+e(G.headline)+'</h1>',intro:G.intro,photo:G.photo,alt:'Owner’s Circle guests',btn:G.button,link:OC,body:build(G.sections,{
  format:function(i){return '<div class="'+R(i)+'">'+h2(G.format.title)+three(G.format.items)+'<p style="margin-top:.12in">'+e(G.format.closer)+' <span style="font:italic 500 15pt CG;color:#6E1A26">'+e(G.format.question)+'</span></p></div>'},
  results:function(i){return '<div class="'+R(i)+'c2" style="grid-template-columns:4.1in 1fr"><div>'+h2(G.results.title)+'<div class="bars" style="gap:.05in">'+gs.map(function(g,j){return bar('<b>'+e(g.name)+'</b>, '+f(g.posts)+(j?'':' posts'),1.55,g.views,mx,true,1.75,'height:.2in;')}).join('')+'</div></div><div>'+h2(G.results.prepTitle)+G.results.prep.map(function(t,j){return '<p class="soft"'+(j?' style="margin-top:.07in"':'')+'>'+e(t)+'</p>'}).join('')+'</div></div><p class="note">'+e(G.results.note)+'</p>'},
  episodes:function(i){if(G.episodes.items.length>8)problems.push('Only 8 episodes fit in the row.');return '<div class="'+R(i)+'">'+h2(G.episodes.title)+'<div class="th">'+G.episodes.items.slice(0,8).map(function(x){return '<a href="'+u(x.url)+'"><img src="'+img(x.image)+'" alt="'+e(x.name)+'" style="aspect-ratio:16/9;object-fit:cover"></a>'}).join('')+'</div><p class="note" style="margin-top:.09in">'+e(G.episodes.note)+'</p></div>'}},'guest')});
}
var J=K.jaco,sp=kind==='sponsor',ch=S.accounts.filter(function(a){return !a.noteOnly}).sort(function(a,b){return b.views-a.views}),nt=S.accounts.filter(function(a){return a.noteOnly});
var second=page({tw:4.3,pw:3.25,head:'<div><h1 style="font-size:60pt;line-height:.85">'+e(J.name)+'</h1><p style="font:italic 500 18pt/1.2 CG;color:#C9A24D;margin-top:.17in">'+e(J.tagline)+'</p></div>',intro:sp?J.introForSponsors:J.introForGuests,photo:J.photo,alt:'Jaco at the microphone',btn:sp?J.buttonForSponsors:J.buttonForGuests,link:JV,body:build(J.sections,{
 story:function(i){return '<div class="'+R(i)+'c2" style="grid-template-columns:4.35in 1fr"><div>'+h2(J.story.title,.1)+'<p>'+e(J.story.text)+'</p></div><div>'+h2(J.story.factsTitle,.1)+J.story.facts.map(function(x,j){return '<p class="soft"'+(j?' style="margin-top:.06in"':'')+'><b>'+e(x.bold)+'</b> '+e(x.text)+'</p>'}).join('')+'</div></div>'},
 topics:function(i){return '<div class="'+R(i)+'">'+h2(J.topics.title,.1)+three(J.topics.items)+'</div>'},
 reach:function(i){return '<div class="'+R(i)+'c2" style="grid-template-columns:4.5in 1fr"><div>'+h2(J.reach.title,.1)+'<div class="bars">'+ch.map(function(a){return bar('<b>'+e(a.platform)+'</b> <a href="'+u(a.url)+'">'+e(a.handle)+'</a>',1.6,a.views,ch[0].views,true,1.95)}).join('')+'</div></div><div><div class="num" style="font-size:31pt;margin-top:.05in">'+tok.views+'</div><p class="lab" style="margin-top:.05in">'+e(J.reach.label)+'</p>'+nt.map(function(a){return '<p class="note">Includes '+f(a.views)+' on <a href="'+u(a.url)+'">'+e(a.handle)+'</a>.</p>'}).join('')+'<p class="note" style="margin-top:.06in"><b>'+tok.followers+'</b> '+e(J.reach.followersNote)+'</p></div></div><p class="note">'+e(J.reach.note)+'</p>'},
 video:function(i){return '<div class="'+R(i)+'" style="display:flex;gap:.2in;align-items:center"><a href="'+u(J.video.url)+'"><img src="'+img(J.video.image)+'" alt="'+e(J.video.title)+'" style="width:1.15in;display:block"></a><div><h3><a href="'+u(J.video.url)+'">'+e(J.video.title)+'</a></h3><p class="soft">'+e(J.video.text)+'</p></div></div>'}},'Jaco')});
root.innerHTML=first+second;
/* Fit guard: shrink slightly if needed, then warn. The page frame never moves. */
function fit(){[].forEach.call(document.querySelectorAll('.page'),function(p,i){
 var m=p.querySelector('.main'),t=p.querySelector('.txt');
 var over=function(){var k=m.children,last=k[k.length-1];if(!last)return 0;var box=m.getBoundingClientRect(),need=0;[].forEach.call(k,function(c){need+=c.getBoundingClientRect().height});return need+(k.length-1)*10-(box.height-54*box.width/816)};
 var z=1;while(over()>0&&z>.9){z-=.02;[].forEach.call(m.children,function(c){c.style.zoom=z})}
 if(over()>0)problems.push('Page '+(i+1)+' has too much text. Shorten something or remove a section.');
 var need=0;[].forEach.call(t.children,function(c){need+=c.getBoundingClientRect().height});if(need>t.getBoundingClientRect().height+1)problems.push('Page '+(i+1)+' headline or intro is too long.');
 [].forEach.call(p.querySelectorAll('.bar'),function(b){if(b.scrollWidth>b.clientWidth+1)problems.push('Page '+(i+1)+': a chart label is too long.')});
 [].forEach.call(p.querySelectorAll('img'),function(g){if(g.complete&&!g.naturalWidth)problems.push('Missing image: '+g.getAttribute('src'))})});
 warn.textContent=problems.filter(function(x,i,a){return a.indexOf(x)===i}).join('  ');document.body.dataset.ready='1'}
var go=function(){(document.fonts?document.fonts.ready:Promise.resolve()).then(fit)};
if(document.readyState==='complete')go();else window.addEventListener('load',go);
}catch(err){warn.textContent='Something in content.js is missing or misnamed: '+err.message}
})();
