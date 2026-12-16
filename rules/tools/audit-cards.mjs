// Overflow audit of every card lesson at 360, 390, 820 and 1440 wide (incl. the wrong-answer state of each guess card).
// Needs the app running on http://localhost:8080 and Google Chrome. Usage: node rules/tools/audit-cards.mjs [fromDay toDay]
// Exit code 1 and a list if any card needs scrolling or has text outside its card.
import {spawn} from 'node:child_process';import {mkdtempSync} from 'node:fs';import {tmpdir} from 'node:os';
const [from=1,to=90]=process.argv.slice(2).map(Number);
const CH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';const prof=mkdtempSync(tmpdir()+'/aud-');
const p=spawn(CH,['--headless=new','--no-sandbox','--disable-gpu','--user-data-dir='+prof,'--remote-debugging-port=9337','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));let tabs;for(let i=0;i<40;i++){try{tabs=await (await fetch('http://127.0.0.1:9337/json')).json();if(tabs.length)break}catch(e){}await sleep(250)}
const ws=new WebSocket(tabs.find(t=>t.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
let id=0;const pend={};ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id&&pend[d.id]){pend[d.id](d);delete pend[d.id]}};
const send=(method,params={})=>new Promise(r=>{const i=++id;pend[i]=r;ws.send(JSON.stringify({id:i,method,params}))});
const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,returnByValue:true,awaitPromise:true});if(r.result.exceptionDetails)throw new Error(JSON.stringify(r.result.exceptionDetails.exception&&r.result.exceptionDetails.exception.description));return r.result.result.value};
await send('Page.enable');
const sizes=[['phone-small',360,640,true],['phone',390,844,true],['ipad',820,1180,true],['laptop',1440,900,false]];
const seed=`(()=>{const d={};for(let i=1;i<=90;i++)d[i]={read:true,best:1,attempts:1,passedOn:'2020-01-01',note:'',rating:0};localStorage.setItem('atelier.v1',JSON.stringify({onboarded:true,plan:null,days:d,missed:[],streak:{last:null,count:0},activity:{},scores:[],theme:'dark',paceLock:false,started:'2020-01-01'}));sessionStorage.clear();return true})()`;
const SEED='http://localhost:8080/rules/tools/seed-all-passed.html?to=';const url=h=>SEED+encodeURIComponent('/?nosw&nosplash&still#'+h);
const fails=[];let total=0,lessons=0;
for(const [name,w,h,mob] of sizes){
  await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:1,mobile:mob});
  await send('Page.navigate',{url:url('/path')});await sleep(1100);
  const days=await ev(`Object.keys(window.DW_CARDS).map(Number).filter(d=>d>=${from}&&d<=${to}).sort((a,b)=>a-b)`);
  for(const d of days){
    await ev(`sessionStorage.clear();location.hash='#/day/${d}'`);await sleep(120);
    const res=await ev(`(async()=>{
      const wait=ms=>new Promise(r=>setTimeout(r,ms));const out=[];const L=window.DW_CARDS[${d}];
      if(!document.getElementById('cdx'))return [{i:-1,msg:'cards did not mount'}];
      const N=L.cards.length;
      for(let i=0;i<N;i++){
        const c=document.querySelector('.cd-card.act');if(!c){out.push({i,msg:'no active card'});break}
        const chk=(tag)=>{const over=c.scrollHeight-c.clientHeight,overW=c.scrollWidth-c.clientWidth;
          if(over>2)out.push({i,k:L.cards[i].k,msg:tag+' vertical overflow '+over+'px'});
          if(overW>2)out.push({i,k:L.cards[i].k,msg:tag+' horizontal overflow '+overW+'px'});
          // any child cut off the right edge or below the card
          const cr=c.getBoundingClientRect();for(const e of c.querySelectorAll('h1,.lead,.cd-ot,.v-steps li,.v-cmp li,.cd-why,.cd-also,.cd-take li,.cd-gain li,.cd-end a,.cd-end .btn')){const r=e.getBoundingClientRect();if(r.width&&(r.right>cr.right+2||r.left<cr.left-2)){out.push({i,k:L.cards[i].k,msg:tag+' child outside card: '+e.className+' '+(e.textContent||'').slice(0,30)});break}}};
        chk('');
        if(L.cards[i].k==='guess'){const wrong=L.cards[i].opts.findIndex((_,j)=>j!==L.cards[i].right);const b=c.querySelector('[data-pick="'+wrong+'"]');if(b){b.click();await wait(50);chk('after wrong pick');}}
        if(i<N-1){document.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight'}));await wait(30)}
      }
      return out})()`);
    lessons++;total++;
    for(const r of res)fails.push({size:name,day:d,...r});
  }
}
console.log('checked',lessons,'lesson/size runs; problems:',fails.length);
const by={};fails.forEach(f=>{const k=f.day;(by[k]=by[k]||[]).push(f)});
for(const [d,fs] of Object.entries(by))console.log('Day '+d+': '+fs.map(f=>`[${f.size} #${f.i+1} ${f.k||''} ${f.msg}]`).join(' '));
ws.close();p.kill();process.exit(fails.length?1:0);
