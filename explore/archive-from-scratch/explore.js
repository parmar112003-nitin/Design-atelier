// Round 3: lean. One neutral family + one accent per direction. Few elements, lots of space.
const D = [
 {id:1,name:"Ember Paper",tag:"Warm paper, serif headline, terracotta",font:"'DM Sans'",disp:"'Fraunces'",dw:600,tr:"-.02em",mark:"circle",
  s:{r:"28px",rb:"999px",bw:"0px",sh:"none"},
  L:{bg:"#f8f4ee",surf:"#fffdf9",ink:"#26201a",mut:"#8a7f72",line:"#e9e1d5",acc:"#d9522b",accink:"#fff",hero:"#f0e3d3",heroink:"#26201a"},
  K:{bg:"#181512",surf:"#211d19",ink:"#f4ece1",mut:"#9d9284",line:"#322c25",acc:"#ff7a4d",accink:"#1f0d05",hero:"#2a231d",heroink:"#f4ece1"}},
 {id:2,name:"Swiss",tag:"White, black, one electric blue",font:"'Inter'",disp:"'Inter'",dw:700,tr:"-.05em",mark:"num",
  s:{r:"6px",rb:"6px",bw:"1px",sh:"none"},
  L:{bg:"#ffffff",surf:"#ffffff",ink:"#0a0a0a",mut:"#7a7a7a",line:"#e3e3e3",acc:"#2a4bff",accink:"#fff",hero:"#ffffff",heroink:"#0a0a0a"},
  K:{bg:"#0a0a0a",surf:"#0a0a0a",ink:"#ffffff",mut:"#8a8a8a",line:"#2a2a2a",acc:"#6b86ff",accink:"#0a0a0a",hero:"#0a0a0a",heroink:"#ffffff"}},
 {id:3,name:"Sage",tag:"Soft green-grey, quiet and natural",font:"'Manrope'",disp:"'Manrope'",dw:800,tr:"-.035em",mark:"arc",
  s:{r:"30px",rb:"999px",bw:"0px",sh:"none"},
  L:{bg:"#eef1ec",surf:"#f9fbf7",ink:"#1d2b22",mut:"#7b887f",line:"#dde3da",acc:"#2f6b4f",accink:"#fff",hero:"#dfe8dc",heroink:"#1d2b22"},
  K:{bg:"#101612",surf:"#17201a",ink:"#e8efe6",mut:"#90a095",line:"#243029",acc:"#7fcf9f",accink:"#0b1a11",hero:"#1c2a21",heroink:"#e8efe6"}},
 {id:4,name:"Sand & Ink",tag:"Beige with a single black button",font:"'DM Sans'",disp:"'DM Sans'",dw:700,tr:"-.04em",mark:"ring",
  s:{r:"24px",rb:"999px",bw:"0px",sh:"none"},
  L:{bg:"#f3ede2",surf:"#faf6ee",ink:"#16140f",mut:"#8a8272",line:"#e4dccb",acc:"#16140f",accink:"#f6f1e8",hero:"#ebe3d2",heroink:"#16140f"},
  K:{bg:"#12110e",surf:"#1a1915",ink:"#f3ede2",mut:"#968f80",line:"#2b2923",acc:"#f3ede2",accink:"#12110e",hero:"#221f19",heroink:"#f3ede2"}},
 {id:5,name:"Mist",tag:"Cool blue-grey, calm indigo",font:"'Sora'",disp:"'Sora'",dw:600,tr:"-.04em",mark:"dots",
  s:{r:"26px",rb:"14px",bw:"0px",sh:"none"},
  L:{bg:"#eef1f7",surf:"#fafbfe",ink:"#151b34",mut:"#7b83a3",line:"#dde2ef",acc:"#4a5cf0",accink:"#fff",hero:"#dfe4f6",heroink:"#151b34"},
  K:{bg:"#0d1020",surf:"#141830",ink:"#eceffd",mut:"#8f97bd",line:"#232a4a",acc:"#8b98ff",accink:"#0d1020",hero:"#1a2040",heroink:"#eceffd"}},
 {id:6,name:"Charcoal Lime",tag:"Monochrome with a lime spark",font:"'Space Grotesk'",disp:"'Space Grotesk'",dw:700,tr:"-.05em",mark:"bars",
  s:{r:"22px",rb:"999px",bw:"0px",sh:"none"},
  L:{bg:"#f5f5f2",surf:"#ffffff",ink:"#111111",mut:"#77776f",line:"#e5e5df",acc:"#111111",accink:"#c9f23a",hero:"#111111",heroink:"#f5f5f2",mk:"#c9f23a"},
  K:{bg:"#0e0e0d",surf:"#161614",ink:"#f3f3ee",mut:"#8c8c84",line:"#272724",acc:"#c9f23a",accink:"#111111",hero:"#c9f23a",heroink:"#111111",mk:"#111111"}},
 {id:7,name:"Blush",tag:"Warm white, a touch of rose",font:"'Outfit'",disp:"'Outfit'",dw:600,tr:"-.03em",mark:"half",
  s:{r:"32px",rb:"999px",bw:"0px",sh:"none"},
  L:{bg:"#fbf5f3",surf:"#fffdfc",ink:"#2e2024",mut:"#9a8388",line:"#f0e2e0",acc:"#e0566e",accink:"#fff",hero:"#f7e1e1",heroink:"#2e2024"},
  K:{bg:"#1a1214",surf:"#231a1d",ink:"#f8e9ea",mut:"#a58d92",line:"#34262a",acc:"#ff7b92",accink:"#2a0d14",hero:"#2f2024",heroink:"#f8e9ea"}},
 {id:8,name:"Editorial",tag:"Hairlines, serif, no boxes, one red note",font:"'Inter'",disp:"'Lora'",dw:600,tr:"-.02em",mark:"plus",
  s:{r:"0px",rb:"0px",bw:"1px",sh:"none"},
  L:{bg:"#fafaf7",surf:"#fafaf7",ink:"#141414",mut:"#7a7a74",line:"#dcdcd5",acc:"#141414",accink:"#fafaf7",hero:"#fafaf7",heroink:"#141414",mk:"#d6342a"},
  K:{bg:"#121212",surf:"#121212",ink:"#f2f0ea",mut:"#8d8c85",line:"#2e2e2b",acc:"#f2f0ea",accink:"#121212",hero:"#121212",heroink:"#f2f0ea",mk:"#ff5a4d"}},
 {id:9,name:"Lilac",tag:"Pale violet, soft and gentle",font:"'Nunito'",disp:"'Nunito'",dw:800,tr:"-.03em",mark:"tilt",
  s:{r:"30px",rb:"999px",bw:"0px",sh:"none"},
  L:{bg:"#f6f3fb",surf:"#ffffff",ink:"#2a2145",mut:"#8b82a8",line:"#e8e2f4",acc:"#6e4ff0",accink:"#fff",hero:"#e9e2fa",heroink:"#2a2145"},
  K:{bg:"#15111f",surf:"#1e1830",ink:"#f0ecfc",mut:"#9a90bb",line:"#2d2547",acc:"#a28bff",accink:"#150f2b",hero:"#261e40",heroink:"#f0ecfc"}},
 {id:10,name:"Slate Citrus",tag:"Deep slate card, a single orange",font:"'Inter'",disp:"'Bricolage Grotesque'",dw:800,tr:"-.035em",mark:"wave",
  s:{r:"22px",rb:"12px",bw:"0px",sh:"none"},
  L:{bg:"#eef0f1",surf:"#fafbfb",ink:"#172026",mut:"#75828a",line:"#dbe0e3",acc:"#ff6a1a",accink:"#fff",hero:"#172026",heroink:"#f2f4f5"},
  K:{bg:"#0f1417",surf:"#161d21",ink:"#eef2f3",mut:"#8a979e",line:"#243037",acc:"#ff8444",accink:"#1c0c02",hero:"#1d272d",heroink:"#eef2f3"}}
];

const I = {
 home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
 book:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/>',
 repeat:'<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
 flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>'
};
const ic = (n,s=20)=>`<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

// One quiet geometric mark per direction. Decorative, sits in its own space, never behind text.
const marks = {
 circle:'<circle cx="60" cy="60" r="44" class="mf"/>',
 num:'<text x="60" y="96" text-anchor="middle" class="mt disp" style="font-size:112px">6</text>',
 arc:'<path d="M16 100a44 44 0 0 1 88 0z" class="mf"/>',
 ring:'<circle cx="60" cy="60" r="40" class="ms" style="stroke-width:10"/>',
 dots:'<g class="mf"><circle cx="24" cy="24" r="6"/><circle cx="60" cy="24" r="6"/><circle cx="96" cy="24" r="6"/><circle cx="24" cy="60" r="6"/><circle cx="60" cy="60" r="6"/><circle cx="96" cy="60" r="6"/><circle cx="24" cy="96" r="6"/><circle cx="60" cy="96" r="6"/><circle cx="96" cy="96" r="6"/></g>',
 bars:'<g class="mf"><rect x="14" y="64" width="20" height="40" rx="10"/><rect x="50" y="36" width="20" height="68" rx="10"/><rect x="86" y="12" width="20" height="92" rx="10"/></g>',
 half:'<path d="M16 60a44 44 0 0 1 88 0z" class="mf"/><path d="M16 68h88a44 44 0 0 1-88 0z" class="ms2"/>',
 plus:'<path d="M60 14v92M14 60h92" class="ms" style="stroke-width:6"/>',
 tilt:'<rect x="26" y="26" width="68" height="68" rx="20" class="mf" transform="rotate(14 60 60)"/>',
 wave:'<path d="M8 70c14-44 28-44 42 0s28 44 42 0 16-30 20-24" class="ms" style="stroke-width:10"/>'
};
const mark = d => `<svg class="mark" viewBox="0 0 120 120" aria-hidden="true">${marks[d.mark]}</svg>`;

const vars = (d,theme)=>{
  const t = theme==="dark" ? d.K : d.L, s = d.s, o = {
    "--font":d.font+",system-ui,sans-serif","--disp":d.disp+","+d.font+",serif","--dw":d.dw,"--tr":d.tr,
    "--r":s.r,"--rb":s.rb,"--bw":s.bw,"--sh":s.sh,
    "--bg":t.bg,"--surf":t.surf,"--ink":t.ink,"--mut":t.mut,"--line":t.line,"--acc":t.acc,"--accink":t.accink,
    "--hero":t.hero,"--heroink":t.heroink,"--mk":t.mk||t.acc
  };
  return Object.entries(o).map(([k,v])=>`${k}:${v}`).join(";");
};

// ----- the Today screen: greeting, one lesson, one line of progress, nav -----
const today = d => `
<div class="screen" data-d="${d.id}">
  <div class="hdr"><span class="hi">Tuesday</span><span class="streak">${ic("flame",18)} 3</span></div>
  <section class="hero">
    ${mark(d)}
    <div class="hb">
      <small class="meta">Day 6 · 8 min</small>
      <h2 class="disp">Layout &amp; grids</h2>
      <button class="btn pri">Start ${ic("arrow",18)}</button>
    </div>
  </section>
  <div class="prog"><div class="bar"><i style="width:6%"></i></div><span>5 of 90</span></div>
  <nav class="tabs" aria-label="Preview of the tab bar">
    ${[["home",1],["map"],["book"],["repeat"]].map(([i,on])=>`<span class="tab${on?" on":""}">${ic(i,22)}</span>`).join("")}
  </nav>
</div>`;

// ----- the component sheet -----
const sheet = d => `
<div class="sheet" data-d="${d.id}">
  <div class="grp"><h5>Buttons</h5><div class="wrap"><button class="btn pri">Primary</button><button class="btn sec">Secondary</button><button class="btn gho">Ghost</button><button class="btn pri" disabled>Disabled</button></div></div>
  <div class="grp"><h5>Chips</h5><div class="wrap"><span class="chip">8 min</span><span class="chip acc">Next</span><span class="chip">${ic("check",14)} Done</span></div></div>
  <div class="grp"><h5>Cards</h5><div class="cards2"><div class="card"><small class="mut">Surface</small><b class="disp">Lesson</b></div><div class="card tint"><small>Tinted</small><b class="disp">Today</b></div></div></div>
  <div class="grp"><h5>Inputs</h5><div class="wrap col"><div class="bar"><i style="width:62%"></i></div><input class="field" placeholder="Write a note…" aria-label="Note"><div class="wrap"><span class="sw"><i></i></span><span class="seg2"><b>Day</b><b class="on">Week</b></span></div></div></div>
  <div class="grp"><h5>Palette</h5><div class="pal">${["bg","surf","ink","mut","acc","line"].map(k=>`<span style="background:var(--${k})" title="${k}"><em>${k}</em></span>`).join("")}</div></div>
  <div class="grp"><h5>Type</h5><div class="typ"><div class="disp t1">Display</div><p>Body text stays calm and easy to read.</p></div></div>
</div>`;

// ----- app -----
const app = document.getElementById("app");
const q = new URLSearchParams(location.search);
let theme = q.get("theme")==="dark"?"dark":"light";
function setTheme(t){
  theme=t; document.documentElement.dataset.theme=t;
  document.querySelectorAll("[data-theme-set]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.themeSet===t));
  document.querySelectorAll(".dx").forEach(el=>el.setAttribute("style",vars(D[el.dataset.i],t)));
}
function gallery(){
  app.innerHTML = `<p class="intro">Same screen, ten lean directions: one neutral family, one accent, one focal point. Tap Open for the full system.</p>
  <div class="grid">${D.map((d,i)=>`<article class="dx gtile" data-i="${i}" style="${vars(d,theme)}">
    <div class="tmeta"><div><b>${String(d.id).padStart(2,"0")} · ${d.name}</b><span>${d.tag}</span></div><a class="open" href="#/${d.id}">Open ${ic("arrow",16)}</a></div>
    <div class="stage">${today(d)}</div></article>`).join("")}</div>`;
}
function detail(id){
  const i = D.findIndex(x=>x.id===id), d = D[i]; if(!d) return gallery();
  const prev = D[(i+9)%10], next = D[(i+1)%10];
  app.innerHTML = `<div class="dnav"><a href="#/">← All directions</a><div><a href="#/${prev.id}">‹ ${prev.name}</a><a href="#/${next.id}">${next.name} ›</a></div></div>
  <article class="dx detail" data-i="${i}" style="${vars(d,theme)}">
    <div class="dhead"><h1 class="disp">${String(d.id).padStart(2,"0")} · ${d.name}</h1><p>${d.tag}</p></div>
    <div class="dgrid"><div class="stage phone">${today(d)}</div><div class="stage wide">${today(d)}</div><div class="stage sheetwrap">${sheet(d)}</div></div>
  </article>`;
}
function route(){
  const m = location.hash.match(/#\/(\d+)/);
  const id = m?+m[1]:(q.get("d")?+q.get("d"):0);
  id?detail(id):gallery();
  setTheme(theme); window.scrollTo(0,0);
}
document.querySelectorAll("[data-theme-set]").forEach(b=>b.onclick=()=>setTheme(b.dataset.themeSet));
addEventListener("hashchange",route); route();
