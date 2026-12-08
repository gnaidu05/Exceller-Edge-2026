// Shared layout helpers: laptop navigation bar and a progress bar under "x of y" totals.
(function(){
var links=[['./','Dashboard'],['breakfast.html','Breakfast'],['ase.html','ASE guests'],['cab.html','Cabs'],['dinner.html','Dinner'],['bus.html','Bus pickup'],['breakout.html','Breakouts'],['dbus.html','Dinner bus'],['photodesk.html','Photos'],['event.html?view=gate','Gate'],['event.html?view=reception','Reception'],['event.html?view=manage','Guest list']];
var here=location.pathname.split('/').pop()||'./',view=new URLSearchParams(location.search).get('view')||(here==='event.html'?'gate':'');
var nav=document.createElement('nav');nav.className='topnav';
nav.innerHTML='<div><b>Capgemini <span>Exceller Edge</span></b>'+links.map(function(l){var p=l[0].split('?'),v=(p[1]||'').replace('view=',''),on=(p[0]===here||(here==='index.html'&&p[0]==='./'))&&v===view;return '<a href="'+l[0]+'"'+(on?' class="on"':'')+'>'+l[1]+'</a>'}).join('')+'</div>';
document.body.insertBefore(nav,document.body.firstChild);
var t=document.getElementById('total');
if(t&&t.parentNode.classList.contains('meta')){var bar=document.createElement('div');bar.className='bar';bar.innerHTML='<i></i>';t.parentNode.appendChild(bar);
var draw=function(){var m=t.textContent.match(/(\d+) of (\d+)/);bar.firstChild.style.width=(m&&+m[2]?100*m[1]/m[2]:0)+'%'};new MutationObserver(draw).observe(t,{childList:true});draw()}
})();
