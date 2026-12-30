(()=>{
'use strict';
const PASS=0.75, KEY='atelier.v1';
if(/[?&]demo\b/.test(location.search))try{Object.defineProperty(window,'localStorage',{value:window.sessionStorage,configurable:true})}catch(e){}
if(/[?&]still\b/.test(location.search))document.documentElement.classList.add('still');
const PROTO=(/[?&]proto=(\w+)/.exec(location.search)||[])[1]||'a'; /* design A is the live design; ?proto=0 shows the previous one */
try{if(localStorage.getItem('atelier.rail'))document.documentElement.classList.add('rail')}catch(e){}
if(PROTO==='a'){document.documentElement.classList.add('protoA');[['link','stylesheet','css/proto-a.css?v=151']].forEach(([t,r,h])=>{const l=document.createElement(t);l.rel=r;l.href=h;document.head.appendChild(l)})}
const CUR=window.DW_CURRICULUM, WEEKS=window.DW_WEEKS, TRACKS=window.DW_TRACKS, EX=window.DW_EXTRAS||{}, IL=window.DW_ILLUS||{};
const TC={visual:'coral',cognition:'blue',research:'gold',interaction:'green',systems:'violet',access:'pink',ai:'cyan',service:'lime',product:'amber',theory:'clay'}; /* topic -> hue; the light and dark shades live in css/app.css */
const CONTENT={};(window.DW_DAYS||[]).forEach(d=>{d.minutes=Math.max(6,Math.round(d.body.split(/\s+/).length/170)+3);d.extras=EX[d.day]||null;d.illus=(IL[d.day]||[]).map(x=>({...x,type:'illus'}));CONTENT[d.day]=d});
const meta=n=>CUR[n-1];
const tcv=(k,paper)=>`--tc:var(--${paper?'hue':'h'}-${TC[k]}${paper?'-l':''});--tcl:var(--hue-${TC[k]}-l);--tcd:var(--hue-${TC[k]}-d)`,tcs=(k,paper)=>`style="${tcv(k,paper)}"`;
const artVars=pl=>`--a:var(--art-${pl.a});--b:var(--art-${pl.b});--c:var(--art-${pl.c});--panel:var(--panel-${pl.p})`,PAL0={a:'coral',b:'cyan',c:'gold',p:'indigo'};
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad=n=>String(n).padStart(2,'0');

/* ---------- icons ---------- */
const IC={
 home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
 path:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2z"/><path d="M9 4v14M15 6v14"/>',
 notes:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
 repeat:'<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 014-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 01-4 4H4"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
 book:'<path d="M4 19.5A2.5 2.5 0 016.5 17H20V3H6.5A2.5 2.5 0 004 5.5z"/><path d="M6.5 17a2.5 2.5 0 000 4H20v-4"/>',
 sliders:'<path d="M4 6h8M18 6h2M4 12h2M12 12h8M4 18h10M20 18h0"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
 more:'<circle cx="5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="19" cy="12" r="1.4"/>',
 flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7"/>',
 lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
 ext:'<path d="M7 17L17 7M8 7h9v9"/>',
 play:'<path d="M8 5l11 7-11 7z"/>',
 close:'<path d="M6 6l12 12M18 6L6 18"/>',
 pause:'<path d="M8 5v14M16 5v14"/>',
 print:'<path d="M7 8V3h10v5"/><path d="M7 17H5a1 1 0 01-1-1v-6a2 2 0 012-2h12a2 2 0 012 2v6a1 1 0 01-1 1h-2"/><path d="M7 14h10v7H7z"/>',
 download:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
 copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/>',
 star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 pen:'<path d="M4 20l4-1 11-11-3-3L5 16z"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'
};
const icon=(n,s=20)=>`<svg class="i" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||''}</svg>`;

/* ---------- state ---------- */
{const m=/[?&]seed=(\d+)/.exec(location.search);if(m){const d={};for(let i=1;i<+m[1];i++)d[i]={read:true,best:1,attempts:1,passedOn:'2020-01-01',note:'',rating:0};localStorage.setItem(KEY,JSON.stringify({onboarded:true,plan:null,days:d,missed:[],streak:{last:null,count:0},activity:{},scores:[],theme:'auto',paceLock:false,started:today()}))}}
let S=load();
function load(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.days){s.activity=s.activity||{};s.scores=s.scores||[];s.missed=s.missed||[];s.streak=s.streak||{last:null,count:0};if(s.onboarded===undefined)s.onboarded=Object.keys(s.days).length>0;return s}}catch(e){}return{onboarded:false,plan:null,days:{},missed:[],streak:{last:null,count:0},activity:{},scores:[],theme:'auto',paceLock:false,started:today()}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(typeof scheduleUpload==='function')scheduleUpload()}
function dstr(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
function today(){return dstr(new Date())}
const D=n=>S.days[n]||(S.days[n]={read:false,best:0,attempts:0,passedOn:null,note:'',rating:0});
const passed=n=>!!(S.days[n]&&S.days[n].best>=PASS);
function unlocked(n){const p=PLN(),i=p.indexOf(n);if(i<0)return passed(n);if(i===0)return true;const pr=p[i-1];if(!passed(pr))return false;if(S.paceLock&&S.days[pr].passedOn===today())return false;return true}
const doneCount=()=>PLN().filter(passed).length;
const currentDay=()=>{for(const d of PLN())if(!passed(d))return d;return null};
/* ---------- personalised path ---------- */
const LPT=window.DW_LP||[];
const LEVELS=[{k:'beginner',n:'Beginner',s:'New to design',d:'New to design. Start from the foundations and build up.'},{k:'intermediate',n:'Intermediate',s:'Some experience',d:'You have done some design work. Skip the basics and go deeper.'},{k:'pro',n:'Pro',s:'Design daily',d:'You design every day. Focus on advanced, strategic and research-heavy topics.'}];
const lessonLP=d=>{const t=LPT[d-1]||'22';return{L:+t[0],P:+t[1]}};
function buildPlan(level,len){
  const lv=Math.max(1,LEVELS.findIndex(x=>x.k===level)+1),all=CUR.map(c=>c.day),last=all[all.length-1];
  if(len>=all.length){
    if(lv===1)return all.slice();
    const rest=all.filter(d=>d!==last),body=rest.map((d,i)=>({d,i,k:Math.abs(lessonLP(d).L-lv)})).sort((a,b)=>a.k-b.k||a.i-b.i).map(x=>x.d);
    return [...body,last];
  }
  const pick=new Set([last]),cnt={};cnt[meta(last).track]=1;
  const score=d=>{const x=lessonLP(d);return 2*x.P-2.5*Math.abs(x.L-lv)};
  while(pick.size<len){
    let best=null;
    for(const d of all){if(pick.has(d))continue;const sc=score(d)-(cnt[meta(d).track]||0)*.05;if(best===null||sc>best.sc+1e-9)best={d,sc}}
    pick.add(best.d);cnt[meta(best.d).track]=(cnt[meta(best.d).track]||0)+1;
  }
  return all.filter(d=>pick.has(d));
}
const planHours=ids=>{const m=ids.reduce((a,d)=>a+((CONTENT[d]&&CONTENT[d].minutes)||11),0);return Math.round(m/60*10)/10};
const PLN=()=>S.plan&&S.plan.ids&&S.plan.ids.length?S.plan.ids:CUR.map(c=>c.day);
const dayNo=n=>PLN().indexOf(n)+1||n;
const planTotal=()=>PLN().length;
const nextOf=n=>{const p=PLN(),i=p.indexOf(n);return i>-1&&i<p.length-1?p[i+1]:null};
const prevOf=n=>{const p=PLN(),i=p.indexOf(n);return i>0?p[i-1]:null};
const isRefresher=d=>!!(S.plan&&S.plan.len>=90&&S.plan.level!=='beginner'&&lessonLP(d).L<(S.plan.level==='pro'?3:2));
function planWeeks(){const p=PLN().map(meta),out=[];for(let i=0;i<p.length;i+=7){const ds=p.slice(i,i+7),cnt={};ds.forEach(c=>cnt[c.week]=(cnt[c.week]||0)+1);const w=+Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]||a-b)[0];out.push({n:out.length+1,title:WEEKS[w-1],w,ds})}return out}
const planLabel=()=>S.plan?`${(LEVELS.find(l=>l.k===S.plan.level)||LEVELS[0]).n} · ${S.plan.len} days`:'Full course · 90 days';
function touchStreak(){
  const t=today(),s=S.streak;S.activity[t]=true;if(s.last===t)return;
  const y=new Date();y.setDate(y.getDate()-1);
  s.count=(s.last===dstr(y))?s.count+1:1;s.last=t;
}
const mqDark=matchMedia('(prefers-color-scheme:dark)');
function theme(){document.documentElement.setAttribute('data-theme',S.theme==='auto'?(mqDark.matches?'dark':'light'):S.theme)} /* always resolved, so Auto gets every dark-mode colour */
mqDark.addEventListener&&mqDark.addEventListener('change',()=>{if(S.theme==='auto')theme()});
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),2200)}

/* ---------- markdown ---------- */
function inline(s){return esc(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/(^|[^*])\*([^*\n]+)\*/g,'$1<em>$2</em>')}
function md(src){
  const L=String(src||'').replace(/\r/g,'').split('\n');let h='',i=0;
  while(i<L.length){
    const l=L[i];if(!l.trim()){i++;continue}
    let m;
    if((m=l.match(/^(#{1,4})\s+(.*)/))){const lv=Math.max(2,Math.min(3,m[1].length));h+=`<h${lv}>${inline(m[2])}</h${lv}>`;i++;continue}
    if(/^\s*[-*]\s+/.test(l)){h+='<ul>';while(i<L.length&&/^\s*[-*]\s+/.test(L[i])){h+='<li>'+inline(L[i].replace(/^\s*[-*]\s+/,''))+'</li>';i++}h+='</ul>';continue}
    if(/^\s*\d+[.)]\s+/.test(l)){h+='<ol>';while(i<L.length&&/^\s*\d+[.)]\s+/.test(L[i])){h+='<li>'+inline(L[i].replace(/^\s*\d+[.)]\s+/,''))+'</li>';i++}h+='</ol>';continue}
    if(/^>\s?/.test(l)){let q=[];while(i<L.length&&/^>\s?/.test(L[i])){q.push(L[i].replace(/^>\s?/,''));i++}h+='<blockquote>'+inline(q.join(' '))+'</blockquote>';continue}
    let p=[];while(i<L.length&&L[i].trim()&&!/^(#{1,4}\s|\s*[-*]\s|\s*\d+[.)]\s|>)/.test(L[i])){p.push(L[i]);i++}
    h+='<p>'+inline(p.join(' '))+'</p>';
  }
  return h;
}
function splitSecs(body){
  const secs=[];let cur={t:null,l:[]};
  String(body||'').replace(/\r/g,'').split('\n').forEach(l=>{
    const m=l.match(/^##\s+(.*)/);
    if(m){if(cur.l.join('').trim()||cur.t!==null)secs.push(cur);cur={t:m[1],l:[l]}}else cur.l.push(l)});
  secs.push(cur);return secs;
}
const safeUrl=u=>/^https?:\/\//i.test(u)?u:'#';
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- generative cover art (deterministic per day) ---------- */
function rng(seed){let s=(seed*2654435761)%4294967296;return()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}}
function art(day,track){
  const r=rng(day*97+track.length*13),c=TC[track];let g='';
  const kind=day%5;
  for(let i=0;i<5;i++){const x=40+r()*320,y=30+r()*180,s=26+r()*90;
    if(kind===0)g+=`<circle cx="${x|0}" cy="${y|0}" r="${s|0}" fill="none" stroke="${c}" stroke-width="${(1+r()*2).toFixed(1)}" opacity="${(.25+r()*.5).toFixed(2)}"/>`;
    else if(kind===1)g+=`<rect x="${x|0}" y="${y|0}" width="${s|0}" height="${s|0}" rx="${(r()*s/2)|0}" fill="${c}" opacity="${(.1+r()*.35).toFixed(2)}" transform="rotate(${(r()*90)|0} ${x|0} ${y|0})"/>`;
    else if(kind===2)g+=`<path d="M${(x-s)|0} ${y|0} A${s|0} ${s|0} 0 0 1 ${(x+s)|0} ${y|0}" fill="none" stroke="${c}" stroke-width="${(6+r()*14)|0}" stroke-linecap="round" opacity="${(.2+r()*.5).toFixed(2)}"/>`;
    else if(kind===3){for(let k=0;k<6;k++)g+=`<line x1="${(x+k*10)|0}" y1="${y|0}" x2="${(x+k*10)|0}" y2="${(y+s)|0}" stroke="${c}" stroke-width="2" opacity="${(.2+r()*.5).toFixed(2)}"/>`}
    else g+=`<polygon points="${x|0},${y|0} ${(x+s)|0},${(y+r()*s)|0} ${(x+r()*s)|0},${(y+s)|0}" fill="${c}" opacity="${(.12+r()*.4).toFixed(2)}"/>`;
  }
  let dots='';for(let i=0;i<5;i++)for(let j=0;j<4;j++)dots+=`<circle cx="${300+i*14}" cy="${176+j*14}" r="1.6" fill="${c}" opacity=".5"/>`;
  return `<svg class="art" viewBox="0 0 400 240" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">${g}${dots}</svg>`;
}

/* ---------- visual figures ---------- */
function fig(v){
  const T=esc;let b='';
  switch(v.type){
  case 'flow':case 'cycle':
    b=`<ol class="flow ${v.type}">${(v.steps||[]).map((s,i)=>`<li><span class="no">${i+1}</span><b>${T(s.t)}</b>${s.d?`<span>${T(s.d)}</span>`:''}</li>`).join('')}</ol>${v.type==='cycle'?'<div class="loopback">'+icon('repeat',16)+' then repeat and refine</div>':''}`;break;
  case 'compare':
    b=`<div class="cmp"><div class="a"><h4>${T(v.left.title)}</h4><ul>${(v.left.items||[]).map(i=>`<li>${T(i)}</li>`).join('')}</ul></div><div class="b"><h4>${T(v.right.title)}</h4><ul>${(v.right.items||[]).map(i=>`<li>${T(i)}</li>`).join('')}</ul></div></div>`;break;
  case 'matrix':{
    const c=v.cells||[];b=`<div class="mtx"><span class="ay">${T(v.y[1])} ↑</span><div class="cells">${c.map(x=>`<div><b>${T(x.t)}</b><span>${T(x.d||'')}</span></div>`).join('')}</div><span class="ax">${T(v.x[0])} ← → ${T(v.x[1])}</span><span class="ay2">↓ ${T(v.y[0])}</span></div>`;break}
  case 'layers':
    b=`<div class="lay">${(v.levels||[]).map((l,i,a)=>`<div style="--w:${52+i*(48/Math.max(a.length-1,1))}%"><b>${T(l.t)}</b><span>${T(l.d||'')}</span></div>`).join('')}</div>`;break;
  case 'spectrum':
    b=`<div class="spec"><div class="line"><span>${T(v.left)}</span><span>${T(v.right)}</span></div><div class="track">${(v.marks||[]).map((m,i)=>`<i style="left:${Math.max(4,Math.min(96,m.pos))}%" class="${i%2?'dn':'up'}"><em>${T(m.t)}</em></i>`).join('')}</div></div>`;break;
  case 'hub':
    b=`<div class="hub"><div class="core">${T(v.center)}</div><div class="spk">${(v.spokes||[]).map(s=>`<div><b>${T(s.t)}</b><span>${T(s.d||'')}</span></div>`).join('')}</div></div>`;break;
  case 'stats':
    b=`<div class="sts">${(v.items||[]).map(s=>`<div><b>${T(s.v)}</b><span>${T(s.l)}</span></div>`).join('')}</div>`;break;
  case 'ui':{
    const g={button:['<button class="m-btn p">Continue</button><button class="m-btn">Skip</button>','<button class="m-btn p">Continue</button><button class="m-btn p">Skip</button><button class="m-btn p">Back</button>'],
      form:['<label class="m-l">Email</label><div class="m-in">name@email.com</div><small>We will only use it for receipts.</small>','<div class="m-in ph">Email</div><small class="er">Invalid</small>'],
      card:['<div class="m-h">Quarterly report</div><div class="m-s">Updated today · 4 min read</div><button class="m-btn p">Open</button>','<div class="m-flat">Quarterly report Updated today 4 min read Open</div>'],
      nav:['<div class="m-nav"><i class="on">Home</i><i>Search</i><i>Saved</i><i>Profile</i></div>','<div class="m-nav dense"><i>Home</i><i>Srch</i><i>Sav</i><i>Prof</i><i>Set</i><i>Help</i><i>More</i><i>Misc</i></div>']}[v.variant]||['',''];
    b=`<div class="uim"><div class="good"><span class="tag">Clearer</span><div class="stage">${g[0]}</div><p>${T(v.good)}</p></div><div class="bad"><span class="tag">Harder</span><div class="stage">${g[1]}</div><p>${T(v.bad)}</p></div></div>`;break}
  case 'illus':b=`<div class="illus">${String(v.svg).replace(/<script[\s\S]*?<\/script>/gi,'').replace(/\son\w+=('[^']*'|"[^"]*")/gi,'')}</div>`;break;
  default:return '';
  }
  return `<figure class="fig ${v.type==='illus'?'pic':''}"><figcaption class="ft"><span class="figtag">${v.type==='illus'?'Illustration':'Figure'}</span>${T(v.title)}</figcaption>${b}<p class="fc">${T(v.caption)}</p></figure>`;
}

/* ---------- shell ---------- */
const NAV=[['','home','Today'],['path','path','Path'],['notes','notes','Notes'],['review','repeat','Review'],['compass','compass','Compass'],['glossary','book','Glossary'],['settings','sliders','Settings']];
const TABS=[['','home','Today'],['path','path','Path'],['notes','notes','Notes'],['review','repeat','Review'],['more','more','More']];
function renderNav(route){
  const r=route[0]||'';
  const act=k=>k===r||(k===''&&r==='week')||(k==='path'&&(r==='day'||r==='quiz'))||(k==='more'&&(r==='glossary'||r==='settings'||r==='compass'));
  const dn=doneCount();
  const sd=$('#side'),sk=dn+'|'+S.streak.count+'|'+S.missed.length;
  if(sd.dataset.k===sk&&sd.querySelector('.nav')){[...sd.querySelectorAll('.nav')].forEach((a,k)=>{if(act(NAV[k][0]))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
  else{sd.dataset.k=sk;
  sd.innerHTML=`<div class="brand"><i><svg viewBox="0 0 24 24" width="24" height="24"><path d="M6 19V12.5a6 6 0 0 1 12 0V19" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="12" cy="13.6" r="2.2" fill="#6b8cff"/></svg></i><span>Atelier<small>Design, daily</small></span></div>
   <nav class="menu">${NAV.map(n=>`<a class="nav" href="#/${n[0]}" title="${n[2]}" ${act(n[0])?'aria-current="page"':''}>${icon(n[1],19)}<span>${n[2]}</span>${n[0]==='review'&&S.missed.length?`<i class="nb" aria-label="${S.missed.length} to revisit">${S.missed.length}</i>`:''}</a>`).join('')}</nav>
   <div class="spacer"></div>
   <div class="mini"><div class="mrow"><span>Journey</span><b>${dn}<em>/${planTotal()}</em></b></div><div class="bar"><i style="width:${dn/planTotal()*100}%"></i></div><div class="mrow sm">${icon('flame',15)}<span>${S.streak.count} day streak</span></div></div><button type="button" class="railbtn" id="railbtn" aria-label="Collapse menu" title="Collapse menu"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>`;
  }
  const rb=$('#railbtn');if(rb)rb.onclick=()=>{const on=document.documentElement.classList.toggle('rail');try{localStorage.setItem('atelier.rail',on?'1':'')}catch(e){}rb.setAttribute('aria-label',on?'Expand menu':'Collapse menu')};
  {const tb=$('#tabbar'),ai=Math.max(0,TABS.findIndex(n=>act(n[0])));
   if(tb.children.length!==TABS.length)tb.innerHTML=TABS.map(n=>`<a href="#/${n[0]}" aria-label="${n[2]}">${icon(n[1],22)}<span>${n[2]}</span></a>`).join('');
   [...tb.children].forEach((a,k)=>{a.toggleAttribute('data-x',false);if(k===ai)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
     const rv=TABS[k][0]==='review',b=a.querySelector('.nb');if(rv&&S.missed.length){if(b)b.textContent=S.missed.length;else a.insertAdjacentHTML('beforeend',`<i class="nb" aria-hidden="true">${S.missed.length}</i>`)}else if(b)b.remove()});
   tb.style.setProperty('--i',ai);tb.style.setProperty('--cols',TABS.map((_,k)=>k===ai?'2.5fr':'1fr').join(' '))}
}

/* ---------- Home ---------- */
function spark(){
  const a=S.scores.slice(-12).map(x=>x.s);if(a.length<2)return '<svg class="spark" viewBox="0 0 100 28" preserveAspectRatio="none"><line x1="0" y1="20" x2="100" y2="20" stroke="currentColor" stroke-dasharray="2 4" opacity=".4" vector-effect="non-scaling-stroke"/></svg>';
  const p=a.map((v,i)=>`${(i/(a.length-1)*100).toFixed(1)},${(26-v*24).toFixed(1)}`).join(' ');
  return `<svg class="spark" viewBox="0 0 100 28" preserveAspectRatio="none"><polyline points="${p}" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}
function weekDots(ds,cd){return ds.map(c=>`<i class="${passed(c.day)?'d':c.day===cd?'c':unlocked(c.day)?'u':''}"></i>`).join('')}
function wScene(pw,wi,extra,title,fit){const WA=window.DW_WEEKART;if(!WA||!WA.art)return '';const aw=(pw.w-1)%13,pl=(title&&WA.lessonPal&&WA.lessonPal(title))||WA.pal[aw]||PAL0;return `<div class="wart hs${fit?' fit':''}" aria-hidden="true" style="${artVars(pl)}"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid ${fit?'meet':'slice'}">${(title&&WA.lesson&&WA.lesson(title,aw,wi+1))||WA.art(aw,wi+1)}</svg>${extra||''}</div>`}
/* Living illustrations: wrap the scene's shapes so they can drift, float and spin around each other (CSS does the motion). */
/* laptop: keep the lesson list on the picture's centre line by telling each card how tall its title block is */
const wFootRO=window.ResizeObserver?new ResizeObserver(es=>es.forEach(e=>{const c=e.target.closest('.wcard');if(c)c.style.setProperty('--wfoot',(e.target.offsetHeight+20)+'px')})):null;
function alignLists(root){if(wFootRO)(root||document).querySelectorAll('.wcard .wbot').forEach(b=>{if(!b.dataset.ro){b.dataset.ro='1';wFootRO.observe(b)}})}
function liveScenes(root){
  (root||document).querySelectorAll('.wart svg').forEach(svg=>{
    if(svg.dataset.live||!svg.getBoundingClientRect().width)return;svg.dataset.live='1';
    const NS=svg.namespaceURI,wrap=(el,cls)=>{const g=document.createElementNS(NS,'g');g.setAttribute('class',cls);el.replaceWith(g);g.appendChild(el);return g};
    const items=[],collect=n=>[...n.children].forEach(c=>{if(c.tagName==='defs')return;if(c.tagName==='g'&&c.hasAttribute('filter'))collect(c);else items.push(c)});
    collect(svg);
    const cl=e=>e.getAttribute('class')||'',bb=e=>{try{return e.getBBox()}catch(x){return null}};
    const papers=items.filter(e=>/\bfw\b/.test(cl(e))).map(bb).filter(Boolean);
    let dots=null,sat=0,bgn=0;
    items.forEach(e=>{
      const c=cl(e),t=e.tagName;
      if(t==='circle'&&e.getAttribute('r')==='2.2'){if(!dots)dots=wrap(e,'fl dots');else dots.appendChild(e);return}
      if(t==='path'&&/^M-?[\d.]+ -?[\d.]+v-?[\d.]+M-?[\d.]+ -?[\d.]+h/.test(e.getAttribute('d')||'')){wrap(e,'fl plus');return}
      const isF=/\bf[abc]\b/.test(c),hasO=/\bo[1-9]\b/.test(c);
      if(isF&&hasO&&t==='circle'&&/\bo1\b/.test(c)){wrap(e,'fl bgd bgd'+(bgn++%2));return}
      if(isF&&!hasO&&/^(circle|rect|path)$/.test(t)){
        const b=bb(e);
        if(b&&b.width>0&&!papers.some(p=>b.x>=p.x-1&&b.y>=p.y-1&&b.x+b.width<=p.x+p.width+1&&b.y+b.height<=p.y+p.height+1)){
          const k=sat++%3;const px=document.createElementNS(NS,'g');px.setAttribute('class','px px'+k);e.replaceWith(px);const g=document.createElementNS(NS,'g');g.setAttribute('class','fl sat sat'+k);px.appendChild(g);g.appendChild(e);return}
      }
      wrap(e,'fl main');
    });
  });
}
document.addEventListener('pointermove',e=>{const w=e.target.closest&&e.target.closest('.wart');if(!w)return;const r=w.getBoundingClientRect();w.style.setProperty('--px',((e.clientX-r.left)/r.width*2-1).toFixed(2));w.style.setProperty('--py',((e.clientY-r.top)/r.height*2-1).toFixed(2))},{passive:true});
document.addEventListener('pointerleave',()=>{},{passive:true});
function comingUp(cd){
  const list=PLN().map(meta),ix=list.findIndex(x=>x.day===cd),nx=cd?list.slice(ix+1,ix+4):[];
  if(!nx.length)return '';
  return `<section class="pa-up" aria-label="Coming up"><div class="pa-sh"><h3>Coming up</h3><a href="#/path">Full path ${icon('arrow',14)}</a></div><div class="pa-tiles">${nx.map(x=>`<a class="pa-tile${unlocked(x.day)?'':' lk'}" href="#/day/${x.day}"><span class="pa-tn">${pad(dayNo(x.day))}</span><b><span class="tfull">${esc(x.title)}</span><span class="tshort" aria-hidden="true">${esc((window.DW_SHORT||{})[x.day]||x.title)}</span></b><small>${esc(TRACKS[x.track].name)}</small>${unlocked(x.day)?'':`<i class="pa-lk">${icon('lock',14)}</i>`}</a>`).join('')}</div></section>`;
}
function vHome(){
  const done=doneCount(),cd=currentDay(),m=cd&&meta(cd),c=cd&&CONTENT[cd];
  const PW0=planWeeks(),cwi=Math.max(0,PW0.findIndex(pw=>pw.ds.some(x=>x.day===cd))),heroScene=cd?wScene(PW0[cwi],cwi,'',m.title,1):'';
  const avg=(()=>{const a=CUR.filter(x=>S.days[x.day]&&S.days[x.day].best>0).map(x=>S.days[x.day].best);return a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length*100):0})();
  const week7=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-(6-i));return `<i class="${S.activity[dstr(d)]?'on':''}" title="${dstr(d)}"></i>`}).join('');
  const hero=cd?`<section class="hero${heroScene?' hv':''}" ${tcs(m.track)}>${heroScene?'':art(cd,m.track)}<div class="hbody"><div class="eyebrow"><span class="pip"></span>${S.days[cd]&&S.days[cd].read?'Ready for the quiz':(done?'Up next':'Start here')} · Day ${dayNo(cd)} of ${planTotal()} · ${esc(TRACKS[m.track].name)}</div>
   <h2>${esc(m.title)}</h2><p>${esc(c?c.summary:'This lesson is being prepared.')}</p>
   <div class="row" style="margin-top:22px">${unlocked(cd)?`<a class="btn acc" href="#/day/${cd}">${S.days[cd]&&S.days[cd].read?'Take the quiz':'Open lesson'} ${icon('arrow',18)}</a><span class="chip dim">${icon('clock',14)} ${c?c.minutes:'–'} min</span>`:`<span class="chip dim">Unlocks tomorrow · pace lock on</span>`}</div></div>${heroScene}</section>`
   :`<section class="hero"><div class="hbody"><div class="eyebrow">Journey complete</div><h2>All ${planTotal()} days done.</h2><p>Open your Compass to see where your curiosity and strengths point.</p><div class="row" style="margin-top:22px"><a class="btn acc" href="#/compass">Open Compass ${icon('arrow',18)}</a></div></div></section>`;
  const cells=PLN().map(meta).map((x,xi)=>`<i class="${passed(x.day)?'d':x.day===cd?'c':''}" style="--tc:var(--h-${TC[x.track]})" title="Day ${xi+1}"></i>`).join('');
  const PW=PW0,wk=PW.map((pw,wi)=>{const w=pw.title,ds=pw.ds,d=ds.filter(x=>passed(x.day)).length,open=ds.some(x=>unlocked(x.day)),act=ds.some(x=>x.day===cd);
    const st=d===ds.length?'Done':act?'Now':open?'Open':'Locked';
    return `<a class="wk ${d===ds.length?'full':act?'act':open?'':'lk wlock'}" href="#/week/${wi+1}">${wScene(pw,wi,`<span class="cd-tag">${open||d?'':icon('lock',12)}Week ${wi+1} \u00b7 ${st}</span>`)}<div class="wkb"><h3>${esc(w)}</h3><div class="wdots">${weekDots(ds,cd)}</div><div class="wfoot"><span>${d} / ${ds.length}</span>${icon(open||d?'arrow':'lock',15)}</div></div></a>`}).join('');
  return `<div class="pghead"><div><div class="eyebrow">${new Date().toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'})}</div><h1>Good to see you.</h1></div></div>${hero}${comingUp(cd)}${saveNudge('home')}
  <section class="prog"><div class="pgrid"><div class="grid90">${cells}</div><div class="legend"><span><i class="d"></i> passed</span><span><i class="c"></i> today</span><span><i></i> ahead</span></div></div>
   <div class="metrics">
    <div class="met"><span class="ml">${icon('check',16)} Completed</span><b>${done}<em>/${planTotal()}</em></b><span class="ring" style="--p:${Math.round(done/planTotal()*100)}" aria-label="${Math.round(done/planTotal()*100)}% of your path"><i>${Math.round(done/planTotal()*100)}%</i></span></div>
    <div class="met"><span class="ml">${icon('flame',16)} Streak</span><b>${S.streak.count}<em> days</em></b><div class="wk7">${week7}</div></div>
    <div class="met"><span class="ml">${icon('target',16)} Quiz average</span><b>${avg}<em>%</em></b>${spark()}</div>
    <a class="met link" href="#/review"><span class="ml">${icon('repeat',16)} To revisit</span><b>${S.missed.length}<em> questions</em></b><span class="ms">Start a review ${icon('arrow',14)}</span></a>
   </div></section>
  ${cd?`<div class="sechead"><h2>This week</h2></div>${wCard(PW[cwi],cwi,cwi,cd,'today')}`:''}`;
}


/* ---------- Today: design news on top, the journey below. The stories live in data/news.js ---------- */
const NW={f:'All',at:0,play:null,io:null,touch:false,ro:null,raf:0,drag:null,moved:false};
const nwAge=d=>Math.round((new Date(today()+'T12:00')-new Date(d+'T12:00'))/864e5);
const nwWhen=s=>{if(!s.date)return s.label||'';const a=nwAge(s.date);return a<=0?'Today':a===1?'Yesterday':new Date(s.date+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'short'})};
function nwSets(){
  const all=(window.DW_NEWS||[]).filter(s=>/^https:\/\//.test(s.url)&&(!s.until||s.until>=today())),by=k=>all.filter(s=>s[k]).sort((a,b)=>a[k]-b[k]),
    age=(lo,hi)=>all.filter(s=>s.date&&nwAge(s.date)>=lo&&nwAge(s.date)<=hi).sort((a,b)=>b.date.localeCompare(a.date));
  const o={All:by('top'),'This week':age(-1,7),'This month':age(8,31),Trends:by('trend')};
  Object.keys(o).forEach(k=>{o[k]=o[k].slice(0,6);if(k!=='All'&&o[k].length<2)delete o[k]});return o;
}
const nwArt=id=>{const A=(window.DW_NEWSART||{})[id];return A?`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${A()}</svg>`:''};
const nwSlide=s=>`<a class="nw-s" draggable="false" href="${esc(s.url)}" target="_blank" rel="noopener" style="${nwVars(s)}">${s.photo
  ?`<div class="nw-art nw-ph"><img draggable="false" data-id="${esc(s.id)}" src="img/news/${esc(s.photo.src)}" alt="${esc(s.photo.alt)}" style="object-position:${esc(s.photo.pos||'50% 50%')}"><small>Photo: ${esc(s.photo.by)}${s.photo.year?', '+esc(s.photo.year):''}</small></div>`
  :`<div class="nw-art">${nwArt(s.id)}</div>`}<div class="nw-t"><span class="nw-k">${esc(s.topic)}</span><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p><span class="nw-src"><b class="nw-read">Read story ${icon('ext',16)}</b>${esc(s.source)} · ${esc(nwWhen(s))}</span></div></a>`;
function vToday(){
  const done=doneCount(),cd=currentDay(),total=planTotal(),PW=planWeeks(),wi=Math.max(0,PW.findIndex(w=>w.ds.some(x=>x.day===cd)));
  const sets=nwSets(),dates=(window.DW_NEWS||[]).filter(s=>s.date).map(s=>nwAge(s.date)),fresh=dates.length&&Math.min(...dates)<=3;
  if(!sets[NW.f]){NW.f='All';NW.at=0}
  const list=sets[NW.f],date=new Date().toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'});
  const news=list.length?`<section class="nw" aria-label="Design news">
   <svg class="nw-defs" width="0" height="0" aria-hidden="true"><clipPath id="nwPool"><circle cx="200" cy="150" r="132"/></clipPath><filter id="nwSh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="7" stdDeviation="7" flood-color="#000" flood-opacity=".22"/></filter></svg>
   <div class="nt" id="nt" role="group" aria-label="Stories">${sets.All.map(ntTile).join('')}</div>
   <div class="nw-track" id="nwTrack">${list.map(nwSlide).join('')}</div>
   <div class="nw-ctl" id="nwCtl"><div class="nw-dots" id="nwDots" role="group" aria-label="Stories">${nwDots(list)}</div><button type="button" class="nw-play" id="nwPlay"></button><span class="nw-pos" id="nwPos"></span></div></section>`:'';
  const seg=list.length&&Object.keys(sets).length>1?`<div class="nw-seg" id="nwSeg" role="group" aria-label="Choose stories">${Object.keys(sets).map(k=>`<button type="button" aria-pressed="${k===NW.f}">${k}</button>`).join('')}</div>`:'';
  const q=CUR.filter(x=>S.days[x.day]&&S.days[x.day].best>0).map(x=>S.days[x.day].best),avg=q.length?Math.round(q.reduce((x,y)=>x+y,0)/q.length*100)+'<em>%</em>':'–';
  const days=PLN().map(meta),cells=days.map(x=>`<button type="button" class="${passed(x.day)?'d':x.day===cd?'c':''}" data-d="${x.day}" tabindex="${x.day===(cd||days[0].day)?0:-1}" aria-label="Day ${dayNo(x.day)}: ${esc(x.title)}${passed(x.day)?', done':x.day===cd?', now':''}"></button>`).join('');
  let now;
  if(cd){const m=meta(cd),c=CONTENT[cd],read=S.days[cd]&&S.days[cd].read,open=unlocked(cd);
    now=`${wScene(PW[wi],wi,'',m.title,1)}<div class="jr-t"><small>${read?'Ready for the quiz':done?'You are here':'Start here'} · Day ${dayNo(cd)}</small><h3>${esc(m.title)}</h3>${open?`<a class="btn acc" href="#/day/${cd}">${read?'Take the quiz':'Open lesson'} ${icon('arrow',18)}</a>`:''}<small>${open?`${c?c.minutes:8} min, whenever you like`:'Unlocks tomorrow. Pace lock is on.'}</small></div>`;
  }else now=`${wScene(PW[PW.length-1],PW.length-1,'',meta(days[days.length-1].day).title,1)}<div class="jr-t"><small>Journey complete</small><h3>All ${total} lessons done</h3><a class="btn acc" href="#/compass">Open Compass ${icon('arrow',18)}</a><small>See where your strengths point</small></div>`;
  const ph=(window.DW_NEWS||[]).filter(s=>s.photo&&Object.values(sets).some(l=>l.includes(s)));
  const credits=ph.length?`<details class="nw-credits"><summary>Photo credits</summary><p>Photos are cropped and show the place or an earlier edition, not this year’s news.</p><ul>${ph.map(({photo:p})=>`<li><a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.name)}</a> by ${esc(p.by)}${p.year?', '+esc(p.year):''}, <a href="${esc(p.licUrl)}" target="_blank" rel="noopener">${esc(p.lic)}</a></li>`).join('')}</ul></details>`:'';
  return `<div class="td"><header class="td-head"><div><p>${date}</p><h1>${fresh?'Today in design':list.length?'Latest in design':'Good to see you'}</h1></div>${seg}</header>${news}
  <section class="jr" aria-labelledby="jrT"><div class="jr-h"><div><h2 id="jrT">${done?'Your journey so far':'Your journey starts here'}</h2><p>${done} of ${total}<span> lessons</span> done${cd?`. Week ${wi+1} of ${PW.length}.`:'.'}</p></div><a class="jr-l" href="#/path">Full path ${icon('arrow',16)}</a></div>
   <div class="jr-g"><div class="jr-d"><div class="jr-map" id="jrMap" role="group" aria-label="All ${total} lessons">${cells}<i title="Finish">${icon('target')}</i></div><div class="jr-say" id="jrSay" aria-live="polite"></div>
    <div class="jr-f"><div><b>${S.streak.count}<em>${S.streak.count===1?'day':'days'}</em></b><span>Streak</span></div><div><b>${avg}</b><span>Quiz average</span></div>${S.missed.length?`<a href="#/review"><b>${S.missed.length}</b><span>To revisit ${icon('arrow',14)}</span></a>`:'<div><b>0</b><span>To revisit</span></div>'}</div></div>
   <div class="jr-now">${now}</div></div></section>${saveNudge('home')}${credits}</div>`;
}
const nwDots=l=>l.map((s,i)=>`<button type="button" aria-label="Story ${i+1}: ${esc(s.title)}"><i><b></b></i></button>`).join('');
const nwCalm=()=>document.documentElement.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches;
const nwStep=t=>t.children.length>1?t.children[1].offsetLeft-t.children[0].offsetLeft:t.clientWidth||1;
/* play control: the current dot fills in CSS (nwFill); when it is full the next story slides in. After the last one it fades back to the first and carries on.
   Waits on keyboard focus, a finger on it, off screen or in a hidden tab; stops for good once someone moves the stories themselves */
const NWI={pause:'<path d="M5.3 3.5h3.4a1.3 1.3 0 0 1 1.3 1.3v14.4a1.3 1.3 0 0 1-1.3 1.3H5.3A1.3 1.3 0 0 1 4 19.2V4.8a1.3 1.3 0 0 1 1.3-1.3zM15.3 3.5h3.4A1.3 1.3 0 0 1 20 4.8v14.4a1.3 1.3 0 0 1-1.3 1.3h-3.4a1.3 1.3 0 0 1-1.3-1.3V4.8a1.3 1.3 0 0 1 1.3-1.3z" fill="currentColor"/>',play:'<path d="M8 5.6v12.8c0 .9 1 1.4 1.7.9l9-6.4c.6-.4.6-1.4 0-1.8l-9-6.4C9 4.2 8 4.7 8 5.6z" fill="currentColor"/>'};
function nwMode(m){NW.play=m;const c=$('#nwCtl'),b=$('#nwPlay');if(!c)return;c.classList.toggle('play',m==='play');
  b.innerHTML=`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${NWI[m==='play'?'pause':'play']}</svg>`;b.setAttribute('aria-label',m==='play'?'Pause stories':'Play stories');
  $('#nwPos').setAttribute('aria-live',m==='play'?'off':'polite')}
const nwHold=(k,on)=>{const c=$('#nwCtl');if(c)c.classList.toggle('hold-'+k,on)};
/* slide on; if something interrupted the glide, finish the move so a full bar never sits still */
const nwNext=(t,from)=>{nwGo(from+1);const check=()=>{if(!t.isConnected||NW.play!=='play'||NW.at!==from)return;if(!NW.touch&&!NW.drag){t.scrollLeft=(from+1)*nwStep(t);nwPaint()}if(NW.at===from)setTimeout(check,900)};setTimeout(check,900)};
/* last story: fade out, jump to the first, fade in */
const nwLoop=t=>{t.classList.add('fade');setTimeout(()=>{t.classList.remove('fade');if(!t.isConnected||NW.play!=='play')return;t.scrollLeft=0;nwPaint()},280)};
const nwStop=()=>{if(NW.play!=='stop')nwMode('stop')};
document.addEventListener('visibilitychange',()=>nwHold('tab',document.hidden));
/* the browser does the scrolling; this only fades the text, slows the picture a little and keeps the dots in step */
/* a leaving card: the text holds its place (sticky, in the CSS) and fades fast, so it never runs into the edge */
function nwPaint(force){
  NW.raf=0;const t=$('#nwTrack');if(!t||!t.clientWidth)return;const n=t.children.length,p=t.scrollLeft/nwStep(t),end=n>1&&t.scrollLeft>2&&t.scrollLeft>=t.scrollWidth-t.clientWidth-2,i=end?n-1:Math.max(0,Math.min(n-1,Math.round(p)));
  if(!nwCalm())[...t.children].forEach((e,k)=>{const o=end&&k===n-1?0:Math.max(-1,Math.min(1,k-p));e.style.setProperty('--o',Math.max(0,1-Math.abs(o)*(o<0?3.5:1.5)).toFixed(3));e.style.setProperty('--tx',Math.max(0,o*70).toFixed(1)+'px');e.style.setProperty('--ax',(o*-110).toFixed(1)+'px')});
  if(i===NW.at&&force!==true)return;if(NW.touch&&i!==NW.at)nwStop();NW.at=i;
  [...$('#nwDots').children].forEach((b,k)=>k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
  $('#nwPos').textContent=`Story ${i+1} of ${n}`;
}
const nwGo=i=>{const t=$('#nwTrack');if(t)t.scrollTo({left:Math.max(0,Math.min(t.children.length-1,i))*nwStep(t),behavior:nwCalm()?'auto':'smooth'})};
function nwBindPhotos(t){t.querySelectorAll('.nw-ph img,.nw-pic img').forEach(g=>{const f=()=>{const p=g.parentNode;if(p){p.className='nw-art';p.innerHTML=nwArt(g.dataset.id)}};g.onerror=f;if(g.complete&&!g.naturalWidth)f()})}
/* phones: the stories are a row of small tiles, and a tap opens them full screen (nvOpen). Which one shows, tiles or carousel, is decided by width in the CSS */
const NSEEN='atelier.news.seen';
const nwSeen=()=>{try{return JSON.parse(localStorage.getItem(NSEEN))||[]}catch(e){return []}};
const nwMark=id=>{const s=nwSeen(),now=(window.DW_NEWS||[]).map(x=>x.id);if(!s.includes(id))try{localStorage.setItem(NSEEN,JSON.stringify([...s.filter(x=>now.includes(x)),id]))}catch(e){}};
const nwVars=s=>artVars({a:s.hues[0],b:s.hues[1],c:s.hues[2],p:s.panel});
const nwPic=(s,big)=>`<span class="nw-pic${s.photo?'':' draw'}"><span class="nw-art">${s.photo?`<img draggable="false" data-id="${esc(s.id)}" src="img/news/${esc(s.photo.src)}" alt="${big?esc(s.photo.alt):''}" style="object-position:${esc(s.photo.pos||'50% 50%')}">`:big?nwArt(s.id):nwArt(s.id).replace('xMidYMid meet','xMidYMid slice')}</span></span>`;
const ntTile=s=>`<button type="button" class="${nwSeen().includes(s.id)?'seen':''}" style="${nwVars(s)}" aria-label="${esc(s.title)}"><span class="rim">${nwPic(s)}</span><span class="nm">${esc(s.short||s.topic)}</span></button>`;
/* full-screen stories: each bar fills in CSS (nvBar), then the next story shows; after the last one it closes. Tap right or left, swipe, arrow keys; swipe down, Escape, the close button or Back to leave */
function nvOpen(L,i,row){
  const v=document.createElement('div'),holds=new Set(),rest=[...document.body.children].filter(e=>!e.inert);let press=0,x=0,y=0,down=false,swiped=false;
  v.className='nv'+(nwCalm()?' calm':'');v.setAttribute('role','dialog');v.setAttribute('aria-modal','true');v.setAttribute('aria-label','Design news');
  const hold=(k,on)=>{on?holds.add(k):holds.delete(k);v.classList.toggle('hold',holds.size>0)};
  const vis=()=>hold('tab',document.hidden),fit=()=>{if(!row.offsetParent)close()};
  const shut=()=>{document.removeEventListener('keydown',key,true);document.removeEventListener('visibilitychange',vis);removeEventListener('popstate',shut);removeEventListener('resize',fit);rest.forEach(e=>{e.inert=false});v.remove();const b=row.children[i];if(b&&b.isConnected){b.scrollIntoView({block:'nearest',inline:'nearest'});b.focus({preventScroll:true})}};
  const close=()=>{if(!v.isConnected)return;shut();if(history.state&&history.state.nv)history.back()};
  const go=n=>{if(n>=L.length)return close();i=Math.max(0,n);draw()};
  const key=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(e.key==='Escape')close();else if(d)go(i+d);else return;e.preventDefault();e.stopPropagation()};
  const pp=()=>{const b=v.querySelector('.nv-pp'),p=holds.has('user');b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${NWI[p?'play':'pause']}</svg>`;b.setAttribute('aria-label',p?'Play stories':'Pause stories')};
  function draw(){
    const s=L[i],f=document.activeElement,keep=v.contains(f)&&f.classList[0];nwMark(s.id);row.children[i].classList.add('seen');v.style.cssText=nwVars(s);
    v.innerHTML=`${nwPic(s,1)}<div class="nv-top"><div class="nv-bars" aria-hidden="true">${L.map((_,k)=>`<i class="${k<i?'was':k===i?'now':''}"><b></b></i>`).join('')}</div><div class="nv-row"><span>${esc(s.topic)}</span><button type="button" class="nv-pp"></button><button type="button" class="nv-x" aria-label="Close stories">${icon('close',20)}</button></div></div>
      <div class="nv-z"><button type="button" class="nv-b" tabindex="-1" aria-label="Previous story"></button><button type="button" class="nv-n" tabindex="-1" aria-label="Next story"></button></div>
      <div class="nv-t"><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p><a class="nv-a" href="${esc(s.url)}" target="_blank" rel="noopener">Read story ${icon('ext',18)}</a><small><span>${esc(s.source)} · ${esc(nwWhen(s))}</span>${s.photo?`<span>Photo: ${esc(s.photo.by)}${s.photo.year?', '+esc(s.photo.year):''}</span>`:''}</small></div>`;
    nwBindPhotos(v);pp();v.querySelector('.nv-x').onclick=close;v.querySelector('.nv-pp').onclick=()=>{hold('user',!holds.has('user'));pp()};v.querySelector('.nv-a').onclick=()=>{hold('user',true);pp()};
    const tap=d=>()=>{if(Date.now()-press<350)go(i+d)};v.querySelector('.nv-b').onclick=tap(-1);v.querySelector('.nv-n').onclick=tap(1);
    v.querySelector('.now b').addEventListener('animationend',()=>go(i+1));
    (keep&&v.querySelector('.'+keep)||v.querySelector('.nv-x')).focus({preventScroll:true});
  }
  v.addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY;down=true;press=Date.now();hold('press',true);});
  const up=e=>{if(!down)return;down=false;hold('press',false);if(e.type!=='pointerup')return;const dx=e.clientX-x,dy=e.clientY-y,side=Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy);if(!side&&dy<=80)return;swiped=true;setTimeout(()=>{swiped=false},60);side?go(i+(dx<0?1:-1)):close()};
  v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up);v.addEventListener('pointerleave',up);
  v.addEventListener('click',e=>{if(swiped){e.preventDefault();e.stopPropagation()}},true);
  document.body.appendChild(v);rest.forEach(e=>{e.inert=true});draw();
  history.pushState({nv:1},'');addEventListener('popstate',shut);addEventListener('resize',fit);document.addEventListener('keydown',key,true);document.addEventListener('visibilitychange',vis);
}
function afterToday(){
  const nt=$('#nt');if(nt){nwBindPhotos(nt);nt.onclick=e=>{const b=e.target.closest('button');if(b)nvOpen(nwSets().All,[...nt.children].indexOf(b),nt)}}
  const t=$('#nwTrack');if(NW.ro){NW.ro.disconnect();NW.ro=null}
  if(t){
    nwBindPhotos(t);
    t.addEventListener('scroll',()=>{if(!NW.raf)NW.raf=requestAnimationFrame(nwPaint)},{passive:true});
    nwMode(NW.play||(nwCalm()?'stop':'play'));
    $('#nwPlay').onclick=()=>{nwMode(NW.play==='play'?'stop':'play')};
    $('#nwDots').addEventListener('animationend',()=>{if(NW.play!=='play')return;if(NW.at<t.children.length-1)nwNext(t,NW.at);else nwLoop(t)});
    t.addEventListener('focusin',e=>nwHold('focus',e.target.matches(':focus-visible')));t.addEventListener('focusout',()=>nwHold('focus',false));
    t.addEventListener('touchstart',()=>{NW.touch=true;nwHold('touch',true)},{passive:true});['touchend','touchcancel'].forEach(k=>t.addEventListener(k,()=>{nwHold('touch',false);setTimeout(()=>{NW.touch=false},700)},{passive:true}));
    t.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))nwStop()},{passive:true});
    if(NW.io)NW.io.disconnect();if(window.IntersectionObserver){NW.io=new IntersectionObserver(x=>nwHold('off',!x[x.length-1].isIntersecting),{threshold:.5});NW.io.observe(t)}
    $('#nwDots').onclick=e=>{const b=e.target.closest('button');if(b)nwStop(),nwGo([...$('#nwDots').children].indexOf(b))};
    t.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();nwStop();const k=t.children[NW.at+d];nwGo(NW.at+d);if(k)k.focus({preventScroll:true})};
    t.onpointerdown=e=>{NW.moved=false;if(e.pointerType==='mouse'&&e.button===0)NW.drag={x:e.clientX,l:t.scrollLeft,i:NW.at,t}};
    t.addEventListener('click',e=>{const a=e.target.closest('.nw-s');if(!a)return;const i=[...t.children].indexOf(a);if(NW.moved){e.preventDefault();NW.moved=false}else if(i!==NW.at&&e.detail){e.preventDefault();nwStop();nwGo(i)}});
    const place=()=>{if(!t.clientWidth)return;const i=NW.at;t.scrollLeft=i*nwStep(t);NW.at=i;nwPaint(true)};place();
    /* place again when the width changes, and when the stylesheet arrives after the first paint */
    if(window.ResizeObserver){const size=()=>t.clientWidth+':'+nwStep(t);let was=size();NW.ro=new ResizeObserver(()=>{if(size()!==was){was=size();place()}});NW.ro.observe(t);NW.ro.observe(t.children[0])}
    const seg=$('#nwSeg');if(seg)seg.onclick=e=>{const b=e.target.closest('button');if(!b||b.textContent===NW.f)return;NW.f=b.textContent;NW.at=0;[...seg.children].forEach(x=>x.setAttribute('aria-pressed',x===b));const l=nwSets()[NW.f];t.innerHTML=l.map(nwSlide).join('');$('#nwDots').innerHTML=nwDots(l);nwBindPhotos(t);t.scrollLeft=0;nwPaint(true)};
  }
  const map=$('#jrMap'),out=$('#jrSay');if(!map)return;let pick=0;
  const say=n=>{out.innerHTML=!n?'<span>Pick a day to see its lesson</span>':`<span>Day ${dayNo(n)}</span>${unlocked(n)||passed(n)?`<a href="#/day/${n}">${esc(meta(n).title)}</a>`:`<b>${esc(meta(n).title)}</b>${icon('lock',14)}`}`};say(0);
  const choose=b=>{pick=+b.dataset.d;map.querySelectorAll('button').forEach(x=>{x.tabIndex=x===b?0:-1;x.classList.toggle('on',x===b)});say(pick)};
  map.onclick=e=>{const b=e.target.closest('button');if(b)choose(b)};
  map.onkeydown=e=>{const l=[...map.querySelectorAll('button')],i=l.indexOf(document.activeElement),d={ArrowRight:1,ArrowLeft:-1,ArrowDown:13,ArrowUp:-13}[e.key];if(i<0||!d||!l[i+d])return;e.preventDefault();l[i+d].focus();choose(l[i+d])};
  if(matchMedia('(hover:hover)').matches)map.onmouseover=e=>{const b=e.target.closest('button');if(b&&!pick)say(+b.dataset.d)};
}
addEventListener('pointermove',e=>{const g=NW.drag;if(!g)return;const dx=e.clientX-g.x;if(Math.abs(dx)>6&&!NW.moved){NW.moved=true;nwStop();g.t.classList.add('drag')}if(NW.moved)g.t.scrollLeft=g.l-dx});
const nwDrop=e=>{const g=NW.drag;if(!g)return;NW.drag=null;if(!NW.moved)return;const dx=e.clientX-g.x;nwGo(Math.abs(dx)>60?g.i-Math.sign(dx):g.i);setTimeout(()=>g.t.classList.remove('drag'),600)};
addEventListener('pointerup',nwDrop);addEventListener('pointercancel',nwDrop);


/* ---------- Today, prototype A: path first (?proto=a) ---------- */
function vHomeA(){
  const done=doneCount(),cd=currentDay(),total=planTotal();
  const dt=new Date().toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'});
  const avg=(()=>{const a=CUR.filter(x=>S.days[x.day]&&S.days[x.day].best>0).map(x=>S.days[x.day].best);return a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length*100):0})();
  const head=`<header class="pa-head"><div><div class="eyebrow">${dt}</div><h1>Good to see you.</h1></div><span class="pa-streak" title="Day streak">${icon('flame',18)}<b>${S.streak.count}</b></span></header>`;
  if(!cd)return `<div class="pa">${head}<section class="pa-hero pa-done"><div class="pa-hb"><h2>All ${total} days done.</h2><a class="btn acc pa-go" href="#/compass">Open Compass ${icon('arrow',18)}</a></div></section></div>`;
  const m=meta(cd),c=CONTENT[cd],cr=CARDS[cd],PW=planWeeks(),cwi=Math.max(0,PW.findIndex(w=>w.ds.some(x=>x.day===cd))),pw=PW[cwi];
  const hook=cr&&cr.cards&&cr.cards[0]&&cr.cards[0].h||(c?c.summary:'');
  const mins=(cr&&cr.mins)||(c?c.minutes:8);
  const started=S.days[cd]&&S.days[cd].read;
  const art=wScene(pw,cwi);
  const hero=`<section class="pa-hero" ${tcs(m.track)}><div class="pa-art">${art}</div><div class="pa-hb"><div class="pa-meta"><span class="pa-day">Day ${dayNo(cd)}</span><span>${esc(TRACKS[m.track].name)}</span><span>${icon('clock',14)} ${mins} min</span></div><h2>${esc(m.title)}</h2>${hook?`<p class="pa-hook">${esc(hook)}</p>`:''}<a class="btn acc pa-go" href="#/day/${cd}">${started?'Take the quiz':'Start lesson'} ${icon('arrow',18)}</a></div></section>`;
  const ci=pw.ds.findIndex(x=>x.day===cd),pp=pw.ds.length>1?Math.max(0,ci)/(pw.ds.length-1)*100:0;
  const nodes=pw.ds.map(x=>{const p=passed(x.day),u=unlocked(x.day),cls=p?'done':x.day===cd?'now':u?'open':'lock';const inner=p?icon('check',18):x.day===cd?icon('play',20):u?pad(dayNo(x.day)):icon('lock',15);return `<a class="nd ${cls}" href="#/day/${x.day}" ${u||p?'':'aria-disabled="true" tabindex="-1"'} aria-label="Day ${dayNo(x.day)}: ${esc(x.title)}${p?' (done)':x.day===cd?' (today)':!u?' (locked)':''}">${inner}</a>`}).join('');
  const wd=pw.ds.filter(x=>passed(x.day)).length;
  const path=`<section class="pa-path" aria-label="This week"><div class="pa-ph"><h3>This week</h3><span>${esc(pw.title)} · ${wd} of ${pw.ds.length}</span></div><div class="pa-nodes" style="--pp:${pp}%">${nodes}</div></section>`;
  const stats=`<section class="pa-stats" aria-label="Your progress"><div><b>${done}<em>/${total}</em></b><span>days done</span></div><div><b>${avg}<em>%</em></b><span>quiz average</span></div>${S.missed.length?`<a href="#/review"><b>${S.missed.length}</b><span>to revisit</span></a>`:''}<div class="pa-jbar" role="img" aria-label="${Math.round(done/total*100)}% of your path"><i style="width:${Math.max(2,Math.round(done/total*100))}%"></i></div></section>`;
  const list=PLN().map(meta),ix=list.findIndex(x=>x.day===cd),nx=list.slice(ix+1,ix+4);
  const tiles=nx.length?`<section aria-label="Coming up"><div class="pa-sh"><h3>Coming up</h3><a href="#/path">Full path ${icon('arrow',14)}</a></div><div class="pa-tiles">${nx.map(x=>`<a class="pa-tile${unlocked(x.day)?'':' lk'}" href="#/day/${x.day}" ${tcs(x.track)}><span class="pa-tn">${pad(dayNo(x.day))}</span><b><span class="tfull">${esc(x.title)}</span><span class="tshort" aria-hidden="true">${esc((window.DW_SHORT||{})[x.day]||x.title)}</span></b><small>${esc(TRACKS[x.track].name)}</small>${unlocked(x.day)?'':`<i class="pa-lk">${icon('lock',14)}</i>`}</a>`).join('')}</div></section>`:'';
  const cells=list.map(x=>`<i class="${passed(x.day)?'d':x.day===cd?'c':''}" style="--tc:var(--h-${TC[x.track]})" title="Day ${dayNo(x.day)}"></i>`).join('');
  const all=`<details class="pa-all"><summary>All ${total} days</summary><div class="grid90">${cells}</div></details>`;
  return `<div class="pa">${head}${hero}${path}${stats}${tiles}${all}${saveNudge('home')}</div>`;
}

/* ---------- Path ---------- */
function wCur(tr){const cs=[...tr.querySelectorAll('.wcard')];let bi=0,bd=1e9;cs.forEach((c,i)=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-tr.scrollLeft-tr.clientWidth/2);if(d<bd){bd=d;bi=i}});return bi}
function wFit(){const tr=document.querySelector('.wtrack');if(!tr)return;const tb=document.querySelector('.tabbar'),cs=tr.querySelectorAll('.wcard');if(!tb||getComputedStyle(tb).display==='none'){cs.forEach(c=>{c.style.minHeight='';c.style.removeProperty('--ch')});return}const top=tr.getBoundingClientRect().top+scrollY+(parseFloat(getComputedStyle(tr).paddingTop)||0),nv=document.querySelector('.wnav'),nh=nv?nv.offsetHeight+(parseFloat(getComputedStyle(nv).marginTop)||0)+(parseFloat(getComputedStyle(nv).marginBottom)||0):0,h=Math.floor(tb.getBoundingClientRect().top-12-top-nh-(parseFloat(getComputedStyle(tr).paddingBottom)||0));if(h>200){const set=v=>cs.forEach(c=>{c.style.minHeight=v+'px';c.style.setProperty('--ch',v+'px')});set(h);
 if(nv){const gap=Math.round(tb.getBoundingClientRect().top-12-nv.getBoundingClientRect().bottom);if(Math.abs(gap)>2&&h+gap>200)set(h+gap)}}}
window.addEventListener('resize',wFit);window.addEventListener('load',()=>setTimeout(wFit,60));if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>setTimeout(wFit,30));if(window.visualViewport)visualViewport.addEventListener('resize',wFit);
function wSync(tr){const i=wCur(tr),n=tr.querySelectorAll('.wcard').length;document.querySelectorAll('.wdot').forEach((d,k)=>{d.classList.toggle('on',k===i);d.setAttribute('aria-selected',k===i)});tr.querySelectorAll('.wcard').forEach((c,k)=>c.classList.toggle('on',k===i));const c=document.querySelector('.wcount');if(c)c.textContent='Week '+(i+1)+' of '+n;const pv=document.querySelector('[data-wgo="-1"]'),nx=document.querySelector('[data-wgo="1"]');if(pv)pv.disabled=i===0;if(nx)nx.disabled=i===n-1}
document.addEventListener('click',e=>{const f=e.target.closest&&(e.target.closest('[data-wflip]')||(matchMedia('(max-width:759px)').matches&&e.target.closest('.wart')));if(!f)return;const c=f.closest('.wcard');if(!c)return;const sw=()=>{c.classList.toggle('back');const k=c.querySelector('.wflip');if(k)k.setAttribute('aria-expanded',c.classList.contains('back'))};
 if(!c.animate||matchMedia('(prefers-reduced-motion:reduce)').matches){sw();return}
 const P='perspective(900px) rotateY(',a=c.animate([{transform:P+'0deg)'},{transform:P+'90deg)'}],{duration:170,easing:'ease-in'});a.onfinish=()=>{sw();c.animate([{transform:P+'-90deg)'},{transform:P+'0deg)'}],{duration:210,easing:'ease-out'})}});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-wgo]');if(!b)return;const tr=document.querySelector('.wtrack');if(!tr)return;const cs=tr.querySelectorAll('.wcard'),v=+b.dataset.wgo,i=b.dataset.abs?v:Math.max(0,Math.min(cs.length-1,wCur(tr)+v)),c=cs[i];if(c)tr.scrollTo({left:c.offsetLeft-(tr.clientWidth-c.offsetWidth)/2,behavior:'smooth'})});
function wCard(pw,wi,cw,cd,page){const ds=pw.ds,dn=ds.filter(c=>passed(c.day)).length,cnt={};ds.forEach(c=>cnt[c.track]=(cnt[c.track]||0)+1);const KEYS=['ai','cognition','research','interaction','systems','access','visual','service','product','theory'],tk=KEYS[wi%KEYS.length],open=ds.some(c=>unlocked(c.day)),full=dn===ds.length,st=full?'Done':wi===cw?'You are here':open?'Open':'Locked';
    const WA=window.DW_WEEKART||{pal:[]},pl=WA.pal[(pw.w-1)%13]||PAL0,aw=(pw.w-1)%13;
    return `<section class="wcard wp${aw%5}${open?'':' wlock'}${page?' wdetail on'+(page==='today'?' wtoday':''):wi===cw?' on':''}" style="--tc:var(--h-${pl.a});${artVars(pl)}" id="wk${wi+1}" aria-label="Week ${wi+1}: ${esc(pw.title)}"><div class="wart" aria-hidden="true"><svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">${WA.art?WA.art(aw,wi+1):''}</svg>${open?'':`<span class="wlockb">${icon('lock',20)}</span>`}<span class="cd-tag">${open?'':icon('lock',12)}Week ${wi+1}<span class="wlong"> \u00b7 ${st}</span></span></div><button type="button" class="wflip" data-wflip aria-label="Show the ${ds.length} lessons of week ${wi+1}"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/></svg>${ds.length}</button><div class="wbot"><h2>${esc(pw.title)}</h2><p class="wsub">${open?`${dn} of ${ds.length}<span class="wlong"> lessons</span> done`:`${icon('lock',14)}Opens after week ${wi}`}</p><div class="wseg" aria-hidden="true">${ds.map(c=>`<i class="${passed(c.day)?'d':''}"></i>`).join('')}</div>${page==='today'?`<a class="wall" href="#/path">All weeks ${icon('arrow',15)}</a>`:''}</div><div class="whead"><button type="button" class="wflipb" data-wflip aria-label="Back to week ${wi+1}"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><b>${esc(pw.title)}</b><span>${dn}/${ds.length}</span></div><ol class="wlist">`+
    ds.map(c=>{const p=passed(c.day),u=unlocked(c.day),cl=p?'done':c.day===cd?'current':!u?'locked':'';
     const mn=(CONTENT[c.day]&&CONTENT[c.day].minutes)||11,tn=(TRACKS[c.track]||{}).name||'';
     return `<li><a class="wrow ${cl}" href="#/day/${c.day}" ${!u?'aria-disabled="true" tabindex="-1"':''}><span class="n">${p?icon('check',16):u?pad(dayNo(c.day)):icon('lock',14)}</span><span class="wtx"><b><span class="wfull">${esc(c.title)}</span><span class="wshort" aria-hidden="true">${esc((window.DW_SHORT||{})[c.day]||c.title)}</span></b><small class="wmeta">${esc(tn)} \u00b7 ${mn}\u00a0min</small></span><span class="wst2">${p?'<em>Done</em>':c.day===cd?'<i class="go">'+icon('arrow',15)+'</i>':!u?'<em>Locked</em>':''}</span></a></li>`}).join('')+`</ol></section>`}
function vWeek(n){const PW=planWeeks(),pw=PW[n-1];if(!pw)return vPath();const cd=currentDay();return `<div class="wpage"><a class="btn ghost sm wback" href="#/">${icon('arrow',15)} Today</a>${wCard(pw,n-1,-1,cd,true)}</div>`}
function vPath(focusWeek){
  const cd=currentDay();
  let html=`<div class="pghead"><div><div class="eyebrow">${planTotal()} lessons · ${planLabel()}</div><h1>The path</h1><p class="lead">One lesson at a time. Score 75% or more on the quiz to open the next day.</p></div><button type="button" class="btn ghost sm" data-pathchange>Change my path</button></div>`;
  (()=>{const PW=planWeeks(),cw=Math.max(0,PW.findIndex(pw=>pw.ds.some(c=>c.day===cd)));
   const cards=PW.map((pw,wi)=>wCard(pw,wi,cw,cd)).join('');
   html+=`<div class="wstage"><div class="wtrack" tabindex="0" aria-label="Weeks, scroll sideways">${cards}</div></div><div class="wnav"><button type="button" class="wbtn" data-wgo="-1" aria-label="Previous week"><svg class="i" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div class="wpill" role="tablist" aria-label="Weeks">${PW.map((pw,wi)=>`<button type="button" class="wdot${wi===(+focusWeek?+focusWeek-1:cw)?' on':''}" data-wgo="${wi}" data-abs="1" role="tab" aria-label="Week ${wi+1}: ${esc(pw.title)}"></button>`).join('')}</div><button type="button" class="wbtn" data-wgo="1" aria-label="Next week"><svg class="i" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button><span class="wcount sr" aria-live="polite"></span></div>`;
   const go=+focusWeek||+((location.search.match(/[?&]wk=(\d+)/)||[])[1])||cw+1;
   setTimeout(()=>{const tr=document.querySelector('.wtrack');if(!tr)return;const e=document.getElementById('wk'+go);if(e)tr.scrollLeft=e.offsetLeft-(tr.clientWidth-e.offsetWidth)/2;wFit();if(/[?&]flip=1/.test(location.search)&&e)e.classList.add('back');wSync(tr);let r;tr.addEventListener('scroll',()=>{cancelAnimationFrame(r);r=requestAnimationFrame(()=>wSync(tr))},{passive:true})},30)})();
  return html;
}

/* ---------- Lesson ---------- */
function actions(n,st,hasNotes,small){
  const sm=small?' sm full':'';
  return (st.read?`<button class="btn ghost${sm}" data-act="unread">${icon('check',17)} Marked as read</button>`:`<button class="btn ghost${sm}" data-act="read">Mark as read</button>`)+
   `<a class="btn acc${sm}" data-act="quiz" ${st.read?`href="#/quiz/${n}"`:'aria-disabled="true"'}>${passed(n)?'Retake quiz':'Take the quiz'} ${icon('arrow',17)}</a>`+
   (hasNotes?`<a class="btn ghost${sm}" data-act="notes" ${st.read?`href="#/notes/${n}"`:'aria-disabled="true"'}>${icon('notes',17)} Revision notes</a>`:'');
}
function vDay(n){
  n=+n;const m=meta(n);if(!m)return vPath();
  if(!unlocked(n))return `<div class="empty"><div class="bigic">${icon('lock',34)}</div><h1 style="font-size:34px">${PLN().includes(n)?`Day ${dayNo(n)} is locked`:'Not in your path'}</h1><p class="lead" style="margin:12px auto">${!PLN().includes(n)?'This lesson is not part of your current path. You can change your path any time.':S.paceLock&&prevOf(n)&&passed(prevOf(n))?'Pace lock is on: this day opens tomorrow.':`Pass Day ${dayNo(prevOf(n)||n-1)}'s quiz with 75% or more to unlock this lesson.`}</p><p style="margin-top:18px"><a class="btn" href="#/path">Back to the path</a> <button type="button" class="btn ghost" data-pathchange>Change my path</button></p></div>`;
  const c=CONTENT[n],st=D(n),tr=TRACKS[m.track];
  const crumbs=`<div class="crumbs"><a href="#/path">${icon('back',15)} Path</a><span>/</span><span>Day ${dayNo(n)} of ${planTotal()} · ${esc(WEEKS[m.week-1])}</span>${CARDS[n]?`<a class="cd-switch" href="#/day/${n}">${icon('play',14)} Card view</a>`:''}</div>`;
  if(!c)return crumbs+`<h1>${esc(m.title)}</h1><div class="empty">This lesson is still being prepared.</div>`;
  const secs=splitSecs(c.body),vis=[...(c.illus||[]),...((c.extras&&c.extras.visuals)||[])];let k=-1,art_='';
  const toc=[];
  secs.forEach(s=>{
    if(s.t===null){art_+=md(s.l.join('\n'));return}
    k++;toc.push(s.t);
    art_+=`<section id="s${k}" class="sec">${md(s.l.join('\n'))}${vis.filter(v=>v.after===k).map(fig).join('')}${k===0?realPanel(n):''}</section>`;
  });
  const hasNotes=!!(c.extras&&c.extras.notes);
  const stars=[1,2,3,4,5].map(i=>`<button type="button" data-star="${i}" class="${st.rating>=i?'on':''}" aria-label="${i} star${i>1?'s':''}">${icon('star',26)}</button>`).join('');
  const rail=`<aside class="rail"><div class="rcard"><div class="eyebrow">In this lesson</div><ol class="toc">${toc.map((t,i)=>`<li><a href="#" data-sec="s${i}">${esc(t)}</a></li>`).join('')}</ol></div>
   <div class="rcard"><div class="eyebrow">Your progress</div><ul class="chk"><li class="${st.read?'ok':''}"><i>${icon('check',13)}</i>Read the lesson</li><li class="${passed(n)?'ok':''}"><i>${icon('check',13)}</i>Pass the quiz${passed(n)?' · '+Math.round(st.best*100)+'%':''}</li><li class="${st.rating?'ok':''}"><i>${icon('check',13)}</i>Rate it</li></ul>
   <div class="acts stack">${actions(n,st,hasNotes,true)}</div></div></aside>`;
  return `<div id="rprog" class="rprog"><i></i></div>${crumbs}<header class="dayhead" ${tcs(m.track)}>${art(n,m.track)}<div class="dhin"><div class="row"><span class="chip">Day ${dayNo(n)}</span><span class="chip tc"><i class="dot"></i>${tr.name}</span><span class="chip dim">${icon('clock',14)} ${c.minutes} min read</span>${passed(n)?`<span class="chip ok">${icon('check',14)} Passed ${Math.round(st.best*100)}%</span>`:''}</div>
  <h1>${esc(m.title)}</h1><p class="lead">${esc(c.summary)}</p>${(window.DW_OVERVIEW&&window.DW_OVERVIEW[n])?`<button type="button" class="ovhero" data-ov="${n}" aria-label="Play 1-minute overview"><span class="ovplay">${icon('play',22)}</span><span><b>Play overview</b><small>About 1 minute</small></span></button>`:''}</div></header>
  <div class="lesson" ${tcs(m.track)}><div class="lmain"><article class="article">${art_}</article>
  <section class="panel key"><h3>Key takeaways</h3><ul>${(c.takeaways||[]).map(t=>`<li>${inline(t)}</li>`).join('')}</ul></section>
  ${(c.terms&&c.terms.length)?`<section class="panel"><h3>Terms to remember</h3><dl class="terms">${c.terms.map(t=>`<div><dt>${esc(t[0])}</dt><dd>${esc(t[1])}</dd></div>`).join('')}</dl></section>`:''}
  <section class="panel try"><h3>${icon('pen',15)} Try it · 10 minutes</h3><p>${inline(c.reflect||'')}</p><textarea id="note" placeholder="Your own notes and reflections (saved on this device)" aria-label="Notes">${esc(st.note||'')}</textarea></section>
  <section class="panel links"><h3>Go deeper</h3>${(c.links||[]).map(l=>`<a href="${safeUrl(l.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(l.label)}</span>${icon('ext',16)}</a>`).join('')}${c.video?`<a href="${safeUrl(c.video.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(c.video.label)}</span>${icon('play',16)}</a>`:''}</section>
  <section class="panel"><h3>How much did this spark your curiosity?</h3><div class="stars" id="stars">${stars}</div></section>
  <section class="panel endcta"><h3>${st.read?'Next up':'Finished reading?'}</h3><p class="muted" style="margin:0 0 16px">${st.read?'Take the quiz to unlock the next day, or grab your revision notes first.':'Mark the lesson as read to unlock the quiz and your revision notes.'}</p><div class="row acts">${actions(n,st,hasNotes)}</div></section></div>${rail}</div>`;
}
function afterDay(n){
  const st=D(n);
  document.querySelectorAll('[data-ov]').forEach(b=>b.onclick=()=>openOverview(+b.dataset.ov));
  const note=$('#note');if(note)note.addEventListener('input',()=>{st.note=note.value;st.u=Date.now();save()});
  document.querySelectorAll('[data-act=read]').forEach(r=>r.onclick=()=>{st.read=true;st.u=Date.now();touchStreak();save();const y=window.scrollY;render();window.scrollTo(0,y);toast('Marked as read. Quiz and notes are ready.')});
  document.querySelectorAll('[data-act=unread]').forEach(u=>u.onclick=()=>{st.read=false;st.u=Date.now();save();const y=window.scrollY;render();window.scrollTo(0,y)});
  document.querySelectorAll('[data-act=quiz],[data-act=notes]').forEach(e=>{if(!st.read)e.onclick=ev=>{ev.preventDefault();toast('Mark the lesson as read first')}});
  const bar=document.getElementById('rprog');
  if(bar){const upd=()=>{const el=document.querySelector('.article');if(!el)return;const r=el.getBoundingClientRect(),h=r.height-window.innerHeight*.6;const p=Math.max(0,Math.min(1,(-r.top+window.innerHeight*.3)/Math.max(h,1)));bar.firstElementChild.style.width=(p*100)+'%'};
    window.removeEventListener('scroll',window.__rp||(()=>{}));window.__rp=upd;window.addEventListener('scroll',upd,{passive:true});upd()}
  document.querySelectorAll('[data-star]').forEach(b=>b.onclick=()=>{st.rating=+b.dataset.star;st.u=Date.now();save();document.querySelectorAll('[data-star]').forEach(x=>x.classList.toggle('on',+x.dataset.star<=st.rating))});
  document.querySelectorAll('[data-sec]').forEach(a=>a.onclick=e=>{e.preventDefault();const t=document.getElementById(a.dataset.sec);if(t)t.scrollIntoView({behavior:'smooth',block:'start'})});
  const links=[...document.querySelectorAll('[data-sec]')];
  if(links.length&&'IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.dataset.sec===e.target.id))}),{rootMargin:'-20% 0px -70% 0px'});
    document.querySelectorAll('.sec').forEach(s=>io.observe(s));}
}


/* ---------- Narrated overview ---------- */
let OV=null;
function ovClose(){if(!OV)return;OV.dead=true;clearTimeout(OV.tm);try{speechSynthesis.cancel()}catch(e){}if(OV&&OV.aud)OV.aud.pause();const x=document.getElementById('ovx');if(x)x.remove();document.body.classList.remove('ovopen');OV=null}
function openOverview(n){
  const o=window.DW_OVERVIEW&&window.DW_OVERVIEW[n],c=CONTENT[n],m=meta(n);if(!o||!c)return;ovClose();
  const tts='speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
  OV={n,i:0,playing:false,rate:+(localStorage.getItem('atelier.ovrate')||1),tm:null,tts,dead:false,tok:0};
  const sc=o.scenes,vis=(c.extras&&c.extras.visuals)||[],il=c.illus||[];
  const d=document.createElement('div');d.id='ovx';d.className='ovx';d.setAttribute('role','dialog');d.setAttribute('aria-label','Lesson overview');
  d.innerHTML=`<div class="ovbox" ${tcs(m.track)}><div class="ovtop"><div><div class="eyebrow">Day ${dayNo(n)} · overview</div><b>${esc(m.title)}</b></div><button type="button" class="ovb" id="ovc" aria-label="Close">${icon('close',20)}</button></div>
  <div class="ovseg">${sc.map(()=>'<i><u></u></i>').join('')}</div>
  <div class="ovstage" id="ovst"></div><div class="ovcap" id="ovcap"></div>
  <div class="ovctl"><button type="button" class="ovb" id="ovp" aria-label="Previous">${icon('back',20)}</button><button type="button" class="ovb big" id="ovpl" aria-label="Play">${icon('play',26)}</button><button type="button" class="ovb" id="ovn" aria-label="Next" style="transform:scaleX(-1)">${icon('back',20)}</button><button type="button" class="ovrate" id="ovr">${OV.rate}×</button></div>
  <p class="ovnote">${tts?'Narrated by Ava.':'Voice is not available in this browser, so scenes advance on their own. Read the captions.'}</p></div>`;
  document.body.appendChild(d);document.body.classList.add('ovopen');
  const $$=id=>document.getElementById(id);
  const words=t=>t.trim().split(/\s+/).length;
  function stageFor(sh){
    if(sh.t==='title')return `<div class="ovtitle">${art(n,m.track)}<div class="ovtt"><span class="chip">Day ${dayNo(n)}</span><h2>${esc(m.title)}</h2></div></div>`;
    if(sh.t==='illus'){const v=il[sh.i];return v?`<div class="ovfig">${fig(v)}</div>`:''}
    if(sh.t==='fig'){const v=vis[sh.i];return v?`<div class="ovfig">${fig(v)}</div>`:''}
    if(sh.t==='points')return `<div class="ovpts"><h3>${esc(sh.h)}</h3><ul>${sh.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;
    if(sh.t==='quote')return `<blockquote class="ovq">${esc(sh.text)}</blockquote>`;
    if(sh.t==='recap')return `<div class="ovpts"><h3>Remember</h3><ul>${(c.takeaways||[]).slice(0,3).map(x=>`<li>${inline(x)}</li>`).join('')}</ul></div>`;
    return ''}
  function show(i){
    OV.i=i;const s=sc[i];$$('ovst').innerHTML=stageFor(s.show);$$('ovcap').textContent=s.say;
    d.querySelectorAll('.ovseg i').forEach((e,k)=>{e.className=k<i?'done':k===i?'cur':'';e.firstChild.style.transition='none';e.firstChild.style.width=k<i?'100%':'0'});
    const items=[...d.querySelectorAll('.ovpts li')];
    const dur=Math.max(4,words(s.say)/2.6/OV.rate);
    items.forEach((li,k)=>{setTimeout(()=>{if(OV&&OV.i===i)li.classList.add('on')},dur*1000*(k+.5)/(items.length+.5))});
    const cur=d.querySelector('.ovseg .cur u');if(cur&&OV.playing){requestAnimationFrame(()=>{cur.style.transition=`width ${dur}s linear`;cur.style.width='100%'})}
    return dur}
  function next(){if(!OV||OV.dead)return;if(OV.i<sc.length-1)go(OV.i+1);else{OV.playing=false;OV.done=true;ui()}}
  function go(i){
    OV.tok++;const tok=OV.tok;clearTimeout(OV.tm);try{speechSynthesis.cancel()}catch(e){}if(OV&&OV.aud)OV.aud.pause();
    const dur=show(i);if(!OV.playing)return;
    let fin=false;const done=()=>{if(fin||!OV||OV.tok!==tok)return;fin=true;clearTimeout(OV.tm);OV.tm=setTimeout(()=>{if(OV&&OV.tok===tok)next()},350)};
    const speak=()=>{
      if(OV.tts){
        try{const u=new SpeechSynthesisUtterance(sc[i].say);u.rate=OV.rate;u.lang='en-US';
          const vs=speechSynthesis.getVoices(),pv=localStorage.getItem('atelier.ovvoice');
          const v=vs.find(x=>x.name===pv)||vs.find(x=>/^en/i.test(x.lang)&&/(Samantha|Google US|Natural|Premium|Enhanced|Daniel|Karen)/i.test(x.name))||vs.find(x=>/^en/i.test(x.lang));if(v){u.voice=v;u.lang=v.lang}
          u.onend=done;u.onerror=done;speechSynthesis.speak(u);
          OV.tm=setTimeout(done,(dur+8)*1000)}catch(e){OV.tm=setTimeout(done,dur*1000)}
      }else OV.tm=setTimeout(done,dur*1000)};
    // recorded teacher voice first; device voice only if the clip can't load
    try{
      const a=OV.aud||(OV.aud=new Audio());a.onended=a.onerror=null;a.pause();
      let started=false;
      a.onerror=()=>{if(OV&&OV.tok===tok&&!started){started=true;speak()}};
      a.onended=done;a.src='audio/'+n+'-'+i+'.m4a';a.playbackRate=OV.rate;
      const pr=a.play();
      if(pr&&pr.then)pr.then(()=>{started=true;OV.tm=setTimeout(done,((a.duration||dur)/OV.rate+4)*1000)}).catch(()=>{if(OV&&OV.tok===tok&&!started){started=true;speak()}});
    }catch(e){speak()}}
  function ui(){const b=$$('ovpl');b.innerHTML=icon(OV.playing?'pause':'play',26);b.setAttribute('aria-label',OV.playing?'Pause':'Play')}
  $$('ovpl').onclick=()=>{if(OV.playing){OV.playing=false;OV.tok++;clearTimeout(OV.tm);try{speechSynthesis.cancel()}catch(e){}if(OV&&OV.aud)OV.aud.pause();d.querySelectorAll('.ovseg .cur u').forEach(u=>{u.style.transition='none'});ui()}else{OV.playing=true;const restart=OV.done;OV.done=false;ui();go(restart?0:OV.i)}};
  $$('ovp').onclick=()=>{OV.done=false;go(Math.max(0,OV.i-1))};
  $$('ovn').onclick=()=>{go(Math.min(sc.length-1,OV.i+1))};
  $$('ovr').onclick=()=>{const r=[1,1.25,1.5,.85];OV.rate=r[(r.indexOf(OV.rate)+1)%r.length];localStorage.setItem('atelier.ovrate',OV.rate);$$('ovr').textContent=OV.rate+'×';if(OV.playing)go(OV.i)};
  $$('ovc').onclick=ovClose;d.addEventListener('click',e=>{if(e.target===d)ovClose()});
  document.addEventListener('keydown',function k(e){if(!OV){document.removeEventListener('keydown',k);return}if(e.key==='Escape')ovClose();else if(e.key===' '){e.preventDefault();$$('ovpl').click()}else if(e.key==='ArrowRight')$$('ovn').click();else if(e.key==='ArrowLeft')$$('ovp').click()});
  OV.playing=true;ui();go(0);
}
window.addEventListener('hashchange',()=>ovClose());

/* ---------- Notes ---------- */
function notesText(n){
  const c=CONTENT[n],N=c.extras.notes,m=meta(n);let t=`# Day ${dayNo(n)}: ${m.title}\n\n> ${N.oneLiner}\n\n`;
  N.sections.forEach(s=>{t+=`## ${s.h}\n`+s.items.map(i=>`- ${i}`).join('\n')+'\n\n'});
  if(N.mnemonic)t+=`## Remember\n${N.mnemonic.phrase}${N.mnemonic.expands?' = '+N.mnemonic.expands:''}\n\n`;
  if(N.mistakes)t+=`## Common mistakes\n`+N.mistakes.map(i=>`- ${i}`).join('\n')+'\n\n';
  if(N.recall)t+=`## Cover and recall\n`+N.recall.map((r,i)=>`${i+1}. ${r.q}\n   Answer: ${r.a}`).join('\n')+'\n';
  return t;
}
function vNotes(n){
  n=+n;const m=meta(n),c=CONTENT[n];
  if(!m||!c||!c.extras||!c.extras.notes)return `<div class="empty"><h1 style="font-size:34px">Notes are not ready</h1><p class="lead" style="margin:12px auto">This day's revision sheet is not available yet.</p><p style="margin-top:18px"><a class="btn" href="#/notes">All notes</a></p></div>`;
  if(!unlocked(n))return vDay(n);
  const N=c.extras.notes,first=(c.extras.visuals||[])[0];
  const sec=N.sections.map(s=>`<section class="nsec"><h3>${esc(s.h)}</h3><ul>${s.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></section>`).join('');
  return `<div class="noprint crumbs"><a href="#/day/${n}">${icon('back',15)} Back to lesson</a><span>/</span><span>Revision notes</span></div>
  <div class="noprint pghead tight"><div><div class="eyebrow">Notebook sheet · Day ${dayNo(n)}</div><h1 style="font-size:clamp(28px,4vw,44px)">Revision notes</h1><p class="lead">Read these, then cover the page and try the recall questions. Print or copy them next to your own notebook to spot anything missing.</p></div>
   <div class="row nact"><button class="btn sm" id="print">${icon('print',16)} Print / Save PDF</button><button class="btn ghost sm" id="copy">${icon('copy',16)} Copy text</button><button class="btn ghost sm" id="dl">${icon('download',16)} Download .md</button></div></div>
  <article class="sheet" ${tcs(m.track,1)}><header class="shead"><div><span class="stamp">Day ${pad(dayNo(n))}</span><h2>${esc(m.title)}</h2><div class="smeta">${esc(TRACKS[m.track].name)} · Week ${m.week}</div></div></header>
   <div class="one"><span>In one line</span>${esc(N.oneLiner)}</div>
   <div class="ncols">${sec}</div>
   ${first?fig(first):''}
   <div class="nrow">
    ${N.mnemonic?`<div class="mnem"><span>Remember</span><b>${esc(N.mnemonic.phrase)}</b>${N.mnemonic.expands?`<p>${esc(N.mnemonic.expands)}</p>`:''}</div>`:''}
    ${(N.mistakes||[]).length?`<div class="mist"><span>Watch out</span><ul>${N.mistakes.map(i=>`<li>${esc(i)}</li>`).join('')}</ul></div>`:''}
   </div>
   ${(N.recall||[]).length?`<div class="recall"><h3>Cover and recall</h3>${N.recall.map((r,i)=>`<details><summary><span>${i+1}</span>${esc(r.q)}</summary><p>${esc(r.a)}</p></details>`).join('')}</div>`:''}
   <footer class="sfoot">Design Atelier · Day ${dayNo(n)} · ${new Date().toLocaleDateString()}</footer></article>`;
}
function afterNotes(n){
  const p=$('#print');if(p)p.onclick=()=>{document.querySelectorAll('.recall details').forEach(d=>d.open=true);window.print()};
  const cp=$('#copy');if(cp)cp.onclick=()=>{const t=notesText(+n);(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Notes copied'),()=>toast('Copy not available here'))};
  const dl=$('#dl');if(dl)dl.onclick=()=>{const b=new Blob([notesText(+n)],{type:'text/markdown'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`day-${pad(n)}-notes.md`;a.click()};
}
function vNotesIndex(){
  const items=CUR.filter(c=>CONTENT[c.day]&&CONTENT[c.day].extras&&CONTENT[c.day].extras.notes&&unlocked(c.day)&&D(c.day).read);
  return `<div class="pghead"><div><div class="eyebrow">Your notebook</div><h1>Revision notes</h1><p class="lead">A one-to-two page sheet for every lesson you have read. Built to be memorised: summary, mnemonic, common mistakes, and cover-and-recall questions.</p></div></div>`+
  (items.length?`<div class="nlist">${items.map(c=>`<a class="ncard" ${tcs(c.track)} href="#/notes/${c.day}"><span class="n">${pad(c.day)}</span><span><b>${esc(c.title)}</b><small>${esc(CONTENT[c.day].extras.notes.oneLiner)}</small></span>${icon('arrow',16)}</a>`).join('')}</div>`:`<div class="empty card" style="margin-top:22px">Read your first lesson and its notes will appear here.</div>`);
}

/* ---------- quiz ---------- */
let Q=null;
function startQuiz(n){const c=CONTENT[n];if(!c)return;
  const qs=shuffle(c.quiz.map((q,i)=>({...q,day:n,qi:i}))).map(q=>({...q,order:shuffle(q.options.map((o,i)=>i))}));
  Q={mode:'day',n,qs,i:0,ans:[],picked:null}}
function startReview(){
  const pool=[];S.missed.forEach(k=>{const [d,qi]=k.split(':').map(Number);const c=CONTENT[d];if(c&&c.quiz[qi])pool.push({...c.quiz[qi],day:d,qi})});
  if(pool.length<8){const done=CUR.filter(c=>passed(c.day)&&CONTENT[c.day]).map(c=>c.day);let t=0;
    while(pool.length<8&&done.length&&t++<200){const d=done[Math.floor(Math.random()*done.length)],c=CONTENT[d],qi=Math.floor(Math.random()*c.quiz.length);if(!pool.some(p=>p.day===d&&p.qi===qi))pool.push({...c.quiz[qi],day:d,qi})}}
  Q={mode:'review',qs:shuffle(pool).slice(0,8).map(q=>({...q,order:shuffle(q.options.map((o,i)=>i))})),i:0,ans:[],picked:null}}
function vQuiz(n){n=+n;if(!unlocked(n)||!CONTENT[n])return vDay(n);if(!Q||Q.mode!=='day'||Q.n!==n)startQuiz(n);return renderQ(`#/day/${n}`,`Day ${n} quiz`)}
function vReview(){
  if(!Q||Q.mode!=='review'){
    const avail=CUR.some(c=>passed(c.day)&&CONTENT[c.day]);
    if(!avail&&!S.missed.length)return `<div class="pghead"><div><div class="eyebrow">Spaced review</div><h1>Review</h1><p class="lead">Questions you missed come back here, mixed with ones from lessons you have passed.</p></div></div><div class="empty card" style="margin-top:22px">Finish your first lesson, then come back.</div>`;
    return `<div class="pghead"><div><div class="eyebrow">Spaced review</div><h1>Review</h1><p class="lead">Retention beats exposure. Eight quick questions: first the ones you got wrong before, then random ones from earlier lessons.</p></div></div>
    <div class="card" style="margin-top:22px;display:flex;gap:24px;align-items:center;flex-wrap:wrap"><div class="met" style="padding:0"><span class="ml">${icon('repeat',16)} Waiting for you</span><b>${S.missed.length}<em> questions</em></b></div><button class="btn acc" id="startrev">Start review ${icon('arrow',18)}</button></div>`;
  }
  return renderQ('#/review','Review');
}
function renderQ(back,title){
  const q=Q.qs[Q.i],total=Q.qs.length;if(Q.i>=total)return renderResult(back,title);
  const L='ABCD',rev=Q.picked!==null;
  const o=q.order.map((oi,k)=>{let cls='';if(rev){if(oi===q.answer)cls='right';else if(oi===Q.picked)cls='wrong'}
    return `<button class="opt ${cls}" data-o="${oi}" ${rev?'disabled':''}><span class="k">${cls==='right'?icon('check',15):L[k]}</span><span>${esc(q.options[oi])}</span></button>`}).join('');
  return `<div class="quiz"><div class="crumbs"><a href="${back}" id="quit">${icon('back',15)} Leave quiz</a></div>
  <div class="qmeta"><span>${title}${Q.mode==='review'?` · from Day ${dayNo(q.day)}`:''}</span><span>${Q.i+1} / ${total}</span></div><div class="bar"><i style="width:${(Q.i+(rev?1:0))/total*100}%"></i></div>
  <p class="q">${esc(q.q)}</p><div class="opts" role="group" aria-label="Answers">${o}</div>
  ${rev?`<div class="why"><strong>${Q.picked===q.answer?'Correct.':'Not quite.'}</strong> ${esc(q.why||'')}</div><div class="row" style="margin-top:20px"><button class="btn acc" id="next">${Q.i+1===total?'See result':'Next'} ${icon('arrow',17)}</button></div>`:''}</div>`;
}
function renderResult(back,title){
  const total=Q.qs.length,right=Q.ans.filter(Boolean).length,sc=right/total,ok=sc>=PASS;
  if(!Q.recorded){Q.recorded=true;S.mu=Date.now();
    Q.qs.forEach((q,i)=>{const k=q.day+':'+q.qi,ix=S.missed.indexOf(k);if(Q.ans[i]){if(ix>-1)S.missed.splice(ix,1)}else if(ix<0)S.missed.push(k)});
    if(Q.mode==='day'){const st=D(Q.n);st.u=Date.now();st.attempts++;const was=passed(Q.n);if(sc>st.best)st.best=sc;if(!was&&sc>=PASS)st.passedOn=today();S.scores.push({day:Q.n,s:sc,d:today()})}
    touchStreak();save();}
  if(Q.mode==='review')return `<div class="quiz card score"><div class="eyebrow">Review complete</div><div class="big">${right}<em>/${total}</em></div><p class="lead" style="margin:10px auto">${sc>=PASS?'Strong recall. These memories are getting sturdier.':'Good. A little struggle is how memories stick. Those questions will return.'}</p><div class="row" style="justify-content:center;margin-top:22px"><button class="btn acc" id="again">Another round</button><a class="btn ghost" href="#/" id="done">Home</a></div></div>`;
  const n=Q.n,nx=nextOf(n),nextOk=nx&&unlocked(nx),hasNotes=!!(CONTENT[n].extras&&CONTENT[n].extras.notes);
  const msg=ok?(!nx?`You completed your ${planTotal()}-day path. Open your Compass.`:(S.paceLock?`Day ${dayNo(nx)} opens tomorrow.`:`Day ${dayNo(nx)} is unlocked.`)):`You need ${Math.ceil(PASS*total)} of ${total} to pass. Re-read the lesson or its notes, then try again. Questions are reshuffled.`;
  const wrong=Q.qs.map((q,i)=>Q.ans[i]?'':`<li><b>${esc(q.q)}</b><span>${esc(q.options[q.answer])}</span></li>`).join('');
  return `<div class="quiz card score"><div class="eyebrow">${title}</div><div class="big ${ok?'pass':'fail'}">${Math.round(sc*100)}<em>%</em></div><p style="margin-top:8px;font-weight:600">${right} of ${total} correct</p><p class="lead" style="margin:10px auto"><strong class="${ok?'pass':'fail'}">${ok?'Passed.':'Not yet.'}</strong> ${msg}</p>
  <div class="row" style="justify-content:center;margin-top:22px">${ok?(!nx?`<a class="btn acc" href="#/compass">Open Compass ${icon('arrow',17)}</a>`:nextOk?`<a class="btn acc" href="#/day/${nx}">Continue to Day ${dayNo(nx)} ${icon('arrow',17)}</a>`:`<a class="btn acc" href="#/">Home</a>`):`<a class="btn acc" href="#/day/${n}">Re-read lesson</a><button class="btn ghost" id="retry">Retry quiz</button>`}${hasNotes?`<a class="btn ghost" href="#/notes/${n}">${icon('notes',17)} Get revision notes</a>`:''}</div>
  ${ok&&Q.mode==='day'?saveNudge('result'):''}${wrong?`<details class="miss"><summary>Review what you missed (${total-right})</summary><ul>${wrong}</ul></details>`:''}</div>`;
}
function afterQuiz(){
  document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const q=Q.qs[Q.i];if(Q.picked!==null)return;Q.picked=+b.dataset.o;Q.ans[Q.i]=Q.picked===q.answer;render(true);const nx=$('#next');if(nx)nx.focus({preventScroll:true})});
  const nx=$('#next');if(nx)nx.onclick=()=>{Q.i++;Q.picked=null;render();window.scrollTo(0,0)};
  const rt=$('#retry');if(rt)rt.onclick=()=>{startQuiz(Q.n);render()};
  const ag=$('#again');if(ag)ag.onclick=()=>{startReview();render()};
  const sr=$('#startrev');if(sr)sr.onclick=()=>{startReview();render()};
  const qt=$('#quit');if(qt)qt.onclick=()=>{Q=null};
  const dn=$('#done');if(dn)dn.onclick=()=>{Q=null};
}

/* ---------- Compass / Glossary / Settings / More ---------- */
function vCompass(){
  const done=doneCount();
  const rows=Object.keys(TRACKS).map(k=>{
    const ds=CUR.filter(c=>c.track===k),seen=ds.filter(c=>S.days[c.day]&&S.days[c.day].best>0);
    const sc=seen.length?seen.reduce((a,c)=>a+S.days[c.day].best,0)/seen.length:0;
    const rated=ds.filter(c=>S.days[c.day]&&S.days[c.day].rating>0);
    const cu=rated.length?rated.reduce((a,c)=>a+S.days[c.day].rating,0)/rated.length/5:0;
    const notes=ds.filter(c=>S.days[c.day]&&S.days[c.day].note&&S.days[c.day].note.trim().length>40).length;
    const pull=rated.length?(cu*.6+sc*.3+Math.min(notes/Math.max(ds.length,1),1)*.1):0;
    return{k,ds:ds.length,seen:seen.length,sc,cu,pull,rated:rated.length,notes};
  }).sort((a,b)=>b.pull-a.pull);
  const top=rows.filter(r=>r.rated>0).slice(0,3),enough=done>=10;
  const bars=rows.map(r=>`<div class="crow" style="--tc:var(--h-${TC[r.k]})"><div class="chead"><span class="l"><i class="dot"></i>${TRACKS[r.k].name}</span><b>${r.rated?Math.round(r.pull*100):'–'}</b></div><div class="bar"><i style="width:${Math.round(r.pull*100)}%;background:var(--tc)"></i></div><div class="csub">${r.seen}/${r.ds} lessons · quiz avg ${r.seen?Math.round(r.sc*100)+'%':'–'} · curiosity ${r.rated?(r.cu*5).toFixed(1)+'/5':'–'} · ${r.notes} deep notes</div></div>`).join('');
  return `<div class="pghead"><div><div class="eyebrow">Find your direction</div><h1>Design Compass</h1><p class="lead">Each lesson belongs to a track. Your star ratings (curiosity), quiz strength and the depth of your notes combine into a pull score per track. Use it to choose where to go deeper.</p></div></div>
  ${enough&&top.length?`<section class="hero" style="margin-top:24px"><div class="hbody"><div class="eyebrow"><span class="pip"></span>Right now you are drawn to</div><h2>${top.map(t=>TRACKS[t.k].name).join(' · ')}</h2><p>${done<90?`Based on ${done} completed lessons. It sharpens as you go, so rate every lesson honestly.`:'Based on your full 90 days. Take your top track and plan a focused six-month deep-dive: one question, three sources, one artefact.'}</p></div></section>`:`<div class="card" style="margin-top:24px">Complete at least 10 lessons and rate them with stars to see your first reading.</div>`}
  <div class="sechead"><h2>Track by track</h2></div><div class="card compass">${bars}</div>
  <div class="sechead"><h2>Next steps</h2></div><div class="card"><ul class="plain"><li>Pick your top two tracks and re-read the lessons you rated 4–5 stars.</li><li>Write a one-page question in your own words for each: <em>what do I still not understand here?</em></li><li>Find three sources for each question and compare how they disagree.</li></ul></div>`;
}
function vGlossary(){
  const items=[];CUR.forEach(c=>{const x=CONTENT[c.day];if(x&&x.terms&&(passed(c.day)||(S.days[c.day]&&S.days[c.day].read)))x.terms.forEach(t=>items.push({t:t[0],d:t[1],day:c.day}))});
  items.sort((a,b)=>a.t.localeCompare(b.t));
  return `<div class="pghead"><div><div class="eyebrow">Vocabulary</div><h1>Glossary</h1><p class="lead">Terms appear here as you read each lesson.</p></div></div><input class="search" id="gsearch" type="search" placeholder="Search terms" aria-label="Search terms"><div id="glist">${items.length?items.map(i=>`<div class="gl" data-s="${esc((i.t+' '+i.d).toLowerCase())}"><b>${esc(i.t)}</b> <small>Day ${dayNo(i.day)}</small><div class="muted">${esc(i.d)}</div></div>`).join(''):'<div class="empty">Nothing yet. Read your first lesson.</div>'}</div>`;
}
function afterGlossary(){const s=$('#gsearch');if(s)s.oninput=()=>{const v=s.value.toLowerCase();document.querySelectorAll('.gl').forEach(g=>g.style.display=g.dataset.s.includes(v)?'':'none')}}
function vMore(){return `<div class="pghead"><div><h1>More</h1></div></div><div class="nlist" style="margin-top:22px"><a class="ncard" href="#/compass"><span class="n">${icon('compass',20)}</span><span><b>Compass</b><small>See which areas pull you most</small></span>${icon('arrow',16)}</a><a class="ncard" href="#/glossary"><span class="n">${icon('book',20)}</span><span><b>Glossary</b><small>Every term you have met</small></span>${icon('arrow',16)}</a><a class="ncard" href="#/settings"><span class="n">${icon('sliders',20)}</span><span><b>Settings</b><small>Appearance, pace, backup</small></span>${icon('arrow',16)}</a></div>`}
function vSettings(){
  return `<div class="pghead"><div><div class="eyebrow">Preferences</div><h1>Settings</h1></div></div><div class="card" style="margin-top:22px">
  <div class="switch"><div><strong>Your learning path</strong><div class="muted sm">${esc(planLabel())} · ${planTotal()} lessons. Your progress is kept if you change it.</div></div><button class="btn sm" type="button" data-pathchange>Change path</button></div>
  <div class="switch"><div><strong>Appearance</strong><div class="muted sm">Auto follows your device.</div></div><div class="row">${['auto','light','dark'].map(t=>`<button class="btn sm ${S.theme===t?'':'ghost'}" data-theme="${t}">${t[0].toUpperCase()+t.slice(1)}</button>`).join('')}</div></div>
  <label class="switch"><div><strong>Pace lock</strong><div class="muted sm">Only one new day per calendar day, even if you pass early. Good for slow, steady learning.</div></div><input type="checkbox" id="pace" ${S.paceLock?'checked':''}></label>
  ${syncCard()}
  <div class="switch"><div><strong>Back up or move to another device</strong><div class="muted sm">Progress lives on each device. Export here, import on your phone or iPad.</div></div><div class="row"><button class="btn sm" id="exp">Export</button><button class="btn ghost sm" id="imp">Import</button><input type="file" id="file" accept="application/json" hidden></div></div>
  <div class="switch"><div><strong>Welcome tour</strong><div class="muted sm">Replay the short intro to how Atelier works.</div></div><button class="btn sm" id="tour">Replay tour</button></div>
  <div class="switch"><div><strong>Update the app</strong><div class="muted sm">Not seeing the latest version, for example on a home-screen app? This reloads fresh files. Your progress stays.</div></div><button class="btn sm" id="upd">Refresh now</button></div>
  <div class="switch" style="border:0"><div><strong>Reset all progress</strong><div class="muted sm">Erases scores, notes and streak on this device.</div></div><button class="btn sm ghost danger" id="reset">Reset</button></div></div>
  <p class="muted sm" style="margin-top:20px">Lessons are original write-ups of established design knowledge. Each links to the authoritative sources, which are worth reading in full.</p><p class="muted sm" style="margin-top:8px">App build 151 · ink + blue</p>`;
}
function afterSettings(){
  $('#upd').onclick=async()=>{toast('Updating…');try{if('serviceWorker' in navigator){const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(r=>r.unregister()))}if(window.caches){const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}}catch(e){}setTimeout(()=>location.replace(location.pathname+'?r='+Date.now()+location.hash),500)};
  document.querySelectorAll('button[data-theme]').forEach(b=>b.onclick=()=>{S.theme=b.dataset.theme;save();theme();render()});
  $('#tour').onclick=()=>{location.hash='#/';OBI=0;maybeOnboard(true)};
  $('#pace').onchange=e=>{S.paceLock=e.target.checked;save()};
  $('#exp').onclick=()=>{const b=new Blob([JSON.stringify(S,null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='atelier-progress-'+today()+'.json';a.click();toast('Progress exported')};
  $('#imp').onclick=()=>$('#file').click();
  $('#file').onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{try{const j=JSON.parse(t);if(!j.days)throw 0;localStorage.setItem(KEY,JSON.stringify(j));S=load();S.mu=Date.now();Object.values(S.days).forEach(x=>x.u=Date.now());save();theme();render();toast('Progress imported')}catch(_){toast('That file is not valid')}})};
  const si=$('#signin');if(si)si.onclick=signIn;const so=$('#signout');if(so)so.onclick=signOut;const sn=$('#syncnow');if(sn)sn.onclick=()=>syncNow(true);
  $('#reset').onclick=()=>{if(confirm(SYNC.user?'Erase all progress on this device AND your cloud copy? This cannot be undone.':'Erase all progress on this device? This cannot be undone.')){localStorage.removeItem(KEY);S=load();S.mu=Date.now();Q=null;theme();(SYNC.user?pushNow():Promise.resolve()).finally(()=>{render();toast('Reset')})}};
}


/* ---------- cloud sync (Firebase: Google sign-in + Firestore) ---------- */
const FB_BASE=new URL('vendor/firebase/',document.baseURI).href;
const SYNC={status:(window.DW_FIREBASE&&window.DW_FIREBASE.apiKey)?'loading':'unconfigured',user:null,fb:null,ref:null,unsub:null,timer:null,last:null,err:'',applying:false,lastPushed:''};
const syncable=x=>({v:1,days:x.days,missed:x.missed,mu:x.mu||0,activity:x.activity,scores:x.scores,streak:x.streak,plan:x.plan||null});
const stab=o=>JSON.stringify(o,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a<b?-1:1)):v);
const canon=x=>stab(syncable(x));
function mergeState(a,b){
  const out={v:1,days:{},activity:{...(a.activity||{}),...(b.activity||{})}};
  const keys=new Set([...Object.keys(a.days||{}),...Object.keys(b.days||{})]);
  keys.forEach(k=>{
    const x=(a.days||{})[k],y=(b.days||{})[k];
    if(!x||!y){out.days[k]=x||y;return}
    const nw=(y.u||0)>(x.u||0)?y:x;
    const best=Math.max(x.best||0,y.best||0);
    const pass=[x.passedOn,y.passedOn].filter(Boolean).sort()[0]||null;
    out.days[k]={read:best>0?true:nw.read,best,attempts:Math.max(x.attempts||0,y.attempts||0),passedOn:best>=PASS?pass:null,note:nw.note||'',rating:nw.rating||0,u:Math.max(x.u||0,y.u||0)};
  });
  const nm=(b.mu||0)>(a.mu||0)?b:a;out.missed=(nm.missed||[]).slice();out.mu=Math.max(a.mu||0,b.mu||0);out.plan=(b.mu||0)>(a.mu||0)?(b.plan||a.plan||null):(a.plan||b.plan||null);
  const seen=new Set(),sc=[];[...(a.scores||[]),...(b.scores||[])].forEach(r=>{const id=[r.day,r.d,r.s].join('|');if(!seen.has(id)){seen.add(id);sc.push(r)}});out.scores=sc.slice(-300);
  const sa=a.streak||{last:null,count:0},sb=b.streak||{last:null,count:0};
  out.streak=(sa.last||'')>(sb.last||'')?sa:(sb.last||'')>(sa.last||'')?sb:(sa.count>=sb.count?sa:sb);
  return syncable(out);
}
function applyRemote(m){S.days=m.days;S.missed=m.missed;S.mu=m.mu;S.activity=m.activity;S.scores=m.scores;S.streak=m.streak;if(m.plan!==undefined)S.plan=m.plan;
  SYNC.applying=true;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}SYNC.applying=false}
function refreshUI(){const r=(location.hash.replace(/^#\/?/,'')||'').split('/')[0];if(r==='settings'||SYNC.status==='synced'){const a=document.activeElement;if(a&&a.tagName==='TEXTAREA')return;if(Q&&(r==='quiz'||r==='review'))return;render(true)}}
function syncMsg(){
  switch(SYNC.status){
   case 'unconfigured':return 'Cloud sync is not set up yet. Follow SETUP-FIREBASE.md, then paste your config into js/firebase-config.js.';
   case 'loading':return 'Connecting…';
   case 'signedout':return 'Sign in to keep your progress on every device.';
   case 'syncing':return 'Syncing…';
   case 'synced':return `Synced${SYNC.last?' at '+SYNC.last.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):''}.`;
   case 'offline':return 'Offline. Changes are saved on this device and will sync when you reconnect.';
   case 'error':return SYNC.err||'Sync error.';
   default:return '';}
}
function syncCard(){
  if(SYNC.status==='unconfigured')return `<div class="switch"><div><strong>Cloud sync</strong><div class="muted sm">${syncMsg()}</div></div></div>`;
  const u=SYNC.user;
  return `<div class="switch"><div><strong>Cloud sync</strong><div class="muted sm">${u?`Signed in as ${esc(u.email||u.displayName||'your account')}. `:''}${esc(syncMsg())}</div></div><div class="row">${u?`<button class="btn sm" id="syncnow">Sync now</button><button class="btn ghost sm" id="signout">Sign out</button>`:`<button class="btn sm acc" id="signin">Sign in with Google</button>`}</div></div>`;
}
async function syncInit(){
  if(SYNC.initing)return;SYNC.initing=true;
  const cfg=window.DW_FIREBASE;
  if(!cfg||!cfg.apiKey){SYNC.status='unconfigured';return}
  SYNC.status='loading';
  try{
    const [A,Au,F]=await Promise.all([import(FB_BASE+'firebase-app.js'),import(FB_BASE+'firebase-auth.js'),import(FB_BASE+'firebase-firestore.js')]);
    const app=A.initializeApp(cfg),auth=Au.getAuth(app),db=F.getFirestore(app);
    SYNC.fb={A,Au,F,auth,db};document.documentElement.dataset.sync='ready';if(SYNC.status==='loading'){SYNC.status='signedout';refreshSettings()}
    Au.getRedirectResult(auth).catch(e=>{SYNC.err=authErr(e);SYNC.status='error'});
    Au.onAuthStateChanged(auth,u=>{SYNC.user=u;if(u)startSync();else{stopSync();SYNC.status='signedout';refreshSettings()}});
  }catch(e){SYNC.status=navigator.onLine?'error':'offline';SYNC.err='Could not start sync: '+((e&&e.message)||e)+'. Click Sign in to retry.';SYNC.fb=null;SYNC.initing=false;console.error('Sync init failed',e);refreshSettings()}
}
function refreshSettings(){if((location.hash||'').startsWith('#/settings'))render(true)}
function authErr(e){const c=(e&&e.code)||'';
  if(c==='auth/unauthorized-domain')return 'This website address is not authorised. In Firebase: Authentication → Settings → Authorized domains → add it.';
  if(c==='auth/popup-closed-by-user'||c==='auth/cancelled-popup-request')return 'Sign-in cancelled.';
  if(c==='auth/operation-not-allowed')return 'Google sign-in is not enabled in Firebase (Authentication → Sign-in method).';
  return 'Sign-in failed'+(c?' ('+c+')':'')+'.'}
async function signIn(){
  if(!SYNC.fb){toast(SYNC.status==='error'?SYNC.err||'Sync failed to start. Retrying…':'Still connecting to the sync service. Try again in a few seconds.');if(SYNC.status==='error'||SYNC.status==='offline')syncInit();return}
  const {Au,auth}=SYNC.fb;
  const prov=new Au.GoogleAuthProvider();
  try{await Au.signInWithPopup(auth,prov)}
  catch(e){
    if(e&&(e.code==='auth/popup-blocked'||e.code==='auth/operation-not-supported-in-this-environment')){try{await Au.signInWithRedirect(auth,prov);return}catch(e2){e=e2}}
    SYNC.err=authErr(e);SYNC.status='error';toast(SYNC.err);refreshSettings()}
}
async function signOut(){const {Au,auth}=SYNC.fb||{};if(Au){await Au.signOut(auth)}toast('Signed out. Progress stays on this device.')}
function stopSync(){if(SYNC.unsub){SYNC.unsub();SYNC.unsub=null}clearTimeout(SYNC.timer);SYNC.ref=null}
async function startSync(){
  const {F,db}=SYNC.fb,u=SYNC.user;stopSync();SYNC.status='syncing';refreshSettings();
  SYNC.ref=F.doc(db,'users',u.uid);
  try{
    const snap=await F.getDoc(SYNC.ref);
    const remote=snap.exists()&&snap.data().state?JSON.parse(snap.data().state):null;
    await reconcile(remote,true);
    SYNC.unsub=F.onSnapshot(SYNC.ref,s=>{if(s.metadata.hasPendingWrites||!s.exists())return;try{reconcile(JSON.parse(s.data().state),false)}catch(_){}},e=>{SYNC.status='error';SYNC.err='Sync stopped: '+(e.code||'error')+'. Check your Firestore rules.';refreshSettings()});
  }catch(e){SYNC.status=navigator.onLine?'error':'offline';SYNC.err='Could not reach your cloud copy ('+((e&&e.code)||'error')+'). Check the Firestore rules and that the database exists.';refreshSettings()}
}
async function reconcile(remote,initial){
  const local=syncable(S),merged=remote?mergeState(local,remote):mergeState(local,local);
  const changedLocal=canon(S)!==stab(merged);
  if(changedLocal){applyRemote(merged);}
  const remoteStr=remote?stab(syncable(remote)):'';
  if(!remote||stab(merged)!==remoteStr)await pushState(merged);
  SYNC.status='synced';SYNC.last=new Date();
  if(changedLocal&&!initial){const a=document.activeElement;if(!(a&&a.tagName==='TEXTAREA')&&!Q)render(true)}else if(initial&&!Q)render(true);
}
async function pushState(st){
  const {F}=SYNC.fb;if(!SYNC.ref)return;
  const str=stab(st);if(str===SYNC.lastPushed)return;
  await F.setDoc(SYNC.ref,{state:str,updatedAt:F.serverTimestamp()});SYNC.lastPushed=str;
}
function pushNow(){clearTimeout(SYNC.timer);return pushState(syncable(S)).catch(()=>{})}
function scheduleUpload(){
  if(!SYNC.user||!SYNC.ref||SYNC.applying)return;
  clearTimeout(SYNC.timer);SYNC.status='syncing';
  SYNC.timer=setTimeout(async()=>{try{await pushState(syncable(S));SYNC.status='synced';SYNC.last=new Date()}catch(e){SYNC.status=navigator.onLine?'error':'offline';SYNC.err='Could not save to the cloud. It will retry.';}refreshSettings()},1500);
}
async function syncNow(manual){
  if(!SYNC.user||!SYNC.ref)return;const {F}=SYNC.fb;SYNC.status='syncing';refreshSettings();
  try{const snap=await F.getDoc(SYNC.ref);await reconcile(snap.exists()&&snap.data().state?JSON.parse(snap.data().state):null,false);if(manual)toast('Synced');}catch(e){SYNC.status='error';SYNC.err='Sync failed ('+((e&&e.code)||'error')+').';}
  refreshSettings();
}
window.addEventListener('online',()=>{if(SYNC.user)syncNow(false)});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&SYNC.user&&SYNC.ref)syncNow(false)});

/* ---------- onboarding, save prompt, install ---------- */
let DEFER=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();DEFER=e});
window.addEventListener('appinstalled',()=>{DEFER=null;toast('Installed. Open Atelier from your home screen.')});
const isStandalone=()=>(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const canSignIn=()=>SYNC.status!=='unconfigured'&&!SYNC.user;
function installHint(){
  if(isStandalone())return '';
  if(DEFER)return `<button class="btn ghost sm" data-nudge="install">Install the app</button>`;
  if(isIOS())return `<span class="muted sm nudge-ios">On iPhone or iPad: tap Share, then <b>Add to Home Screen</b>.</span>`;
  return '';
}
const SAVE_AT=[1,3,7,14,30];
function saveNudge(where){
  if(SYNC.user&&isStandalone())return '';
  const sign=canSignIn(),inst=!isStandalone()&&(DEFER||isIOS());
  if(!sign&&!inst)return '';
  const n=doneCount();
  if(where==='result'){
    if(!SAVE_AT.includes(n)||S.nudgeAt===n)return '';
    if(!Q.nudged){Q.nudged=true;S.nudgeAt=n;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
  }else{
    if(n<1||S.homeNudge===today())return '';
  }
  const title=n===1?'Day 1 done. Keep it safe.':'Keep your progress safe.';
  const body=sign?'Your progress is saved only on this device. Browsers can clear it. Sign in with Google to keep it on every device.':'Add Atelier to your home screen so your progress stays put and the app opens in one tap.';
  return `<div class="nudge ${where}"><div class="nudge-ic">${icon('lock',20)}</div><div class="nudge-b"><strong>${title}</strong><p class="muted sm">${body}</p><div class="row" style="margin-top:10px">${sign?`<button class="btn acc sm" data-nudge="signin">Sign in with Google</button>`:''}${installHint()}${where==='home'?`<button class="btn ghost sm" data-nudge="later">Not today</button>`:''}</div></div></div>`;
}
function bindNudges(){
  document.querySelectorAll('[data-nudge]').forEach(b=>b.onclick=async()=>{
    const a=b.dataset.nudge;
    if(a==='signin')signIn();
    else if(a==='later'){S.homeNudge=today();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}b.closest('.nudge').remove()}
    else if(a==='install'&&DEFER){DEFER.prompt();try{await DEFER.userChoice}catch(e){}DEFER=null;render(true)}
  });
}
const OB_FULL=['welcome','plan','path','keep'],OB_PATH=['plan','path'];
let OBQ=OB_FULL,OBMODE='full',OBCH={level:null,len:null},OBI=-1,OBD=1,OBT=null,OBS=null,OBK=null;
function obLogo(){
  return `<svg class="ob-logo" viewBox="0 0 512 512" aria-hidden="true"><defs><radialGradient id="obga" cx="30%" cy="15%" r="90%"><stop offset="0" stop-color="#09090c"/><stop offset="1" stop-color="#09090c"/></radialGradient><linearGradient id="obgb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2457f5"/><stop offset="1" stop-color="#2457f5"/></linearGradient></defs>
  <rect class="l-tile" width="512" height="512" rx="116" fill="url(#obga)"/>
  <path class="l-arch" pathLength="1" d="M136 390V268a120 120 0 0 1 240 0v122" fill="none" stroke="#f4f4f7" stroke-width="54"/>
  <circle class="l-ring" cx="256" cy="290" r="44" fill="none" stroke="#8fa8ff" stroke-width="6"/>
  <circle class="l-sun" cx="256" cy="290" r="44" fill="url(#obgb)"/></svg>`;
}

const LV_BARS=k=>`<span class="ob-bars" aria-hidden="true">${[1,2,3].map(i=>`<i class="${i<=LEVELS.findIndex(l=>l.k===k)+1?'on':''}"></i>`).join('')}</span>`;
const obHrs=n=>planHours(buildPlan(OBCH.level||'beginner',n))+' hours';
const LEN_OPTS=[{n:30,t:'Sprint',d:'The essentials, one lesson a day.'},{n:60,t:'Steady',d:'A solid grounding with room to go deeper.'},{n:90,t:'Full course',d:'Every lesson, the complete picture.'}];
function obPlanPreview(){
  const lvl=OBCH.level||'beginner',len=OBCH.len||90,ids=buildPlan(lvl,len),cnt={};
  ids.forEach(d=>{const t=meta(d).track;cnt[t]=(cnt[t]||0)+1});
  const top=Object.keys(cnt).sort((x,y)=>cnt[y]-cnt[x]).slice(0,5);
  const first=ids.slice(0,3).map((d,i)=>`<li><b>Day ${i+1}</b><span>${esc(meta(d).title)}</span></li>`).join('');
  const note=len>=90&&lvl!=='beginner'?`<p class="ob-note">Everything is included. Foundations come last, as optional refreshers.</p>`:'';
  return {ids,html:`<div class="ob-vis ob-r" style="--d:200ms"><div class="ob-days" style="grid-template-columns:repeat(${len>=90?15:len>=60?12:10},1fr)" aria-hidden="true">${ids.map((d,k)=>`<i class="${k===0?'now':''}" style="--tc:var(--hue-${TC[meta(d).track]}-d);--d:${Math.round(k*(len>=90?11:16))}ms"></i>`).join('')}</div>
   <div class="ob-mix">${top.map(t=>`<span><i style="background:var(--hue-${TC[t]}-d)"></i>${esc(TRACKS[t].name)} <b>${cnt[t]}</b></span>`).join('')}</div>
   <ol class="ob-first">${first}</ol></div>`,note};
}
function obSlide(id){
  const sub=(t,h,p,d=60)=>`<div class="ob-eye ob-r" style="--d:${d}ms">${t}</div><h1 class="ob-r" style="--d:${d+80}ms">${h}</h1>${p?`<p class="ob-lead ob-r" style="--d:${d+180}ms">${p}</p>`:''}`;
  if(id==='welcome')return `<div class="ob-copy">${sub('Welcome','Ninety days to think like a&nbsp;designer.','One short lesson a day, from visual hierarchy to AI. Pick your level and pace and we build your path.')}
   <div class="ob-chips ob-r" style="--d:340ms"><span>30, 60 or 90 days</span><span>About 11 min a day</span><span>Free to start</span></div>
   <div class="ob-loop ob-r" style="--d:420ms"><div><b>1</b><span>Read<em>about 11 min</em></span></div><i></i><div><b>2</b><span>Quiz<em>6 of 8 to pass</em></span></div><i></i><div><b>3</b><span>Unlock<em>the next day</em></span></div></div></div>
   <div class="ob-vis ob-r" style="--d:200ms"><div class="ob-days" aria-hidden="true">${CUR.map((c,k)=>`<i class="${k===0?'now':''}" style="--tc:var(--hue-${TC[c.track]}-d);--d:${Math.round(k*11)}ms"></i>`).join('')}</div><div class="ob-cap"><span><i class="now"></i> Day 1, today</span><span>90 lessons · 10 tracks</span></div></div>`;
  if(id==='plan'){const lvd=(LEVELS.find(l=>l.k===OBCH.level)||{}).d||'Pick the one that sounds most like you.';
    return `<div class="ob-copy">${sub('Your plan','Where are you starting, and how fast?','One lesson a day. You can change this any time in Settings.')}</div>
   <div class="ob-plan"><div class="ob-grp ob-r" style="--d:200ms"><div class="ob-gl">Your level</div><div class="ob-tiles" role="radiogroup" aria-label="Your level">${LEVELS.map(l=>`<button type="button" class="ob-tile" role="radio" aria-checked="${OBCH.level===l.k}" data-lv="${l.k}">${LV_BARS(l.k)}<b>${l.n}</b><small>${l.s}</small></button>`).join('')}</div><p class="ob-hint" id="obhint">${lvd}</p></div>
   <div class="ob-grp ob-r" style="--d:340ms"><div class="ob-gl">How long do you want to take?</div><div class="ob-tiles" role="radiogroup" aria-label="Path length">${LEN_OPTS.map(o=>`<button type="button" class="ob-tile ob-len" role="radio" aria-checked="${OBCH.len===o.n}" data-len="${o.n}"><span class="ob-num">${o.n}<small>days</small></span><b>${o.t}</b><small data-hrs="${o.n}">${obHrs(o.n)}</small></button>`).join('')}</div></div></div>`}
  if(id==='path'){const pv=obPlanPreview(),lv=(LEVELS.find(l=>l.k===(OBCH.level||'beginner'))||LEVELS[0]).n;
    return `<div class="ob-copy">${sub('Your path','Your '+(OBCH.len||90)+'-day path is ready.',`A ${lv.toLowerCase()} path: ${pv.ids.length} lessons, about ${planHours(pv.ids)} hours.`)}${pv.note}</div>${pv.html}`}
  const sign=canSignIn();
  return `<div class="ob-copy">${sub('Before you start','Keep your progress with&nbsp;you.','Progress is saved on this device only, and browsers can clear it.')}</div>
   <div class="ob-keep"><div class="ob-kc ob-r" style="--d:240ms"><div class="ob-kic">${icon('star',22)}</div><h3>Sign in with Google</h3><p>Keep your streak, scores and notes on every device.</p>${sign?`<button class="ob-btn ob-pri" id="obsign">Sign in with Google</button>`:`<span class="ob-ok">${SYNC.user?'Signed in':'Not available right now'}</span>`}</div>
   <div class="ob-kc ob-r" style="--d:360ms"><div class="ob-kic">${icon('download',22)}</div><h3>Install the app</h3><p>Opens in one tap and works offline.</p>${isStandalone()?`<span class="ob-ok">Already installed</span>`:DEFER?`<button class="ob-btn" id="obinst">Install Atelier</button>`:isIOS()?`<span class="ob-tip">Tap Share, then <b>Add to Home Screen</b>.</span>`:`<span class="ob-tip">Use your browser menu, then Install app.</span>`}</div></div>`;
}
function applyPlanChoice(){
  if(!OBCH.level||!OBCH.len)return;
  S.plan={level:OBCH.level,len:OBCH.len,ids:buildPlan(OBCH.level,OBCH.len)};S.mu=Date.now();save();
}
function closeOnboard(){
  const o=document.getElementById('obx');if(o){o.classList.add('out');setTimeout(()=>o.remove(),380)}
  document.body.classList.remove('ovopen');clearInterval(OBT);clearTimeout(OBS);document.removeEventListener('keydown',OBK);
  S.onboarded=true;save();render(true);
}
const obNeeds=()=>OBQ[OBI]==='plan'&&!(OBCH.level&&OBCH.len);
function obNext(){
  if(OBI<0){obGo(0);return}
  if(obNeeds())return;
  const id=OBQ[OBI];
  if(id==='path'){applyPlanChoice();if(OBMODE==='path'){closeOnboard();toast('Your path is saved.');return}}
  if(OBI>=OBQ.length-1){closeOnboard();return}
  obGo(OBI+1);
}
function obGo(n){if(n<-1||n>=OBQ.length)return;clearTimeout(OBS);OBD=n>=OBI?1:-1;OBI=n;drawOb()}
function maybeOnboard(force,mode){const auto=!force;
  if(document.getElementById('obx'))return;
  if(!force&&(S.onboarded||Object.keys(S.days).length>0))return;
  OBMODE=mode||'full';OBQ=OBMODE==='path'?OB_PATH:OB_FULL;
  OBCH=OBMODE==='path'&&S.plan?{level:S.plan.level,len:S.plan.len}:{level:null,len:null};
  OBI=(OBMODE==='path'||auto)?0:-1;OBD=1;const o=document.createElement('div');o.id='obx';o.className='obx';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label',OBMODE==='path'?'Choose your path':'Welcome to Atelier');
  document.body.appendChild(o);document.body.classList.add('ovopen');drawOb();
  if(OBMODE==='full')OBT=setInterval(()=>{if(SYNC.user){closeOnboard();toast('Signed in. Your progress will sync.')}},800);
  OBK=e=>{if(e.key==='Escape')closeOnboard();else if(e.key==='ArrowRight'||e.key==='Enter'){if(e.target.closest&&e.target.closest('button')&&e.key==='Enter'&&!e.target.closest('#obnext'))return;obNext()}else if(e.key==='ArrowLeft'&&OBI>0)obGo(OBI-1)};
  document.addEventListener('keydown',OBK);
}
/* the logo's arch, four times, behind the splash and the onboarding. The element stays put between steps, so it glides and changes colour (css: .ob-bg) */
const OBBG='<i></i><i></i><i></i><i></i>';
function drawOb(){
  const root=document.getElementById('obx');if(!root)return;
  if(!root.firstChild)root.innerHTML=`<div class="ob-bg" aria-hidden="true">${OBBG}</div><div class="ob-host"></div>`;
  root.firstChild.dataset.s=OBI<0?'logo':OBI%4;const o=root.lastChild;const g=id=>document.getElementById(id);
  if(OBI<0){
    o.innerHTML=`<button class="ob-splash" id="obspl" aria-label="Continue"><div class="ob-mark">${obLogo()}</div><div class="ob-word" aria-label="Atelier">${'Atelier'.split('').map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('')}</div><div class="ob-sub">Design, daily</div></button>`;
    g('obspl').onclick=()=>obGo(0);OBS=setTimeout(()=>obGo(0),3400);return;
  }
  const id=OBQ[OBI],last=OBI===OBQ.length-1,N=OBQ.length;
  const nl=id==='welcome'?'Get started':id==='path'?(OBMODE==='path'?'Save my path':'Looks good'):last?'Start Day 1':'Next';
  o.innerHTML=`<div class="ob-shell"><header class="ob-head"><div class="ob-brand"><i><svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 19V12.5a6 6 0 0 1 12 0V19" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="12" cy="13.6" r="2.2" fill="#6b8cff"/></svg></i>Atelier</div>
   <div class="ob-prog" role="progressbar" aria-valuemin="1" aria-valuemax="${N}" aria-valuenow="${OBI+1}">${OBQ.map((_,i)=>`<i class="${i<OBI?'d':i===OBI?'c':''}"></i>`).join('')}</div>
   <button class="ob-skip" id="obskip">${OBMODE==='path'?'Cancel':'Skip intro'}</button></header>
   <div class="ob-main"><section class="ob-slide ${OBD>0?'fwd':'back'}" aria-live="polite">${obSlide(id)}</section></div>
   <footer class="ob-foot"><button class="ob-btn ob-ghost" id="obback" ${OBI===0?'disabled':''}>${icon('back',17)} Back</button><span class="ob-count">${OBI+1} / ${N}</span>
   <button class="ob-btn ob-pri" id="obnext" ${obNeeds()?'disabled':''}>${nl} ${icon('arrow',18)}</button></footer></div>`;
  g('obskip').onclick=closeOnboard;g('obback').onclick=()=>obGo(OBI-1);g('obnext').onclick=obNext;
  const sg=g('obsign');if(sg)sg.onclick=signIn;
  const ib=g('obinst');if(ib)ib.onclick=async()=>{if(DEFER){DEFER.prompt();try{await DEFER.userChoice}catch(e){}DEFER=null;drawOb()}};
  o.querySelectorAll('[data-lv],[data-len]').forEach(b=>b.onclick=()=>{
    if(b.dataset.lv){OBCH.level=b.dataset.lv;const h=g('obhint');if(h)h.textContent=LEVELS.find(l=>l.k===OBCH.level).d;o.querySelectorAll('[data-hrs]').forEach(e=>e.textContent=obHrs(+e.dataset.hrs))}else OBCH.len=+b.dataset.len;
    b.parentNode.querySelectorAll('[role=radio]').forEach(x=>x.setAttribute('aria-checked',x===b));g('obnext').disabled=obNeeds();g('obnext').focus({preventScroll:true})});
  if(!g('obnext').disabled)g('obnext').focus({preventScroll:true});
}

/* ---------- brand splash: plays on every open ---------- */
function showSplash(after){
  after=after||(()=>{});
  if(/[?&](still|nosplash)\b/.test(location.search)){after();return}
  const o=document.createElement('div');o.id='spx';o.className='obx';o.setAttribute('role','status');o.setAttribute('aria-label','Atelier is loading');
  o.innerHTML=`<div class="ob-bg" data-s="logo" aria-hidden="true">${OBBG}</div><button type="button" class="ob-splash" id="spxb" aria-label="Skip intro animation"><div class="ob-mark">${obLogo()}</div><div class="ob-word" aria-hidden="true">${'Atelier'.split('').map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('')}</div><div class="ob-sub">Design, daily</div></button>`;
  document.body.appendChild(o);document.body.classList.add('ovopen');
  let gone=false;const end=()=>{if(gone)return;gone=true;clearTimeout(t);o.classList.add('out');after();setTimeout(()=>{o.remove();if(!document.getElementById('obx')){document.body.classList.remove('ovopen');const m=$('#main');if(m)m.focus({preventScroll:true})}else{const n=document.getElementById('obnext');if(n)n.focus({preventScroll:true})}},420)};
  const reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const t=setTimeout(end,reduce?900:3300);
  o.onclick=end;
  document.addEventListener('keydown',function k(e){if(e.key==='Escape'||e.key==='Enter'||e.key===' '){document.removeEventListener('keydown',k);end()}});
}
/* ---------- card lessons (swipeable, one idea per card) ---------- */
const CARDS=window.DW_CARDS||{};
let CK=null,CKH=null;
const cdSave=()=>{try{sessionStorage.setItem('atelier.card.'+CK.n,CK.i)}catch(e){}};
function cdMock(id){
  const lines=n=>'<i></i>'.repeat(n);
  switch(id){
  case 'plansFlat':return `<div class="mk plans" aria-hidden="true">${'<div class="pl"><i></i><b></b><u></u></div>'.repeat(3)}</div>`;
  case 'plansLead':return `<div class="mk plans" aria-hidden="true"><div class="pl"><i></i><b></b><u></u></div><div class="pl lead"><em></em><i></i><b></b><u></u></div><div class="pl"><i></i><b></b><u></u></div></div>`;
  case 'textTight':return `<p class="mk tx tight">Readers skim, pause and jump back a line. Comfortable type makes each step easier.</p>`;
  case 'textRoomy':return `<p class="mk tx roomy">Readers skim, pause and jump back a line. Comfortable type makes each step easier.</p>`;
  case 'search':return `<div class="mk srch" id="cdsrch" aria-hidden="true"><div class="top"><i></i><i></i><i></i></div><div class="logo"></div><div class="box"></div><div class="btns"><i></i><i></i></div></div>`;
  case 'columns':return `<div class="mk cols" aria-hidden="true"><div><div class="blk wide">${lines(7)}</div><span>Edge to edge</span></div><div><div class="blk narrow">${[0,1,2].map(()=>`<div>${lines(7)}</div>`).join('')}</div><span>Newspaper columns</span></div></div>`;
  }return '';
}
function cdVis(v){
  if(!v)return '';
  if(v.type==='rank')return `<div class="v-rank">${v.rows.map((r,i)=>`<div style="--w:${r.w}%;--o:${[1,.55,.28][i]||.2}"><span>${esc(r.t)}</span><i></i></div>`).join('')}</div>`;
  if(v.type==='chips')return `<div class="v-chips">${v.items.map(t=>`<span>${cdWrap(t)}</span>`).join('')}</div>`;
  if(v.type==='tiles')return `<div class="v-tiles n${v.items.length}">${v.items.map(t=>`<div class="${t.on?'on':''}"><small>${esc(t.k)}</small><b>${cdWrap(t.v)}</b></div>`).join('')}</div>`;
  if(v.type==='pair')return `<div class="v-pair">${[v.a,v.b].map(g=>`<figure><div class="bars">${g.bars.map(b=>`<i class="${b.on?'on':''}" style="height:${b.h}%"></i>`).join('')}</div><figcaption>${esc(g.l)}</figcaption></figure>`).join('')}</div>`;
  if(v.type==='steps')return `<ol class="v-steps n${v.items.length}">${v.items.map((t,i)=>`<li><b>${i+1}</b><span>${cdWrap(t)}</span></li>`).join('')}</ol>`;
  if(v.type==='compare')return `<div class="v-cmp">${[v.a,v.b].map((g,i)=>`<div class="${i?'good':''}"><h4>${esc(g.l)}</h4><ul>${g.items.map(t=>`<li>${cdWrap(t)}</li>`).join('')}</ul></div>`).join('')}</div>`;
  if(v.type==='stat'){const it=v.items||[{big:v.big,label:v.label}];return `<div class="v-stat n${it.length}">${it.map(t=>`<div><b>${esc(t.big)}</b><span>${esc(t.label)}</span></div>`).join('')}</div>`}
  return '';
}
function realPanel(n){
  const L=CARDS[n];if(!L||!L.real)return '';const r=L.real;
  return `<aside class="panel real"><h3>${icon('star',15)} In real life</h3><span class="rl-h">${esc(r.h)}</span><p>${esc(r.p)}</p>${r.also?`<p class="muted sm">${esc(r.also)}</p>`:''}</aside>`;
}
const cdWhyBox=(c,pick,cls='')=>`<div class="cd-why ${pick===c.right?'ok':'no'}${cls}" role="status"><span class="cd-wi">${icon(pick===c.right?'check':'close',16)}</span><p>${pick===c.right?'':'Not this one. '}${cdWhy(c.why)}</p></div>`;
/* answering a "Your call" card: update it in place (no rebuild), so option colours animate, the explanation fades in
   and the question glides to its new place instead of jumping */
function cdPick(card,j){
  const c=CARDS[CK.n].cards[j],pick=CK.pick[j],cp=card.querySelector('.cd-copy'),y0=cp?cp.getBoundingClientRect().top:0;
  card.querySelectorAll('.cd-opt').forEach((b,k)=>{b.classList.add(k===c.right?'ok':k===pick?'no':'dim');b.disabled=true});
  const hint=card.querySelector('.cd-hint');if(hint)hint.outerHTML=cdWhyBox(c,pick,' cd-in');
  if(cp&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const dy=y0-cp.getBoundingClientRect().top;
    if(Math.abs(dy)>1){cp.style.transition='none';cp.style.transform=`translateY(${dy}px)`;cp.getBoundingClientRect();
      cp.style.transition='transform .35s cubic-bezier(.2,.7,.2,1)';cp.style.transform='';cp.addEventListener('transitionend',()=>{cp.style.transition=''},{once:true})}}
}
const cdWhy=t=>{const m=/^([ABC])\.\s+(.*)$/.exec(t);return m?`<strong>${m[1]} is right.</strong> ${esc(m[2])}`:esc(t)};
const cdWrap=t=>esc(t).replace(/\./g,'.<wbr>');
const cdNum=i=>String(i+1).padStart(2,'0');
function cdThemes(L){let k=0;return L.cards.map(c=>c.k==='hook'||c.k==='done'?'tc':c.k==='real'?'sun':c.k==='try'?'deep':['cream','deep','mint'][k++%3])}
function cdInner(i){
  const n=CK.n,L=CARDS[n],c=L.cards[i],m=meta(n),st=D(n),pick=CK.pick[i],num=`<span class="cd-num" aria-hidden="true">${cdNum(i)}</span>`;
  if(c.k==='hook')return `${num}<div class="cd-art" aria-hidden="true">${art(n,m.track)}</div><div class="cd-top"><span class="cd-tag">Day ${dayNo(n)} · ${esc(TRACKS[m.track].name)}</span></div>
    <div class="cd-copy lift"><h1>${esc(c.h)}</h1><p class="lead">${esc(c.p)}</p></div>
    <div class="cd-gain"><div class="cd-gl">In ${L.mins} minutes you will</div><ul>${c.gain.map(g=>`<li>${icon('check',18)}<span>${esc(g)}</span></li>`).join('')}</ul></div>`;
  if(c.k==='idea')return `${num}<div class="cd-top"><span class="cd-eye"><i class="dot"></i>Key idea</span></div><div class="cd-vis">${cdVis(c.v)}</div><div class="cd-copy"><h1>${esc(c.h)}</h1><p class="lead">${esc(c.p)}</p></div>`;
  if(c.k==='guess'){const done=pick!==undefined;
    return `${num}<div class="cd-top"><span class="cd-eye"><i class="dot"></i>Your call</span></div>
      <div class="cd-opts n${c.opts.length}" role="group" aria-label="Choose one">${c.opts.map((o,j)=>`<button type="button" class="cd-opt ${done?(j===c.right?'ok':(j===pick?'no':'dim')):''}" data-pick="${j}" ${done?'disabled':''} aria-label="Option ${esc(o.t)}${o.text?': '+esc(o.text):''}"><span class="cd-ol">${esc(o.t)}</span>${o.text?`<span class="cd-ot">${cdWrap(o.text)}</span>`:cdMock(o.mock)}</button>`).join('')}</div>
      <div class="cd-copy"><h1>${esc(c.h)}</h1>${done?cdWhyBox(c,pick):'<p class="lead cd-hint">Tap one.</p>'}</div>`}
  if(c.k==='real'){const r=L.real;
    return `${num}<div class="cd-top"><span class="cd-tag">${icon('star',14)} In real life</span></div><div class="cd-vis">${r.v?cdVis(r.v):cdMock(r.mock)}${r.mock==='search'?`<button type="button" class="btn ghost sm" id="cdsq" aria-pressed="false">Squint at it</button>`:''}</div>
      <div class="cd-copy"><h1>${esc(r.h)}</h1><p class="lead">${esc(r.p)}</p>${r.also?`<p class="cd-also">${esc(r.also)}</p>`:''}</div>`}
  if(c.k==='try')return `${num}<div class="cd-top"><span class="cd-eye"><i class="dot"></i>Try it · 10 min</span></div><div class="cd-copy"><h1>${esc(c.h)}</h1><p class="lead">${esc(c.p)}</p></div><div class="cd-vis"><label class="cd-nl" for="cdnote">Your notes</label><textarea id="cdnote" rows="4" placeholder="Jot down what you notice (saved on this device)">${esc(st.note||'')}</textarea></div>`;
  const hasNotes=!!(CONTENT[n].extras&&CONTENT[n].extras.notes);
  return `<div class="cd-art" aria-hidden="true">${art(n,m.track)}</div><div class="cd-top"><span class="cd-tag ok">${icon('check',14)} ${st.read?'Marked as read':'Lesson done'}</span></div>
    <div class="cd-copy lift"><h1>Lesson done.</h1><ul class="cd-take">${c.takeaways.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div>
    <div class="cd-end"><a class="btn acc full" href="#/quiz/${n}">${passed(n)?'Retake quiz':'Take the quiz'} ${icon('arrow',18)}</a>${hasNotes?`<a class="btn ghost full" href="#/notes/${n}">${icon('notes',17)} Revision notes</a>`:''}<a class="cd-link" href="#/day/${n}/full">Read the full article</a></div>`;
}
const cdEl=id=>document.getElementById(id);
function cdLayout(){
  const st=cdEl('cdstage'),tr=cdEl('cdtrack');if(!st||!tr||!CK)return;
  const c=tr.children[0];if(!c)return;const cw=c.offsetWidth,gap=parseFloat(getComputedStyle(tr).columnGap)||0;
  tr.style.setProperty('--tx',(st.clientWidth/2-cw/2-CK.i*(cw+gap))+'px');
}
function cdUpdate(){
  const o=cdEl('cdx');if(!o||!CK)return;const n=CK.n,L=CARDS[n],N=L.cards.length,i=CK.i,st=D(n);
  if(L.cards[i].k==='done'&&!st.read){st.read=true;st.u=Date.now();touchStreak();save();cdEl('cdtrack').children[i].innerHTML=cdInner(i)}
  [...cdEl('cdtrack').children].forEach((el,j)=>{const d=Math.abs(j-i);el.classList.toggle('act',d===0);el.classList.toggle('near',d===1);el.classList.toggle('far',d>1);
    if(d===0){el.removeAttribute('inert');el.removeAttribute('aria-hidden')}else{el.setAttribute('inert','');el.setAttribute('aria-hidden','true')}});
  [...cdEl('cdprog').children].forEach((el,j)=>el.className=j<i?'d':j===i?'c':'');
  cdEl('cdprog').setAttribute('aria-valuenow',i+1);
  cdEl('cdcount').textContent=(i+1)+' / '+N;cdEl('cdback').disabled=i===0;
  const nx=cdEl('cdnext');nx.hidden=i===N-1;cdEl('cdsp').hidden=i!==N-1;nx.firstChild.nodeValue=(L.cards[i].k==='hook'?'Start':'Next')+' ';
  cdLayout();
}
function cdGo(i){const N=CARDS[CK.n].cards.length;if(i<0||i>=N||i===CK.i)return;CK.i=i;cdSave();cdUpdate();const nx=cdEl('cdnext');if(nx&&!nx.hidden)nx.focus({preventScroll:true})}
function unmountCards(){
  const o=cdEl('cdx');if(o)o.remove();
  if(CKH){document.removeEventListener('keydown',CKH);window.removeEventListener('resize',CKH.r);CKH=null}
  document.body.classList.remove('ovopen','cdopen');
}
function mountCards(n){
  let i=0;try{i=+sessionStorage.getItem('atelier.card.'+n)||0}catch(e){}
  const L=CARDS[n],N=L.cards.length;
  if(!CK||CK.n!==n)CK={n,i:Math.min(i,N-1),pick:{}};
  {const mc=/[?&]card=(\d+)/.exec(location.search),mp=/[?&]pick=(\d)/.exec(location.search);if(mc){CK.i=Math.min(+mc[1],N-1);if(mp)CK.pick[CK.i]=+mp[1]}}
  const th=cdThemes(L);
  const o=document.createElement('div');o.id='cdx';o.className='cdx';o.setAttribute('role','region');o.setAttribute('aria-roledescription','carousel');o.setAttribute('aria-label','Lesson cards');
  o.setAttribute('style',tcv(meta(n).track));
  o.innerHTML=`<header class="cd-top2"><button type="button" class="cd-x" id="cdclose" aria-label="Back to the path">${icon('close',20)}</button>
    <div class="cd-prog" id="cdprog" role="progressbar" aria-label="Lesson progress" aria-valuemin="1" aria-valuemax="${N}" aria-valuenow="${CK.i+1}">${L.cards.map(()=>'<i></i>').join('')}</div>
    <a class="cd-full" href="#/day/${n}/full" aria-label="Read the full article" title="Read the full article">${icon('book',18)}<span>Full article</span></a></header>
   <div class="cd-stage" id="cdstage"><div class="cd-track" id="cdtrack" aria-live="polite">${L.cards.map((_,j)=>`<article class="cd-card t-${th[j]} k-${L.cards[j].k}" data-i="${j}" role="group" aria-roledescription="slide" aria-label="Card ${j+1} of ${N}">${cdInner(j)}</article>`).join('')}</div></div>
   <footer class="cd-foot"><button type="button" class="btn ghost" id="cdback">${icon('back',17)} Back</button><span class="cd-count" id="cdcount"></span>
   <button type="button" class="btn acc" id="cdnext">Next ${icon('arrow',18)}</button><span class="cd-sp" id="cdsp" hidden></span></footer>`;
  document.body.appendChild(o);document.body.classList.add('ovopen','cdopen');
  cdEl('cdclose').onclick=()=>{location.hash='#/path'};cdEl('cdback').onclick=()=>cdGo(CK.i-1);cdEl('cdnext').onclick=()=>cdGo(CK.i+1);
  const tr=cdEl('cdtrack'),stg=cdEl('cdstage');
  stg.addEventListener('click',e=>{
    if(CK.moved)return;
    const card=e.target.closest('.cd-card');
    if(!card){const r=tr.children[CK.i].getBoundingClientRect();if(e.clientX>r.right)cdGo(CK.i+1);else if(e.clientX<r.left)cdGo(CK.i-1);return}
    const j=+card.dataset.i;
    if(j!==CK.i){e.preventDefault();cdGo(j);return}
    const pk=e.target.closest('[data-pick]');
    if(pk){CK.pick[j]=+pk.dataset.pick;cdPick(card,j);return}
    const sq=e.target.closest('#cdsq');
    if(sq){const on=cdEl('cdsrch').classList.toggle('sq');sq.setAttribute('aria-pressed',on);sq.textContent=on?'Look clearly':'Squint at it'}
  });
  tr.addEventListener('input',e=>{if(e.target.id==='cdnote'){const s=D(CK.n);s.note=e.target.value;s.u=Date.now();save()}});
  /* drag / swipe */
  let x0=0,t0=0,drag=false,down=false;
  stg.addEventListener('pointerdown',e=>{if(e.button>0||e.target.closest('textarea,input'))return;down=true;drag=false;x0=e.clientX;t0=Date.now()});
  stg.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-x0;
    if(!drag&&Math.abs(dx)>10){drag=true;CK.moved=true;tr.classList.add('drag');try{stg.setPointerCapture(e.pointerId)}catch(_){}}
    if(drag){const edge=(CK.i===0&&dx>0)||(CK.i===N-1&&dx<0);tr.style.setProperty('--dx',(edge?dx*.3:dx)+'px')}});
  const end=e=>{if(!down)return;down=false;const dx=e.clientX-x0,v=dx/Math.max(1,Date.now()-t0);
    if(drag){tr.classList.remove('drag');tr.style.setProperty('--dx','0px');if(dx<-60||v<-.5)cdGo(CK.i+1);else if(dx>60||v>.5)cdGo(CK.i-1);setTimeout(()=>{CK.moved=false},60)}drag=false};
  stg.addEventListener('pointerup',end);stg.addEventListener('pointercancel',end);
  CKH=e=>{if(e.target.closest&&e.target.closest('textarea,input'))return;if(e.key==='ArrowRight')cdGo(CK.i+1);else if(e.key==='ArrowLeft')cdGo(CK.i-1);else if(e.key==='Escape')location.hash='#/path'};
  CKH.r=()=>cdLayout();
  document.addEventListener('keydown',CKH);window.addEventListener('resize',CKH.r);
  cdUpdate();requestAnimationFrame(cdLayout);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(cdLayout);
  const nx=cdEl('cdnext');if(nx&&!nx.hidden)nx.focus({preventScroll:true});
}

/* ---------- router ---------- */
function render(keepScroll){
  const route=(location.hash.replace(/^#\/?/,'')||'').split('/');
  const y=window.scrollY;let html,after;unmountCards();
  switch(route[0]){
    case 'path':html=vPath();break;
    case 'week':html=vWeek(+route[1]);break;
    case 'day':html=vDay(route[1]);after=()=>afterDay(+route[1]);break;
    case 'notes':if(route[1]){html=vNotes(route[1]);after=()=>afterNotes(route[1])}else html=vNotesIndex();break;
    case 'quiz':html=vQuiz(route[1]);after=afterQuiz;break;
    case 'review':html=vReview();after=afterQuiz;break;
    case 'compass':html=vCompass();break;
    case 'glossary':html=vGlossary();after=afterGlossary;break;
    case 'settings':html=vSettings();after=afterSettings;break;
    case 'more':html=vMore();break;
    default:if(PROTO==='a'){html=vToday();after=afterToday}else html=vHome();
  }
  if(route[0]!=='quiz'&&route[0]!=='review')Q=null;
  const main=$('#main');main.innerHTML=html;
  if(!keepScroll){main.style.animation='none';void main.offsetWidth;main.style.animation=''}
  renderNav(route);if(after)after();bindNudges();liveScenes(main);alignLists(main);
  if(route[0]==='day'&&CARDS[+route[1]]&&route[2]!=='full'&&CONTENT[+route[1]]&&unlocked(+route[1]))mountCards(+route[1]);
  if(keepScroll)window.scrollTo(0,y);
}
window.addEventListener('hashchange',()=>{render();if(!/^#\/week\//.test(location.hash))window.scrollTo({top:0,behavior:'instant'});$('#main').focus({preventScroll:true})});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-pathchange]');if(b){e.preventDefault();maybeOnboard(true,'path')}});
theme();{const m=/[?&]theme=(light|dark)/.exec(location.search);if(m)document.documentElement.setAttribute('data-theme',m[1])}render();syncInit();showSplash(()=>maybeOnboard());{const m=/[?&]ob=(\d)/.exec(location.search);if(m&&document.getElementById('obx'))obGo(+m[1])}
if('serviceWorker' in navigator&&location.protocol.startsWith('http')&&!/nosw/.test(location.search)){let had=!!navigator.serviceWorker.controller,rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!rl){rl=true;location.reload()}had=true});navigator.serviceWorker.register('sw.js').then(r=>{r.update();document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update()})}).catch(()=>{})}
})();
