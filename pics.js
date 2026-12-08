// Shared by the Photo desk and My Campus pages. Uses the page's SUPABASE_URL, SUPABASE_KEY and getCode().
const $=id=>document.getElementById(id);
function esc(x){return String(x||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
async function rpc(fn,body){let h={apikey:SUPABASE_KEY,'Content-Type':'application/json'};if(SUPABASE_KEY.startsWith('eyJ'))h.Authorization='Bearer '+SUPABASE_KEY;
let r=await fetch(SUPABASE_URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:h,body:JSON.stringify(Object.assign({p_code:getCode()},body))}),t=await r.text(),j=t?JSON.parse(t):null;
if(!r.ok)throw Error((j&&j.code==='PGRST202')?'Photo desk is not set up in Supabase yet':(j&&j.message)||'Server error '+r.status);return j}
function nameKey(n){return String(n||'').toLowerCase().replace(/\(dr\.?\)|\b(dr|prof|air cmde)\b\.?/g,'').replace(/[^a-z]/g,'')}
let fileGuests=null;
async function guestList(extra){if(!fileGuests){let r=await fetch('Guest%20list.xlsx');if(!r.ok)throw Error('Could not load the guest list');let wb=XLSX.read(await r.arrayBuffer(),{type:'array'});
fileGuests=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:''}).filter(x=>x['Full Name']).map(x=>({id:'r'+x['Sr.No'],name:String(x['Full Name']).trim(),college:String(x['College Name']||'').trim()}))}
return fileGuests.concat((extra||[]).map(e=>({id:e.id,name:e.name,college:e.grp||''})))}
const thumbCache=new Map();
async function thumbs(ids){let need=ids.filter(i=>!thumbCache.has(i));for(let i=0;i<need.length;i+=40)(await rpc('ee_shot_thumbs',{p_ids:need.slice(i,i+40)})).forEach(t=>thumbCache.set(t.id,'data:image/jpeg;base64,'+t.thumb))}
function fillThumbs(){document.querySelectorAll('img[data-pic]').forEach(i=>{let s=thumbCache.get(+i.dataset.pic);if(s&&i.getAttribute('src')!==s)i.src=s})}
async function viewPhoto(id,buttons){let z=document.createElement('div');z.className='viewer';z.innerHTML='<img alt="" src="'+(thumbCache.get(id)||'')+'"><div class="acts"></div>';
let acts=z.querySelector('.acts');(buttons||[]).concat([['✕ Close','soft',null]]).forEach(([label,cls,fn])=>{let b=document.createElement('button');b.textContent=label;b.className=cls;b.onclick=async()=>{z.remove();if(fn)try{await fn()}catch(e){alert(e.message)}};acts.appendChild(b)});
document.body.appendChild(z);try{z.querySelector('img').src='data:image/jpeg;base64,'+await rpc('ee_shot_full',{p_id:id})}catch(e){}}
