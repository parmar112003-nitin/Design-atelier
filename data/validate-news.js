/* node data/validate-news.js: checks data/news.js before it ships */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');global.window={};
require('./news.js');require('./news-art.js');
const H=['coral','amber','gold','lime','green','cyan','blue','violet','pink','clay'],P=['indigo','violet','teal','navy','plum','forest'],bad=[],ids=new Set(),D=/^\d{4}-\d\d-\d\d$/;
for(const s of window.DW_NEWS){const e=m=>bad.push(`${s.id}: ${m}`);
  if(ids.has(s.id))e('id used twice');ids.add(s.id);
  for(const k of ['topic','title','text','source','url'])if(!s[k])e('missing '+k);
  if(!/^https:\/\//.test(s.url))e('url must start with https://');
  if(s.title.split(/\s+/).length>9)e('title is over 9 words');if(s.text.length>110)e('text is over 110 characters');
  if(s.date?!D.test(s.date):!(s.label&&D.test(s.until||'')))e('needs a date, or a label and until');
  if(s.top&&!s.short)e('needs a short name for the phone tile');if(s.short&&!/^\S{1,8}$/.test(s.short))e('short must be one word, up to 8 letters');
  if(!P.includes(s.panel))e('unknown panel');if(!(s.hues||[]).every(h=>H.includes(h))||s.hues.length!==3)e('needs three known hues');
  if(s.photo){for(const k of ['src','alt','by','name','page','lic','licUrl'])if(!s.photo[k])e('photo missing '+k);if(!fs.existsSync(path.join(root,'img/news',s.photo.src)))e('photo file not found')}
  else if(!window.DW_NEWSART[s.id])console.log(`note: ${s.id} has no photo or drawing`)}
console.log(bad.length?bad.join('\n'):`OK: ${ids.size} stories`);process.exit(bad.length?1:0);
