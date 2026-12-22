// Each skin restyles the REAL app (same structure, same content). Tokens first, then a few shape rules.
// Skin 0 is the live design with nothing injected, for comparison.
const FONTS_URL = document.querySelector('link[href*="fonts.googleapis.com/css2"]').href;
const SKINS = [
 {id:0,name:"Live today",tag:"The current design, untouched"},
 {id:1,name:"Teal Refined",tag:"Same teal and orange, cleaner and more finished",
  font:"'Plus Jakarta Sans','Jakarta'",disp:"'Plus Jakarta Sans','Jakarta'",dw:800,tr:"-.04em",rc:"26px",rh:"36px",rb:"999px",cell:"7px",grid:0,
  L:{bg:"#eff2ee",surface:"#fbfcfa",sunk:"#e3e8e2",ink:"#13201c",muted:"#5f6e68",line:"#d5ddd6",acc:"#f0541f",accInk:"#fff",deep:"#173a33",deepInk:"#f1f6f2"},
  K:{bg:"#0b1210",surface:"#131d1a",sunk:"#1b2824",ink:"#eef4f0",muted:"#98a8a1",line:"#25332e",acc:"#ff7142",accInk:"#1d0a03",deep:"#17342d",deepInk:"#eef4f0"},
  css:`.hero{background:linear-gradient(135deg,var(--deep),color-mix(in srgb,var(--deep) 70%,#000))}`},
 {id:2,name:"Ember Editorial",tag:"Warm paper, serif headlines, the same orange",
  font:"'Inter'",disp:"'Fraunces'",dw:700,tr:"-.025em",rc:"22px",rh:"28px",rb:"999px",cell:"50%",grid:0,
  L:{bg:"#f6f0e6",surface:"#fffaf1",sunk:"#ece3d3",ink:"#27201a",muted:"#7a6d5c",line:"#e2d6c1",acc:"#d8481c",accInk:"#fff",deep:"#f0dcc4",deepInk:"#27201a"},
  K:{bg:"#171310",surface:"#211c17",sunk:"#2b251f",ink:"#f5ece0",muted:"#a69a89",line:"#342c24",acc:"#ff7a47",accInk:"#1f0c04",deep:"#2b2118",deepInk:"#f5ece0"},
  css:`.hero .eyebrow{color:color-mix(in srgb,var(--deep-ink) 65%,transparent)}.hero p{color:color-mix(in srgb,var(--deep-ink) 78%,transparent)}.hero .chip.dim{color:var(--deep-ink);border-color:color-mix(in srgb,var(--deep-ink) 30%,transparent)}h1{font-weight:600}`},
 {id:3,name:"Indigo Studio",tag:"Deep indigo with an electric violet accent",
  font:"'Sora'",disp:"'Sora'",dw:700,tr:"-.045em",rc:"24px",rh:"34px",rb:"14px",cell:"6px",grid:1,
  L:{bg:"#f1f2fb",surface:"#fbfbff",sunk:"#e4e6f6",ink:"#161a3a",muted:"#62679a",line:"#d8dbf0",acc:"#5b3cf5",accInk:"#fff",deep:"#25286b",deepInk:"#f0f1ff"},
  K:{bg:"#0a0b1c",surface:"#12142b",sunk:"#1a1d3a",ink:"#eceeff",muted:"#9296c4",line:"#252a52",acc:"#8c7bff",accInk:"#0d0a2b",deep:"#1b1e55",deepInk:"#eceeff"},
  css:``},
 {id:4,name:"Forest & Brass",tag:"Library calm: cream, forest green, brass",
  font:"'Inter'",disp:"'Lora'",dw:700,tr:"-.02em",rc:"18px",rh:"26px",rb:"12px",cell:"4px",grid:0,
  L:{bg:"#eceee3",surface:"#f8f9f1",sunk:"#dfe3d3",ink:"#1b2b22",muted:"#637166",line:"#d0d6c3",acc:"#b3801f",accInk:"#fff",deep:"#2d5b45",deepInk:"#f2efdd"},
  K:{bg:"#0d1612",surface:"#141f19",sunk:"#1b2a22",ink:"#ebeee0",muted:"#98a99c",line:"#243a2e",acc:"#e0ad4a",accInk:"#1c1404",deep:"#1d4535",deepInk:"#f2efdd"},
  css:``},
 {id:5,name:"Cobalt Bold",tag:"Bright cobalt, yellow button, strong outlines",
  font:"'Outfit'",disp:"'Outfit'",dw:800,tr:"-.035em",rc:"20px",rh:"28px",rb:"14px",cell:"5px",grid:0,
  L:{bg:"#f4f1ea",surface:"#ffffff",sunk:"#e8e4d9",ink:"#10121c",muted:"#5b5f72",line:"#10121c",acc:"#ffc61a",accInk:"#10121c",deep:"#2447e8",deepInk:"#ffffff"},
  K:{bg:"#0f1018",surface:"#191b28",sunk:"#232638",ink:"#f6f3ea",muted:"#a2a6bf",line:"#eeeadf",acc:"#ffc61a",accInk:"#10121c",deep:"#2447e8",deepInk:"#ffffff"},
  css:`.prog,.nudge,.side,.hero,.wcard,.wrow{border:2px solid var(--line)!important}.prog,.side,.hero,.wcard{box-shadow:6px 6px 0 var(--line)!important}.btn{border-width:2px;border-color:var(--line)}.btn.acc{box-shadow:3px 3px 0 var(--line)}.met,.pgrid{border-color:var(--line)!important}`},
 {id:6,name:"Sunset",tag:"Plum to coral gradient hero, soft and warm",
  font:"'Manrope'",disp:"'Manrope'",dw:800,tr:"-.04em",rc:"28px",rh:"38px",rb:"999px",cell:"50%",grid:0,
  L:{bg:"#fbf3f1",surface:"#fffdfc",sunk:"#f2e4e2",ink:"#2d1b2e",muted:"#85707d",line:"#ecd8d6",acc:"#ff5d4a",accInk:"#fff",deep:"#5a2152",deepInk:"#fff2ee"},
  K:{bg:"#150d16",surface:"#1f1520",sunk:"#291c2a",ink:"#fbeff0",muted:"#ad97a6",line:"#3a2639",acc:"#ff7a62",accInk:"#2a0c06",deep:"#4a1a47",deepInk:"#fff2ee"},
  css:`.hero{background:linear-gradient(135deg,var(--deep),color-mix(in srgb,var(--acc) 38%,var(--deep)))}`},
 {id:7,name:"Mono Lime",tag:"Black, white and one lime. Sharp and technical",
  font:"'Space Grotesk'",disp:"'Space Grotesk'",dw:700,tr:"-.05em",rc:"10px",rh:"14px",rb:"8px",cell:"2px",grid:1,
  L:{bg:"#f4f4f1",surface:"#ffffff",sunk:"#e8e8e3",ink:"#0d0d0d",muted:"#6b6b64",line:"#d9d9d2",acc:"#c5ee28",accInk:"#0d0d0d",deep:"#0d0d0d",deepInk:"#f4f4f1"},
  K:{bg:"#0a0a09",surface:"#131312",sunk:"#1c1c1a",ink:"#f2f2ee",muted:"#92928a",line:"#262623",acc:"#c5ee28",accInk:"#0d0d0d",deep:"#161615",deepInk:"#f2f2ee"},
  css:`.hero{border:1px solid var(--line)}.nav[aria-current=page]{background:var(--acc);color:var(--acc-ink)}.tabbar a[aria-current=page]{background:var(--acc)!important;color:var(--acc-ink)!important}`},
 {id:8,name:"Soft Clay",tag:"Pastel and puffy, friendly rounded shapes",
  font:"'Nunito'",disp:"'Nunito'",dw:900,tr:"-.03em",rc:"32px",rh:"40px",rb:"999px",cell:"40%",grid:0,
  L:{bg:"#f5eef6",surface:"#ffffff",sunk:"#ece1ee",ink:"#3a2c4a",muted:"#85759a",line:"#e8dcee",acc:"#ff8765",accInk:"#fff",deep:"#7a64d6",deepInk:"#ffffff"},
  K:{bg:"#1c1627",surface:"#272036",sunk:"#322a44",ink:"#f6eefc",muted:"#b3a5c8",line:"#3a3150",acc:"#ff9879",accInk:"#34150a",deep:"#4a3d8a",deepInk:"#f6eefc"},
  css:`.prog,.nudge,.side,.wcard{border-color:transparent!important;box-shadow:0 18px 36px -22px rgba(70,40,110,.45)!important}.btn.acc{box-shadow:0 5px 0 rgba(0,0,0,.16),inset 0 2px 0 rgba(255,255,255,.35)}`},
 {id:9,name:"Ocean Glass",tag:"Navy with frosted panels and a cyan accent",
  font:"'Inter'",disp:"'Sora'",dw:700,tr:"-.04em",rc:"26px",rh:"34px",rb:"14px",cell:"6px",grid:1,
  L:{bg:"#e9f1f6",surface:"rgba(255,255,255,.72)",sunk:"#d9e6ee",ink:"#0f2230",muted:"#5a7384",line:"rgba(255,255,255,.9)",acc:"#0aa3c2",accInk:"#fff",deep:"#10324a",deepInk:"#eaf6fb"},
  K:{bg:"#07121c",surface:"rgba(255,255,255,.06)",sunk:"rgba(255,255,255,.08)",ink:"#e8f3fa",muted:"#8fa9ba",line:"rgba(255,255,255,.12)",acc:"#34d3f0",accInk:"#04222c",deep:"#0f3652",deepInk:"#e8f3fa"},
  css:`body{background:radial-gradient(900px 500px at 85% -10%,color-mix(in srgb,var(--acc) 22%,transparent),transparent 60%),var(--bg) fixed}.prog,.nudge,.side,.wcard,.tabbar{backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px)}`},
 {id:10,name:"Rose Quartz",tag:"Blush and plum, calm and a little luxurious",
  font:"'Outfit'",disp:"'Outfit'",dw:700,tr:"-.03em",rc:"26px",rh:"34px",rb:"999px",cell:"50%",grid:0,
  L:{bg:"#faf3f2",surface:"#fffdfc",sunk:"#f2e5e4",ink:"#34202a",muted:"#8f7580",line:"#eddcdc",acc:"#d6456b",accInk:"#fff",deep:"#4b2540",deepInk:"#fdeff0"},
  K:{bg:"#170f13",surface:"#21161b",sunk:"#2c1e25",ink:"#f9ecee",muted:"#ab929b",line:"#3a272f",acc:"#ff7b9c",accInk:"#2b0b15",deep:"#3b1d34",deepInk:"#f9ecee"},
  css:``}
];


// Structure changes (same markup, different arrangement)
const TILES = `.prog{background:transparent!important;border:0!important;box-shadow:none!important;gap:14px;overflow:visible}.pgrid,.met{background:var(--surface);border:1px solid var(--line)!important;border-radius:var(--rc)}.metrics{gap:14px}`;
const RAIL = `@media (min-width:760px){:root{--side:68px}.side{padding:16px 8px;align-items:center}.brand{font-size:0;padding:2px 0 18px}.brand small{display:none}.nav{font-size:0;justify-content:center;padding:14px;width:48px}.mini{display:none}}`;
const FLAT_SIDE = `@media (min-width:760px){.side{background:transparent!important;border:0!important;border-right:1px solid var(--line)!important;border-radius:0!important;box-shadow:none!important;margin:0!important;top:0!important;height:100dvh!important}}`;
const STACK_HERO = `@media (min-width:760px){.hero.hv{grid-template-columns:1fr}.hero.hv .wart{order:-1;min-height:0;height:clamp(150px,18vw,230px)}.hero.hv .hbody{padding:6px 10px 10px}}`;
const FLIP_HERO = `@media (min-width:760px){.hero.hv{grid-template-columns:minmax(0,1fr) minmax(0,1.15fr)}.hero.hv .wart{order:-1}}`;
SKINS[2].css += FLIP_HERO + TILES;
SKINS[3].css += TILES + `.met:nth-child(1){background:color-mix(in srgb,var(--acc) 14%,var(--surface))}`;
SKINS[6].css += RAIL;
SKINS[7].css += FLAT_SIDE + `.hero{border-radius:12px}`;
SKINS[8].css += TILES + `.met:nth-child(1){background:color-mix(in srgb,var(--acc) 22%,var(--surface))}.met:nth-child(2){background:color-mix(in srgb,#4fcfa8 24%,var(--surface))}.met:nth-child(3){background:color-mix(in srgb,#7c83fd 24%,var(--surface))}.met:nth-child(4){background:color-mix(in srgb,#ffc933 26%,var(--surface))}`;
SKINS[10].css += RAIL + FLIP_HERO;

function skinCss(s){
  if(!s.L) return "";
  const tok = t => `--bg:${t.bg};--surface:${t.surface};--raise:${t.surface};--sunk:${t.sunk};--ink:${t.ink};--muted:${t.muted};--line:${t.line};--line2:${t.line};--acc:${t.acc};--acc-ink:${t.accInk};--deep:${t.deep};--deep-ink:${t.deepInk};--wc-ink:${t.ink};--wc-muted:${t.muted};--wc-line:${t.line};--wc-panel:${t.surface};--wc-base1:${t.surface};--wc-base2:${t.sunk};`;
  return `
html:root{--font:${s.font},-apple-system,sans-serif;${tok(s.L)}}
html:root[data-theme=dark]{${tok(s.K)}}
@media (prefers-color-scheme:dark){html:root:not([data-theme=light]){${tok(s.K)}}}
h1,h2,h3,h4,.brand,.met b,.week .wn,.wcard h2{font-family:${s.disp},sans-serif;font-weight:${s.dw};letter-spacing:${s.tr}}
.hero{border-radius:${s.rh}}
.prog,.nudge,.side,.wcard,.card{border-radius:${s.rc}}
.btn{border-radius:${s.rb}}
.grid90 i{border-radius:${s.cell}}
${s.grid?"":".hero::before{display:none}"}
${s.css||""}`;
}
