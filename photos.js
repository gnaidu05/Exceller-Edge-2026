// Small guest photo beside every name. Photos come from Supabase (passcode protected), never from this repository.
// Tap a photo to enlarge it. Guests without a photo get their initials.
(function(){
var map=null,busy=false;
function key(n){return String(n||'').toLowerCase().replace(/\(dr\.?\)|\b(dr|prof|air cmde)\b\.?/g,'').replace(/[^a-z]/g,'')}
var css=document.createElement('style');
css.textContent='.has-av{position:relative;padding-left:52px!important;min-height:58px}'
+'.av{position:absolute;left:0;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;background:#e3eef6;color:#0b5a86;font:700 14px/44px system-ui;text-align:center;overflow:hidden;user-select:none}'
+'.av img{display:block;width:100%;height:100%;object-fit:cover;cursor:zoom-in}'
+'.zoom{position:fixed;inset:0;z-index:999;background:rgba(8,28,45,.85);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#fff;font:700 18px system-ui;text-align:center;padding:16px}'
+'.zoom img{width:min(256px,80vw);border-radius:16px}';
document.head.appendChild(css);
window.guestPhoto=function(name){return map&&map[key(name)]||''};
function zoom(src,name){var z=document.createElement('div');z.className='zoom';var i=document.createElement('img');i.src=src;i.alt='';var t=document.createElement('div');t.textContent=name;z.appendChild(i);z.appendChild(t);z.onclick=function(){z.remove()};document.body.appendChild(z)}
function decorate(){if(!map)return;document.querySelectorAll('.row,.guest').forEach(function(row){
if(row.querySelector('.av'))return;var el=row.querySelector('.name')||row.querySelector('b');if(!el)return;
var name=el.textContent.trim(),src=map[key(name)],av=document.createElement('span');av.className='av';
if(src){var i=document.createElement('img');i.src=src;i.alt=name;i.onclick=function(){zoom(src,name)};av.appendChild(i)}
else av.textContent=name.replace(/\(dr\.?\)|\b(dr|prof|air cmde)\b\.?/gi,'').split(/[^A-Za-z]+/).filter(Boolean).slice(0,2).map(function(w){return w[0].toUpperCase()}).join('');
row.classList.add('has-av');row.appendChild(av)})}
function use(list){var m={};list.forEach(function(p){p.k.forEach(function(k){m[k]='data:image/jpeg;base64,'+p.i})});map=m;decorate()}
async function load(){if(map||busy)return;var code=sessionStorage.eeCode;if(!code)return;busy=true;
try{var h={apikey:SUPABASE_KEY,'Content-Type':'application/json'};if(SUPABASE_KEY.startsWith('eyJ'))h.Authorization='Bearer '+SUPABASE_KEY;
var r=await fetch(SUPABASE_URL+'/rest/v1/rpc/ee_photo_list',{method:'POST',headers:h,body:JSON.stringify({p_code:code})});
if(r.ok){var list=await r.json();if(list.length){try{sessionStorage.eePhotos=JSON.stringify(list)}catch(e){}use(list);clearInterval(timer)}}}catch(e){}busy=false}
var timer=setInterval(load,3000);
new MutationObserver(decorate).observe(document.body,{childList:true,subtree:true});
try{if(sessionStorage.eePhotos&&sessionStorage.eeCode){use(JSON.parse(sessionStorage.eePhotos));clearInterval(timer)}else setTimeout(load,800)}catch(e){setTimeout(load,800)}
})();
