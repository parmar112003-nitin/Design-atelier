/* Inkblue docs. Reads live tokens so documentation cannot drift from the library. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
const SPRITE='inkblue/icons.svg';

/* icon shorthand: <i data-i="search" data-c="ib-icon--sm"></i> → inline svg */
function icons(r=document){$$('i[data-i]',r).forEach(e=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('class','ib-icon'+(e.dataset.c?' '+e.dataset.c:''));s.setAttribute('aria-hidden','true');
  const u=document.createElementNS('http://www.w3.org/2000/svg','use');u.setAttribute('href',SPRITE+'#'+e.dataset.i);s.appendChild(u);e.replaceWith(s)})}
icons();

/* colour helpers (canvas resolves any CSS colour, including color-mix) */
const cv=document.createElement('canvas');cv.width=cv.height=1;const cx=cv.getContext('2d',{willReadFrequently:true});
function rgb(c){cx.clearRect(0,0,1,1);cx.fillStyle='#000';cx.fillStyle=c;cx.fillRect(0,0,1,1);return [...cx.getImageData(0,0,1,1).data].slice(0,3)}
const hex=c=>'#'+rgb(c).map(x=>x.toString(16).padStart(2,'0')).join('');
function lum(a){a=a.map(x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]}
const ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
function tokc(t){const e=document.createElement('i');e.style.cssText='position:absolute;visibility:hidden;color:var(--ib-'+t+')';document.body.appendChild(e);const c=getComputedStyle(e).color;e.remove();return rgb(c)}
const tokv=t=>getComputedStyle(root).getPropertyValue('--ib-'+t).trim();

/* theme */
let theme=(/[?&]theme=(\w+)/.exec(location.search)||[])[1]||'light';
function setTheme(t){theme=t;root.setAttribute('data-theme',t);$$('.ds-theme button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t));$$('[data-follow-theme]').forEach(e=>e.setAttribute('data-theme',t));
  requestAnimationFrame(paint)}
$$('.ds-theme button').forEach(b=>b.onclick=()=>setTheme(b.dataset.t));

/* section headers + side index */
const secs=$$('.ds-sec');let n=0,lastG='',navHtml='';
secs.forEach(s=>{const g=s.dataset.group,t=s.dataset.title,num=String(++n).padStart(2,'0');
  s.insertAdjacentHTML('afterbegin',`<header><b>${num}</b><h2 class="ib-h1">${t}</h2>${s.dataset.tag?`<span class="ib-badge ib-badge--primary">${s.dataset.tag}</span>`:''}</header>`);
  if(g!==lastG){navHtml+=`<div class="ib-sidebar__group">${g}</div>`;lastG=g}
  navHtml+=`<a href="#${s.id}"><b>${num}</b>${t}</a>`});
$('#dsnav').innerHTML=navHtml;
const links=$$('#dsnav a');
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){links.forEach(l=>{const on=l.getAttribute('href')==='#'+e.target.id;on?l.setAttribute('aria-current','page'):l.removeAttribute('aria-current');if(on)l.scrollIntoView({block:'nearest'})})}}),{rootMargin:'-15% 0px -75% 0px'});
secs.forEach(s=>spy.observe(s));
const ds=$('.ds');$('.ds-menu-btn').onclick=()=>ds.classList.toggle('open');
links.forEach(l=>l.addEventListener('click',()=>ds.classList.remove('open')));

/* code view for every demo */
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function pretty(html){
  html=html.replace(/<svg class="(ib-icon[^"]*)"[^>]*><use href="([^"]*)"><\/use><\/svg>/g,'<svg class="$1"><use href="$2"/></svg>')
    .replace(/ style="--n:[^"]*--cols:[^"]*"/g,'').replace(/ style="max-width:(\d+)px;--n:[^"]*--cols:[^"]*"/g,' style="max-width:$1px"').replace(/ data-ds-x="[^"]*"/g,'').replace(/ style=""/g,'').replace(/ aria-hidden="true"/g,'');
  html=html.replace(/(<\/(?:span|button|a|div|label|p|li|ul|ol|h\d|svg|select|textarea|table|tr|td|th|thead|tbody|nav|form|details|summary|dialog|i)>|<(?:input|hr|br)[^>]*>|<use[^>]*\/>)(?=<)/g,'$1\n');
  const lines=html.split('\n').map(l=>l.replace(/\s+$/,'')).filter((l,i,a)=>l.trim()||(i&&i<a.length-1));
  const ind=Math.min(...lines.filter(l=>l.trim()).map(l=>l.match(/^ */)[0].length));
  return lines.map(l=>l.slice(ind)).join('\n').trim()}
function codeViews(){$$('.ds-demo').forEach(d=>{if(d.querySelector('.ds-code'))return;const st=d.querySelector('.ds-stage');if(!st||d.hasAttribute('data-nocode'))return;
  const clone=st.cloneNode(true);$$('[data-ds-skip]',clone).forEach(x=>x.remove());
  const code=pretty(clone.innerHTML);
  const det=document.createElement('details');det.className='ds-code';
  det.innerHTML=`<summary><svg class="ib-icon ib-icon--sm"><use href="${SPRITE}#chevron-right"/></svg>HTML<button class="ib-btn ib-btn--quiet ib-btn--sm ds-copy" type="button">Copy</button></summary><pre><code></code></pre>`;
  det.querySelector('code').textContent=code;
  det.querySelector('.ds-copy').onclick=e=>{e.preventDefault();navigator.clipboard&&navigator.clipboard.writeText(code);e.target.textContent='Copied';setTimeout(()=>e.target.textContent='Copy',1200)};
  d.appendChild(det)})}

/* swatches: data-sw="token|Name|use;..." */
function swatches(){$$('[data-sw]').forEach(g=>{g.innerHTML=g.dataset.sw.split(';').map(x=>{const [tok,name,use]=x.split('|');
  return `<div class="ds-sw"><i style="background:var(--ib-${tok})"></i><div><b>${name}</b><code>--ib-${tok} · ${hex('rgb('+tokc(tok).join(',')+')')}</code><p>${use}</p></div></div>`}).join('')})}

const PRIM={neutral:[['0','#ffffff'],['50','#f5f5f6'],['100','#e9e9ec'],['200','#dedee3'],['300','#c4c4cc'],['500','#66666f'],['700','#32323e'],['800','#1b1b23'],['900','#15151b'],['950','#09090c']],
  blue:[['300','#9db4ff'],['400','#6b8cff'],['500','#2457f5'],['700','#1a3fb8']],green:[['400','#4cc38a'],['500','#0f6d42']],red:[['400','#ff7a6b'],['500','#c0392b']],amber:[['400','#f2b33d'],['500','#8a5200']]};
function prims(){const el=$('#prims');if(!el||el.dataset.done)return;el.dataset.done=1;
  el.innerHTML=Object.entries(PRIM).map(([k,v])=>`<div><p class="ds-lbl">${k}</p><div class="ds-prim">${v.map(([s,h])=>`<span style="background:var(--ib-${k}-${s});color:${lum(rgb(h))>.35?'#0a0a0c':'#fff'}">${s}</span>`).join('')}</div></div>`).join('')}

/* contrast */
function ratios(){const el=$('#ratios');if(!el)return;
  const P=[['text','bg','Body text on page',4.5],['text','raised','Body text on card',4.5],['text-2','bg','Secondary text on page',4.5],['text-2','raised','Secondary text on card',4.5],['on-primary','primary','Label on primary button',4.5],['primary','bg','Primary icon or link on page',3],['primary','primary-soft','Badge text on soft primary',4.5],['success','success-soft','Success badge',4.5],['warning','warning-soft','Warning badge',4.5],['danger','danger-soft','Danger badge',4.5],['text-3','raised','Placeholder (hint only)',3]];
  el.innerHTML=P.map(([f,b,nm,need])=>{const r=ratio(tokc(f),tokc(b)),ok=r>=need;return `<div class="ds-ratio"><span class="pv" style="background:var(--ib-${b});color:var(--ib-${f})">Aa</span><span>${nm}<small>--ib-${f} on --ib-${b}</small></span><b class="${ok?'ok':'no'}">${r.toFixed(1)}:1 ${ok?'✓':'✕'}</b></div>`}).join('')}

/* token table */
const TOK=[['bg','Page canvas'],['surface','Default container'],['raised','Cards, rows, inputs'],['sunk','Inset tracks, hover fills'],['text','Primary text'],['text-2','Secondary text, inactive icons'],['text-3','Placeholder, hints'],['border','Hairline border'],['border-soft','Dividers inside a container'],['border-strong','Hovered control border'],['primary','Main action, current, progress'],['on-primary','Content on primary'],['primary-hover','Derived · hover'],['primary-deep','Derived · button lip'],['primary-soft','Derived · tinted fill'],['hue-coral','Topic hue'],['hue-amber','Topic hue'],['hue-gold','Topic hue'],['hue-lime','Topic hue'],['hue-green','Topic hue'],['hue-cyan','Topic hue'],['hue-blue','Topic hue'],['hue-violet','Topic hue'],['hue-pink','Topic hue'],['hue-clay','Topic hue'],['art-coral','Picture shape'],['art-amber','Picture shape'],['art-gold','Picture shape'],['art-lime','Picture shape'],['art-green','Picture shape'],['art-cyan','Picture shape'],['art-blue','Picture shape'],['art-violet','Picture shape'],['art-pink','Picture shape'],['art-clay','Picture shape'],['panel-indigo','Picture panel'],['panel-violet','Picture panel'],['panel-teal','Picture panel'],['panel-navy','Picture panel'],['panel-plum','Picture panel'],['panel-forest','Picture panel'],['on-hue','Text on a hue'],['success','Positive status'],['success-soft','Derived'],['warning','Caution status'],['warning-soft','Derived'],['danger','Error, destructive'],['danger-soft','Derived'],['hover-border','Derived · neutral hover border'],['e1','Elevation 1 (cards)'],['e2','Elevation 2 (menus, toasts)'],['e3','Elevation 3 (dialogs)'],['ring','Focus ring']];
function tokens(){const tb=$('#tokTable tbody');if(!tb)return;
  tb.innerHTML=TOK.map(([t,role])=>{const raw=tokv(t),isC=!/shadow|px/.test(raw)&&!/^0 /.test(raw);let val=raw;
    if(isC){try{val=hex(tokc(t).length?'rgb('+tokc(t).join(',')+')':'')}catch(e){}}
    return `<tr><td><code>--ib-${t}</code></td><td style="white-space:nowrap">${isC?`<i style="display:inline-block;width:14px;height:14px;border-radius:4px;vertical-align:-2px;margin-right:8px;border:1px solid var(--ib-border);background:var(--ib-${t})"></i>`:''}<code>${isC?val:(val.length>42?val.slice(0,42)+'…':val)}</code></td><td>${role}</td><td><button class="ib-btn ib-btn--quiet ib-btn--sm" data-c="var(--ib-${t})">Copy</button></td></tr>`}).join('');
  $$('[data-c]',tb).forEach(b=>b.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(b.dataset.c);b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1200)})}

/* light vs dark map: reads each token under both themes */
function themeMap(){const tb=$('#themeMap tbody');if(!tb||tb.dataset.done)return;tb.dataset.done=1;
  const mk=t=>{const d=document.createElement('div');d.setAttribute('data-theme',t);d.style.cssText='position:absolute;visibility:hidden;pointer-events:none';document.body.appendChild(d);return d};
  const L=mk('light'),D=mk('dark');
  const val=(el,t)=>{el.style.color='var(--ib-'+t+')';const c=getComputedStyle(el).color;el.style.color='';return c};
  const names=TOK.filter(([t])=>!/^(e1|e2|e3|ring|hover-border)$/.test(t));
  tb.innerHTML=names.map(([t,role])=>{const a=val(L,t),b=val(D,t),h=c=>{try{return hex(c)}catch(e){return c}};
    const cell=(c,th)=>`<td style="white-space:nowrap"><i style="display:inline-block;width:18px;height:18px;border-radius:5px;vertical-align:-4px;margin-right:8px;border:1px solid ${th==='dark'?'#32323e':'#dedee3'};background:${c}"></i><code>${h(c)}</code></td>`;
    return `<tr><td><code>--ib-${t}</code></td><td>${role}</td>${cell(a,'light')}${cell(b,'dark')}</tr>`}).join('');
  L.remove();D.remove()}
/* icon grid */
const NAMES=JSON.parse($('#iconNames').textContent);
$('#iconGrid').innerHTML=NAMES.map(k=>`<button class="ds-ic" type="button" data-n="${k}" title="Copy name"><svg class="ib-icon"><use href="${SPRITE}#${k}"/></svg>${k}</button>`).join('');
$$('#iconGrid .ds-ic').forEach(b=>b.onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(b.dataset.n);const t=b.lastChild;const o=t.textContent;t.textContent='copied';setTimeout(()=>t.textContent=o,900)});

/* motion demo */
$$('[data-motion]').forEach(t=>{const run=()=>{t.classList.remove('go');void t.offsetWidth;t.style.setProperty('--w',(t.clientWidth-44)+'px');t.firstElementChild.style.transition='transform '+t.dataset.d+' '+t.dataset.e;t.classList.add('go');setTimeout(()=>t.classList.remove('go'),1400)};t.onclick=run;t.tabIndex=0;t.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')run()}});

/* interactive demos */
$$('.ib-segmented').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',g).forEach(x=>{x.removeAttribute('aria-pressed');x.removeAttribute('aria-selected')});b.setAttribute(g.dataset.attr||'aria-pressed','true')}));
$$('.ib-tabs').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',g).forEach(x=>x.setAttribute('aria-selected','false'));b.setAttribute('aria-selected','true')}));
$$('.ib-pages').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button[data-p]');if(!b)return;$$('button[data-p]',g).forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','page')}));
$$('.ib-tag button').forEach(b=>b.onclick=()=>b.parentElement.remove());
$$('.ib-sidebar a[href="#"],.ib-navbar a[href="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const p=a.closest('.ib-sidebar,.ib-navbar__links');if(!p)return;$$('a',p).forEach(x=>x.removeAttribute('aria-current'));a.setAttribute('aria-current','page')}));
$$('[data-load]').forEach(b=>b.onclick=()=>{b.classList.add('is-loading');setTimeout(()=>b.classList.remove('is-loading'),1600)});
$$('[data-toast]').forEach(b=>b.onclick=()=>{const t=$(b.dataset.toast);t.hidden=false;clearTimeout(t._t);t._t=setTimeout(()=>t.hidden=true,2600)});
$$('[data-undo]').forEach(b=>b.onclick=()=>b.closest('.ib-toast').hidden=true);
$$('[data-open]').forEach(b=>b.onclick=()=>$(b.dataset.open).showModal());
$$('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$$('.ib-progress[data-anim]').forEach(p=>{const bar=p.firstElementChild;let v=30;setInterval(()=>{v=v>=100?10:v+18;bar.style.setProperty('--v',v+'%')},1400)});

/* live rebrand */
const BR=[['Blue','#2457f5','#6b8cff'],['Violet','#6a3df0','#a58bff'],['Teal','#007f73','#3ed1c0'],['Magenta','#c21d6b','#ff6fae'],['Orange','#d4530a','#ff9552']];
const rb=$('#rebrand');
if(rb){rb.innerHTML=BR.map((b,i)=>`<button type="button" class="ds-sw-btn" data-i="${i}" aria-label="${b[0]}" title="${b[0]}" style="--l:${b[1]};--d:${b[2]}"></button>`).join('');
  const st=document.createElement('style');st.textContent='.ds-sw-btn{width:44px;height:44px;border-radius:50%;border:3px solid var(--ib-surface);box-shadow:0 0 0 1.5px var(--ib-border);background:var(--l);cursor:pointer;transition:transform var(--ib-dur) var(--ib-ease-spring)}[data-theme=dark] .ds-sw-btn{background:var(--d)}.ds-sw-btn:hover{transform:scale(1.1)}.ds-sw-btn[aria-pressed=true]{box-shadow:0 0 0 2.5px var(--ib-text)}.ds-sw-btn:focus-visible{outline:none;box-shadow:var(--ib-ring)}';document.head.appendChild(st);
  let cur=0;const apply=()=>{const t=$('#rebrandStage'),c=BR[cur][theme==='dark'?2:1];t.style.setProperty('--ib-primary',c);t.style.setProperty('--ib-on-primary',lum(rgb(c))>.4?'#05102e':'#ffffff');$$('.ds-sw-btn',rb).forEach((x,i)=>x.setAttribute('aria-pressed',i===cur));$('#rebrandCode').textContent=`:root{ --ib-primary:${c}; --ib-on-primary:${lum(rgb(c))>.4?'#05102e':'#ffffff'}; }`};
  rb.onclick=e=>{const b=e.target.closest('button');if(b){cur=+b.dataset.i;apply()}};window.__rebrand=apply;apply()}

function paint(){swatches();prims();ratios();tokens();themeMap();window.__rebrand&&window.__rebrand()}
setTheme(theme);
codeViews();

/* story carousel demo: the browser scrolls, this keeps the dots and play button in step */
$$('.ib-carousel').forEach(c=>{const t=$('.ib-carousel__track',c),d=$('.ib-carousel__dots',c),p=$('.ib-carousel__play',c),n=t.children.length,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let at=-1,mode;
  const I={play:['Pause stories','<path d="M5.3 3.5h3.4a1.3 1.3 0 0 1 1.3 1.3v14.4a1.3 1.3 0 0 1-1.3 1.3H5.3A1.3 1.3 0 0 1 4 19.2V4.8a1.3 1.3 0 0 1 1.3-1.3zM15.3 3.5h3.4A1.3 1.3 0 0 1 20 4.8v14.4a1.3 1.3 0 0 1-1.3 1.3h-3.4a1.3 1.3 0 0 1-1.3-1.3V4.8a1.3 1.3 0 0 1 1.3-1.3z" fill="currentColor"/>'],stop:['Play stories','<path d="M8 5.6v12.8c0 .9 1 1.4 1.7.9l9-6.4c.6-.4.6-1.4 0-1.8l-9-6.4C9 4.2 8 4.7 8 5.6z" fill="currentColor"/>']};
  const set=m=>{mode=m;c.classList.toggle('is-playing',m==='play');p.setAttribute('aria-label',I[m][0]);p.innerHTML=`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${I[m][1]}</svg>`};
  const go=i=>t.scrollTo({left:t.children[Math.max(0,Math.min(n-1,i))].offsetLeft-t.children[0].offsetLeft,behavior:calm?'auto':'smooth'});
  d.innerHTML=[...t.children].map((s,i)=>`<button type="button" aria-label="Story ${i+1}"><i><b></b></i></button>`).join('');
  const sync=()=>{const w=t.children[1].offsetLeft-t.children[0].offsetLeft,end=t.scrollLeft>2&&t.scrollLeft>=t.scrollWidth-t.clientWidth-2,i=end?n-1:Math.round(t.scrollLeft/w);if(i===at)return;at=i;[...d.children].forEach((b,k)=>k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))};
  t.addEventListener('scroll',sync,{passive:true});d.addEventListener('animationend',()=>{if(mode!=='play')return;if(at===n-1){t.classList.add('is-fading');setTimeout(()=>{t.classList.remove('is-fading');if(mode==='play'){t.scrollLeft=0;sync()}},280);return}const f=at;go(f+1);setTimeout(()=>{if(mode==='play'&&at===f){t.scrollLeft=t.children[f+1].offsetLeft-t.children[0].offsetLeft;sync()}},900)});
  p.onclick=()=>set(mode==='play'?'stop':'play');d.onclick=e=>{const b=e.target.closest('button');if(b){set('stop');go([...d.children].indexOf(b))}};
  t.addEventListener('touchmove',()=>set('stop'),{passive:true});
  t.onkeydown=e=>{const s={ArrowRight:1,ArrowLeft:-1}[e.key];if(s){e.preventDefault();set('stop');const k=t.children[at+s];go(at+s);if(k)k.focus({preventScroll:true})}};
  $$('.ib-story',t).forEach(a=>a.addEventListener('click',e=>e.preventDefault()));set('stop');sync()});
})();
