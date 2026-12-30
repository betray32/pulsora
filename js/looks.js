/* Doki Academia · looks. The ◐ button opens a panel with several looks in the spirit of the two originals
   (Nebula light / dark): a cool grey, a graphite night, a GitHub-like code look and a clean light one.
   The choice can be remembered on this device; the course and the apps share it (same key, same origin). */
(function(){
'use strict';
var LOOKS=[
 {id:'nebula-light',mode:'light',sw:['#f3f0ff','#7a3cf0','#d63fc0']},
 {id:'nebula-dark',mode:'dark',sw:['#1c1939','#a88cf0','#df7fca']},
 {id:'mist',mode:'light',sw:['#eef0f4','#5a55d6','#c2449f']},
 {id:'graphite',mode:'dark',sw:['#1b1c1f','#9fb4c7','#d7b07a']},
 {id:'umbreon',mode:'dark',sw:['#0d1018','#f4d35e','#83b8eb']},
 {id:'code',mode:'dark',sw:['#14191c','#5fd38d','#3fb6a8']},
 {id:'clean',mode:'light',sw:['#ffffff','#4f46e5','#db2777']},
 {id:'forest',mode:'light',sw:['#f1f6f5','#002828','#0f7b6c']},
 {id:'ocean',mode:'light',sw:['#f0f5fb','#11386b','#2f80c9']},
 {id:'wine',mode:'light',sw:['#faf3f2','#280000','#b3261e']}
];
var T={
 es:{title:'Elige un look',remember:'Recordar en este dispositivo',close:'Cerrar',names:{'nebula-light':'Nebula claro','nebula-dark':'Nebula oscuro',mist:'Niebla gris',graphite:'Grafito',umbreon:'Umbreon',code:'Código',clean:'Limpio',forest:'Bosque',ocean:'Océano',wine:'Vino'},notes:{'nebula-light':'El original, lavanda','nebula-dark':'El original, cielo nocturno',mist:'Claro en grises fríos',graphite:'Oscuro en grises',umbreon:'Noche profunda, anillos dorados y luz lunar',code:'Terminal suave: verdes y letra de código',clean:'Blanco, mínimo y sin adornos',forest:'Claro con verde profundo',ocean:'Claro con azul y celeste',wine:'Claro con rojo vino'}},
 en:{title:'Choose a look',remember:'Remember on this device',close:'Close',names:{'nebula-light':'Nebula light','nebula-dark':'Nebula dark',mist:'Grey mist',graphite:'Graphite',umbreon:'Umbreon',code:'Code',clean:'Clean',forest:'Forest',ocean:'Ocean',wine:'Wine'},notes:{'nebula-light':'The original, lavender','nebula-dark':'The original, night sky',mist:'Light in cool greys',graphite:'Dark in greys',umbreon:'Deep night, golden rings and moonlight',code:'Soft terminal: greens and code type',clean:'White, minimal, no frills',forest:'Light with deep green',ocean:'Light with blue and sky blue',wine:'Light with wine red'}},
 pt:{title:'Escolha um visual',remember:'Lembrar neste dispositivo',close:'Fechar',names:{'nebula-light':'Nebula claro','nebula-dark':'Nebula escuro',mist:'Névoa cinza',graphite:'Grafite',umbreon:'Umbreon',code:'Código',clean:'Limpo',forest:'Floresta',ocean:'Oceano',wine:'Vinho'},notes:{'nebula-light':'O original, lavanda','nebula-dark':'O original, céu noturno',mist:'Claro em cinzas frios',graphite:'Escuro em cinzas',umbreon:'Noite profunda, anéis dourados e luar',code:'Terminal suave: verdes e fonte de código',clean:'Branco, mínimo e sem enfeites',forest:'Claro com verde profundo',ocean:'Claro com azul e celeste',wine:'Claro com vermelho vinho'}}
};
var KEY='doki-look',REM='doki-look-remember';
var lang=(document.documentElement.lang||'es').slice(0,2),t=T[lang]||T.es;
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){return null;}}
function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v);}catch(e){return null;}}
function byId(id){if(id==='github')id='code';for(var i=0;i<LOOKS.length;i++)if(LOOKS[i].id===id)return LOOKS[i];return null;}
function remembering(){return location.protocol==='doki:'||ls(REM)!=='0';}
function stored(){return byId(ss(KEY)||ls(KEY));}
function current(){return document.documentElement.dataset.look||(document.documentElement.dataset.theme==='dark'?'nebula-dark':'nebula-light');}
function apply(id){var l=byId(id);if(!l)return;var h=document.documentElement;h.dataset.look=l.id;h.dataset.theme=l.mode;h.style.colorScheme=l.mode;
 var m=document.querySelector('meta[name=theme-color]');if(m)m.setAttribute('content',l.sw[0]);}
function choose(id){apply(id);if(remembering()){ls(KEY,id);ss(KEY,null);}else{ss(KEY,id);ls(KEY,null);}paint();}
var panel=null,anchor=null;
function paint(){if(!panel)return;var cur=current();panel.querySelectorAll('[data-look-pick]').forEach(function(b){var on=b.getAttribute('data-look-pick')===cur;b.setAttribute('aria-pressed',String(on));});var cb=panel.querySelector('input');if(cb){cb.checked=remembering();cb.disabled=location.protocol==='doki:';}}
function place(){if(!panel||!anchor||panel.hidden)return;var z=parseFloat(getComputedStyle(document.documentElement).zoom)||1,m=12,r=anchor.getBoundingClientRect(),vw=document.documentElement.clientWidth*z;
 vw=Math.min(innerWidth,vw);panel.style.maxWidth=Math.max(0,(vw-2*m)/z)+'px';panel.style.maxHeight=Math.max(0,(innerHeight-2*m)/z)+'px';
 var w=panel.getBoundingClientRect().width,h=panel.getBoundingClientRect().height,left=Math.max(m,Math.min(r.right-w,vw-w-m)),top=r.bottom+8;if(top+h>innerHeight-m)top=Math.max(m,innerHeight-h-m);panel.style.left=left/z+'px';panel.style.top=top/z+'px';}

function build(){panel=document.createElement('div');panel.className='look-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label',t.title);panel.hidden=true;
 panel.innerHTML='<div class="look-head"><strong>'+t.title+'</strong><button type="button" class="look-x" data-look-close aria-label="'+t.close+'">×</button></div><div class="look-grid">'+LOOKS.map(function(l){return '<button type="button" class="look-opt" data-look-pick="'+l.id+'" aria-pressed="false"><span class="look-sw">'+l.sw.map(function(c){return '<i style="background:'+c+'"></i>';}).join('')+'</span><b>'+t.names[l.id]+'</b><small>'+t.notes[l.id]+'</small></button>';}).join('')+'</div><label class="look-rem"><input type="checkbox"> '+t.remember+'</label>';
 document.body.appendChild(panel);
 panel.addEventListener('click',function(e){var p=e.target.closest('[data-look-pick]');if(p){choose(p.getAttribute('data-look-pick'));return;}if(e.target.closest('[data-look-close]'))close();});
 panel.querySelector('input').addEventListener('change',function(e){ls(REM,e.target.checked?'1':'0');var cur=current();if(e.target.checked){ls(KEY,cur);ss(KEY,null);}else{ss(KEY,cur);ls(KEY,null);}});
}
function open(btn){var next=(document.documentElement.lang||'es').slice(0,2);if(next!==lang){lang=next;t=T[lang]||T.es;if(panel){panel.remove();panel=null;}}if(!panel)build();anchor=btn;if(!panel.hidden){close();return;}panel.hidden=false;paint();place();var on=panel.querySelector('[aria-pressed=true]')||panel.querySelector('.look-opt');if(on)on.focus();}
function close(){if(panel)panel.hidden=true;if(anchor)try{anchor.focus();}catch(e){}}
// The original light/dark buttons now open the panel (capture phase, before their own handlers)
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#theme-toggle,#theme,[data-look-open]');if(b){e.preventDefault();e.stopPropagation();open(b);return;}
 if(panel&&!panel.hidden&&!panel.contains(e.target))close();},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&panel&&!panel.hidden)close();});
addEventListener('resize',place);addEventListener('scroll',place,true);
// Apply the remembered look once the page has set its own theme
function init(){var s=stored();if(s)apply(s.id);}
addEventListener('storage',function(e){if(e.key===KEY||e.key===REM){init();paint();}});
new MutationObserver(function(){var id=document.documentElement.dataset.look,l=byId(id);if(l&&document.documentElement.dataset.theme!==l.mode)apply(id);}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
init();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(init,0);});else setTimeout(init,0);

// One stable icon for the appearance picker in every product and skin.
function appearanceButton(){document.querySelectorAll('#theme-toggle,#theme,[data-look-open]').forEach(function(b){
 var label={es:'Cambiar apariencia',en:'Change appearance',pt:'Mudar aparência'}[lang]||'Change appearance';
 function draw(){var dark=document.documentElement.dataset.theme==='dark',existing=b.querySelector('svg[data-appearance-icon]');if(existing&&existing.dataset.appearanceIcon===String(dark))return;b.innerHTML='<svg data-appearance-icon viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M5.6 18.4 18.4 5.6"/></svg>';var svg=b.querySelector('svg');svg.dataset.appearanceIcon=String(dark);if(dark)svg.innerHTML='<path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>';}
 var rootObserver=new MutationObserver(draw);rootObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','data-look']});draw();b.setAttribute('aria-label',label);b.title=label;
 new MutationObserver(draw).observe(b,{childList:true});
 });}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',appearanceButton);else appearanceButton();
window.DokiLooks={apply:apply,choose:choose,current:current,open:open,looks:LOOKS.map(function(l){return l.id;})};
})();

/* Host toolbar bridge: postMessage also works for local file:// embeds. */
(function(){if(window===parent&&!window.__dokiBarHost)return;var ready=false,timer;function snapshot(){var A=window.Academy,k=A&&A.keyState&&A.keyState(),i=A&&A.inst&&A.inst();parent.postMessage({dokiToolbar:1,type:'state',tonic:k?k.tonic:null,instrument:i||null,options:[].map.call(document.querySelectorAll('.tonic-pop button[data-tonic]'),function(b){return {note:b.dataset.tonic,mode:b.dataset.km,text:b.textContent};}),home:!!document.querySelector('[data-home]'),search:!!document.querySelector('[data-qs-open]'),look:document.documentElement.dataset.look||null},'*');}
function schedule(){clearTimeout(timer);timer=setTimeout(snapshot,60);}
addEventListener('message',function(e){if(e.source!==parent||!e.data||e.data.dokiToolbar!==1)return;var d=e.data;if(d.type==='ready'&&!ready){ready=true;document.documentElement.classList.add('host-toolbar');snapshot();}if(d.type==='instrument'){var b=document.querySelector('.inst-switch [data-inst="'+d.value+'"]');if(b)b.click();schedule();}if(d.type==='tonic'){var b=[].find.call(document.querySelectorAll('.tonic-pop button[data-tonic]'),function(b){return b.dataset.tonic===d.value&&b.dataset.km===d.mode;});if(b)b.click();schedule();}if(d.type==='action'){var b=document.querySelector(d.value==='home'?'[data-home]':'[data-qs-open]');if(b)b.click();}if(d.type==='look'&&window.DokiLooks)DokiLooks.choose(d.value);});
var style=document.createElement('style');style.textContent=(window===parent?'html.host-toolbar .topbar,html.host-toolbar #bar{display:none!important}':'html.host-toolbar .topbar,html.host-toolbar #bar,html.host-toolbar .hero,html.host-toolbar .page-heading{display:none!important}html.host-toolbar main{padding-top:12px!important}');document.head.append(style);new MutationObserver(function(){if(ready)schedule();}).observe(document.documentElement,{attributes:true,attributeFilter:['data-inst']});document.addEventListener('click',function(e){if(e.target.closest('[data-inst],[data-tonic]'))schedule();});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',snapshot);else snapshot();
})();
