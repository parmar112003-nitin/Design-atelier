// Checks card lessons against rule 06 budgets. Usage: node data/validate-cards.js
global.window = {};
for (const f of require('fs').readdirSync(__dirname).filter(f => /^cards.*\.js$/.test(f)).sort()) require(__dirname + '/' + f);
const wc = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const bad = [];
const VT = ['rank', 'chips', 'tiles', 'pair', 'steps', 'compare', 'stat'];
const MOCKS = ['plansFlat', 'plansLead', 'textTight', 'textRoomy', 'search', 'columns'];
const only = process.argv[2] ? process.argv[2].split('-').map(Number) : null;
for (const [day, L] of Object.entries(window.DW_CARDS)) {
  if (only && (+day < only[0] || +day > only[1])) continue;
  const c = L.cards || [];
  if (c.length < 6 || c.length > 9) bad.push(day + ': ' + c.length + ' cards (want 6 to 9)');
  if (!c.some(x => x.k === 'real') || !L.real || !L.real.h || !L.real.p) bad.push(day + ': missing real-life example');
  if (c[0] && c[0].k !== 'hook') bad.push(day + ': first card must be hook');
  if (c.length && c[c.length - 1].k !== 'done') bad.push(day + ': last card must be done');
  const chk = (id, h, p) => { if (wc(h) > 8) bad.push(day + ' ' + id + ': heading ' + wc(h) + ' words (max 8)'); if (p && wc(p) > 20) bad.push(day + ' ' + id + ': sentence ' + wc(p) + ' words (max 20)'); };
  c.forEach((x, i) => { if (x.k !== 'real' && x.k !== 'done') chk('card ' + (i + 1), x.h, x.p); if (x.k === 'guess') { const o = x.opts || []; if (!(o.length >= 2 && o.length <= 3 && x.why && x.right >= 0 && x.right < o.length && o.every(q => q.t && (q.text || MOCKS.includes(q.mock))))) bad.push(day + ' card ' + (i + 1) + ': guess needs 2 or 3 opts (text or known mock), a valid right index and why'); else o.forEach(q => { if (q.text && wc(q.text) > 12) bad.push(day + ' card ' + (i + 1) + ': option text over 12 words'); }); if (x.why && wc(x.why) > 26) bad.push(day + ' card ' + (i + 1) + ': why over 26 words'); }
    if (x.v && !VT.includes(x.v.type)) bad.push(day + ' card ' + (i + 1) + ': unknown visual ' + x.v.type);
    if (x.k === 'idea' && !x.v) bad.push(day + ' card ' + (i + 1) + ': idea card needs a visual (v)');
    if (x.k === 'hook' && !(x.gain && x.gain.length === 3 && x.gain.every(g => wc(g) <= 9))) bad.push(day + ' card ' + (i + 1) + ': hook needs 3 short gain lines (max 9 words each)');
    if (x.k === 'done' && !(x.takeaways && x.takeaways.length === 3 && x.takeaways.every(g => wc(g) <= 14))) bad.push(day + ' card ' + (i + 1) + ': done needs 3 takeaways (max 14 words each)'); });
  if (L.real && L.real.mock && !MOCKS.includes(L.real.mock)) bad.push(day + ': unknown real mock ' + L.real.mock);
  if (L.real && L.real.v && !VT.includes(L.real.v.type)) bad.push(day + ': unknown real visual ' + L.real.v.type);
  if (L.real && !L.real.mock && !L.real.v) bad.push(day + ': real needs a visual (v) or mock');
  if (L.real && L.real.also && wc(L.real.also) > 16) bad.push(day + ': real.also over 16 words');
  if (L.real) chk('real', L.real.h, L.real.p);
}
const n = Object.keys(window.DW_CARDS).filter(d => !only || (+d >= only[0] && +d <= only[1])).length;
console.log(bad.length ? bad.join('\n') : 'OK (' + n + ' lessons checked)');
