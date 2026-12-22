/* Inkblue tab dock: keeps --n, --i and --cols in step with the active tab.
   Usage: <div class="ib-dock"><a href="#" aria-current="page"><svg class="ib-icon">…</svg><span>Home</span></a>…</div> */
(function(){
function sync(d){var it=[].slice.call(d.children).filter(function(e){return e.matches('a,button')});var n=it.length,i=Math.max(0,it.findIndex(function(e){return e.getAttribute('aria-current')==='page'}));
  var act=parseFloat(getComputedStyle(d).getPropertyValue('--act'))||2.3;
  d.style.setProperty('--n',n);d.style.setProperty('--i',i);d.style.setProperty('--cols',it.map(function(_,k){return k===i?act+'fr':'1fr'}).join(' '));return it}
function init(d){var it=sync(d);it.forEach(function(a){a.addEventListener('click',function(e){if(a.getAttribute('href')==='#')e.preventDefault();it.forEach(function(x){x.removeAttribute('aria-current')});a.setAttribute('aria-current','page');sync(d)})})}
function all(){[].forEach.call(document.querySelectorAll('.ib-dock'),init)}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',all):all();
})();
