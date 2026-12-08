const [,, file, a, b]=process.argv; global.window={};
require('/Users/nitin/design-workspace/data/curriculum.js');
const fs=require('fs');for(const f of fs.readdirSync(__dirname).filter(f=>/^days-/.test(f)))require(__dirname+'/'+f);
const L={};window.DW_DAYS.forEach(d=>L[d.day]=d);
require(file);const E=window.DW_EXTRAS,bad=[];
const need={flow:['steps'],cycle:['steps'],compare:['left','right'],matrix:['x','y','cells'],layers:['levels'],spectrum:['left','right','marks'],hub:['center','spokes'],stats:['items'],ui:['variant','good','bad']};
for(let d=+a;d<=+b;d++){const e=E[d];if(!e){bad.push(d+' missing');continue}
 const h=(L[d].body.match(/^## /gm)||[]).length;
 if(!e.visuals||e.visuals.length!==2)bad.push(d+' needs 2 visuals');
 (e.visuals||[]).forEach((v,i)=>{if(!need[v.type])bad.push(d+' v'+i+' bad type '+v.type);else need[v.type].forEach(k=>{if(v[k]==null)bad.push(d+' v'+i+' missing '+k)});
  if(!(v.after>=0&&v.after<h))bad.push(d+' v'+i+' after '+v.after+' out of range (0..'+(h-1)+')');if(!v.title||!v.caption)bad.push(d+' v'+i+' title/caption');
  if(v.type==='matrix'&&v.cells.length!==4)bad.push(d+' matrix cells');});
 const n=e.notes;if(!n){bad.push(d+' no notes');continue}
 const words=JSON.stringify(n).replace(/[{}\[\]":,]/g,' ').split(/\s+/).filter(Boolean).length;
 if(!n.oneLiner||!n.mnemonic||!n.mnemonic.phrase||!(n.sections||[]).length>=3||!(n.mistakes||[]).length||(n.recall||[]).length<4)bad.push(d+' notes fields');
 if(words<250||words>650)bad.push(d+' notes words '+words);
 if(/phd|doctora/i.test(JSON.stringify(e)))bad.push(d+' phd');}
console.log(bad.length?bad.join('\n'):'OK');
