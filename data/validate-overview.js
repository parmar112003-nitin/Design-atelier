const [,,file,a,b]=process.argv;global.window={};
require('/Users/nitin/design-workspace/data/curriculum.js');const fs=require('fs');
for(const f of fs.readdirSync(__dirname).filter(f=>/^(days|extras|illus)-/.test(f)))require(__dirname+'/'+f);
require(file);const O=window.DW_OVERVIEW,bad=[];
for(let d=+a;d<=+b;d++){const o=O[d];if(!o||!o.scenes){bad.push(d+' missing');continue}
 const s=o.scenes;if(s.length<6||s.length>7)bad.push(d+' scenes '+s.length);
 let words=0,ill=new Set(),fg=new Set(),has=0;
 s.forEach((x,i)=>{const w=(x.say||'').trim().split(/\s+/).filter(Boolean).length;words+=w;if(w<10||w>38)bad.push(d+'#'+i+' words '+w);
  if(/[→×≥≤~\/\(\)*#`]|e\.g\.|\bvs\b|i\.e\./i.test(x.say||''))bad.push(d+'#'+i+' TTS-unfriendly chars');
  const sh=x.show||{};const ok=['title','illus','fig','points','quote','recap'];if(!ok.includes(sh.t)){bad.push(d+'#'+i+' bad show');return}
  if(i===0&&sh.t!=='title')bad.push(d+' first must be title');if(i===s.length-1&&sh.t!=='recap')bad.push(d+' last must be recap');
  if(sh.t==='illus'){if(![0,1].includes(sh.i))bad.push(d+'#'+i+' illus i');else{if(ill.has(sh.i))bad.push(d+' dup illus');ill.add(sh.i)}}
  if(sh.t==='fig'){if(![0,1].includes(sh.i))bad.push(d+'#'+i+' fig i');else{if(fg.has(sh.i))bad.push(d+' dup fig');fg.add(sh.i)}}
  if(sh.t==='points'){if(!sh.h||!Array.isArray(sh.items)||sh.items.length<2||sh.items.length>4)bad.push(d+'#'+i+' points');else sh.items.forEach(t=>{if(t.split(/\s+/).length>8)bad.push(d+'#'+i+' item long: '+t)})}
  if(sh.t==='quote'&&(!sh.text||sh.text.split(/\s+/).length>16))bad.push(d+'#'+i+' quote');});
 if(words<100||words>200)bad.push(d+' total words '+words);if(!ill.size)bad.push(d+' no illus');
 if(/phd|doctora/i.test(JSON.stringify(o)))bad.push(d+' phd')}
console.log(bad.length?bad.join('\n'):'OK');
