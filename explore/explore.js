const app = document.getElementById("app");
const q = new URLSearchParams(location.search);
let theme = q.get("theme")==="light"?"light":"dark";
let dev = q.get("dev")==="phone"?"phone":"laptop";
const SIZE = {laptop:[1440,1000], phone:[390,844]};
const APP = t => `../?nosw&nosplash&still&demo&seed=6&theme=${t}`;

function frame(skin, kind, t, hit){
  const [w,h] = SIZE[kind];
  return `<div class="view" data-kind="${kind}" data-w="${w}" data-h="${h}"><iframe title="${skin.name} ${kind}" width="${w}" height="${h}" data-skin="${skin.id}" data-src="${APP(t)}" loading="lazy"></iframe>${hit?`<span class="hit"></span>`:""}</div>`;
}
function inject(f){
  const skin = SKINS[+f.dataset.skin]; let d;
  try{ d = f.contentDocument; }catch(e){ return; }
  if(!d||!d.head||!skin.L) return;
  d.getElementById("skin")?.remove();
  const l = d.createElement("link"); l.rel="stylesheet"; l.href=FONTS_URL; d.head.appendChild(l);
  const s = d.createElement("style"); s.id="skin"; s.textContent = skinCss(skin); d.head.appendChild(s);
}
function mount(){
  document.querySelectorAll(".view iframe").forEach(f=>{
    f.addEventListener("load",()=>inject(f));
    f.src = f.dataset.src;
  });
  fit();
}
function fit(){
  document.querySelectorAll(".view").forEach(v=>{
    const w=+v.dataset.w, h=+v.dataset.h, f=v.firstElementChild;
    let avail = v.parentElement.clientWidth;
    if(v.dataset.kind==="phone" && v.closest(".dp")) avail = Math.min(avail, 330);
    const sc = avail / w;
    f.style.transform = `scale(${sc})`;
    v.style.width = w*sc+"px"; v.style.height = h*sc+"px";
  });
}
function setTheme(t){
  theme=t; document.documentElement.dataset.theme=t;
  document.querySelectorAll("[data-theme-set]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.themeSet===t));
  document.querySelectorAll(".view iframe").forEach(f=>{f.dataset.src=APP(t); f.src=f.dataset.src});
}
function setDev(k){
  dev=k;
  document.querySelectorAll("[data-dev]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.dev===k));
  route();
}
function gallery(){
  app.innerHTML = `<p class="intro">The real app, same structure and content, restyled ten ways. Skin 0 is today's design for comparison. Previews are live; tap Open for laptop and phone side by side.</p>
  <div class="grid">${SKINS.map(s=>`<article class="tile"><div class="tmeta"><div><b>${String(s.id).padStart(2,"0")} · ${s.name}</b><span>${s.tag}</span></div><a class="open" href="#/${s.id}">Open</a></div>${frame(s,dev,theme,true)}</article>`).join("")}</div>`;
  mount();
}
function detail(id){
  const i = SKINS.findIndex(x=>x.id===id), s = SKINS[i]; if(!s) return gallery();
  const p = SKINS[(i+SKINS.length-1)%SKINS.length], n = SKINS[(i+1)%SKINS.length];
  app.innerHTML = `<div class="dnav"><a href="#/">← All skins</a><div><a href="#/${p.id}">‹ ${p.name}</a><a href="#/${n.id}">${n.name} ›</a></div></div>
  <div class="dhead"><h1>${String(s.id).padStart(2,"0")} · ${s.name}</h1><p>${s.tag}</p></div>
  <div class="dwrap"><div class="dl"><div class="lbl">Laptop 1440</div>${frame(s,"laptop",theme)}</div><div class="dp"><div class="lbl">Phone 390</div>${frame(s,"phone",theme)}</div></div>`;
  mount();
}
function route(){
  const m = location.hash.match(/#\/(\d+)/);
  const id = m?+m[1]:(q.get("d")!==null?+q.get("d"):-1);
  document.documentElement.dataset.theme=theme;
  id>=0?detail(id):gallery();
  document.querySelectorAll("[data-theme-set]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.themeSet===theme));
  document.querySelectorAll("[data-dev]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.dev===dev));
  window.scrollTo(0,0);
}
document.querySelectorAll("[data-theme-set]").forEach(b=>b.onclick=()=>setTheme(b.dataset.themeSet));
document.querySelectorAll("[data-dev]").forEach(b=>b.onclick=()=>setDev(b.dataset.dev));
addEventListener("hashchange",route); addEventListener("resize",fit); route();
