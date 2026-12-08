const [,,file,a,b]=process.argv;global.window={};
require('/Users/nitin/design-workspace/data/curriculum.js');const fs=require('fs');
for(const f of fs.readdirSync(__dirname).filter(f=>/^days-/.test(f)))require(__dirname+'/'+f);
const L={};window.DW_DAYS.forEach(d=>L[d.day]=d);require(file);const I=window.DW_ILLUS,bad=[];
const ok=new Set('k-ink k-bg k-sunk k-line k-acc k-tc k-good k-bad k-white k-mute s-ink s-line s-acc s-tc s-good s-bad s-mute t t-m t-w t-b'.split(' '));
const tags=new Set('svg g rect circle line path ellipse polygon polyline text tspan title desc'.split(' '));
for(let d=+a;d<=+b;d++){const e=I[d];if(!e||e.length!==2){bad.push(d+' needs 2');continue}
 const h=(L[d].body.match(/^## /gm)||[]).length;if(e[0].after===e[1].after)bad.push(d+' same after');
 e.forEach((x,i)=>{const k=d+'#'+i,s=x.svg||'';
  if(!(x.after>=0&&x.after<h))bad.push(k+' after '+x.after+' (0..'+(h-1)+')');if(!x.title||!x.caption)bad.push(k+' title/caption');
  if(!s.startsWith('<svg')||!/viewBox=['"]0 0 640 360['"]/.test(s))bad.push(k+' root');
  if(s.length>9000)bad.push(k+' too long '+s.length);
  if(/<script|foreignObject|<image|<style|href=|\son\w+=|javascript:|url\(/i.test(s))bad.push(k+' forbidden');
  for(const m of s.matchAll(/class=['"]([^'"]+)['"]/g))m[1].split(/\s+/).forEach(c=>{if(!ok.has(c))bad.push(k+' bad class '+c)});
  const st=[];for(const m of s.matchAll(/<(\/?)([a-zA-Z]+)([^>]*?)(\/?)>/g)){const [,cl,n,,sc]=m;if(!tags.has(n)){bad.push(k+' tag '+n);continue}
    if(sc)continue;if(cl){if(st.pop()!==n){bad.push(k+' unbalanced </'+n+'>');break}}else st.push(n)}
  if(st.length)bad.push(k+' unclosed '+st.join(','));
  if(/phd|doctora/i.test(JSON.stringify(x)))bad.push(k+' phd')})}
console.log(bad.length?bad.join('\n'):'OK');
