// Gate QR scanner. Uses call(), data, staff, refresh(), esc() and tm() from event.html.
(function(){
var box=null,video=null,stream=null,timer=null,busy=false,canvas=document.createElement('canvas');
function $(s){return box.querySelector(s)}
function close(){clearTimeout(timer);if(stream)stream.getTracks().forEach(function(t){t.stop()});stream=null;if(box)box.remove();box=null;busy=false}
function result(title,sub,g,tone,undoId){var src=g&&window.guestPhoto?guestPhoto(g.name):'';
$('.res').innerHTML=(src?'<img alt="" src="'+src+'">':'')+'<h2 style="color:'+tone+'">'+esc(title)+'</h2>'+(g?'<b>'+esc(g.name)+'</b><div>'+esc(g.group)+'</div>':'')+'<div class="small">'+esc(sub)+'</div><button class="primary" data-a="next">Scan next</button>'+(undoId?'<button class="soft" data-a="undo" data-id="'+esc(undoId)+'">↩ Wrong person · Undo</button>':'');
$('.res').hidden=false;try{navigator.vibrate&&navigator.vibrate(150)}catch(e){}}
async function found(text){busy=true;var m=/^EE26:([\w-]+)$/.exec(text.trim());
if(!m)return result('Not an event pass','Search the guest by name instead.',null,'#b42318');
var id=m[1];$('.msg').textContent='Checking in…';
try{await refresh();var g=data.find(function(x){return x.id===id});
if(!g)return result('Not on the guest list','Search the guest by name instead.',null,'#b42318');
if(g.in)return result('Already checked in','At '+tm(g.in)+' by '+g.by,g,'#9a6700');
var r=await call('checkIn',id,staff);if(r.already)return result('Already checked in','',g,'#9a6700');
result('✓ Checked in','Check that the face matches.',g,'#08764d',id);refresh()}
catch(e){result('Not checked in',e.message,null,'#b42318')}}
function tick(){if(!box)return;if(!busy&&video.readyState>=2&&video.videoWidth){var k=Math.min(1,800/video.videoWidth);canvas.width=video.videoWidth*k;canvas.height=video.videoHeight*k;var x=canvas.getContext('2d',{willReadFrequently:true});x.drawImage(video,0,0,canvas.width,canvas.height);
var q=jsQR(x.getImageData(0,0,canvas.width,canvas.height).data,canvas.width,canvas.height);if(q&&q.data)found(q.data)}timer=setTimeout(tick,150)}
function library(){return window.jsQR?Promise.resolve():new Promise(function(ok,no){var s=document.createElement('script');s.src='lib/jsQR.js';s.onload=ok;s.onerror=function(){s.remove();no(Error('Scanner did not load'))};document.head.appendChild(s)})}
window.scanQR=async function(){if(box)return;box=document.createElement('div');box.id='scanner';
box.innerHTML='<video playsinline muted autoplay></video><div class="msg">Starting camera…</div><div class="res" hidden></div><button class="soft" data-a="close">✕ Close scanner</button>';
box.onclick=async function(e){var a=e.target.dataset.a;if(a==='close')close();else if(a==='next'){$('.res').hidden=true;$('.msg').textContent='Point the camera at the QR code';setTimeout(function(){busy=false},600)}
else if(a==='undo'){try{await call('undo',e.target.dataset.id,false);await refresh();result('Check-in undone','Search the guest by name.',null,'#9a6700')}catch(x){result('Could not undo',x.message,null,'#b42318')}}};
document.body.appendChild(box);video=$('video');var mine=box;
try{await library();var s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});if(box!==mine){s.getTracks().forEach(function(t){t.stop()});return}stream=s;video.srcObject=s;await video.play();$('.msg').textContent='Point the camera at the QR code';tick()}
catch(e){if(box===mine)$('.msg').textContent=/Scanner/.test(e.message)?e.message+'. Reload the page.':'Camera blocked or not available. Allow camera access, or search by name.'}};
})();
