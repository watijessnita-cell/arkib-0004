/* ARKIB 00:04 — lapisan interaksi sinematik. Tidak mengubah kandungan asal. */
(()=>{'use strict';
 if(window.__ARKIB_LIVING__) return; window.__ARKIB_LIVING__=true;
 const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
 const root=document.documentElement;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const $=(s,r=document)=>r.querySelector(s);
 const create=(tag,cls,html)=>{const e=document.createElement(tag);e.className=cls;if(html)e.innerHTML=html;return e;};

 // Popup kontekstual hanya muncul apabila tetikus menyentuh elemen; tiada panel yang mengejar cursor sepanjang masa.
 const tip=create('div','arkib-hover-tip',''); tip.setAttribute('role','status');tip.setAttribute('aria-hidden','true');
 const tipText=create('span','arkib-hover-tip__text'); const tipSpark=create('span','arkib-hover-tip__spark','✦');tip.append(tipSpark,tipText);
 const mount=()=>{if(document.body&&!tip.isConnected)document.body.appendChild(tip);};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
 let tipTarget=null,tipTimer=0,lastX=0,lastY=0,lastParticle=0;
 const meaningful='a,button,[role="button"],input,select,textarea,label,summary,[data-arkib-pop],.pb-rise,.dc-mbox,.dc-card,.card,article,figure,h1,h2,h3,h4,img,section,nav,header,main,aside';
 function labelFor(el){let t=(el.getAttribute('aria-label')||el.getAttribute('data-arkib-pop')||el.getAttribute('title')||el.innerText||el.alt||'').replace(/\s+/g,' ').trim();if(!t){if(el.matches('a'))t='Buka petunjuk';else if(el.matches('button,[role="button"]'))t='Pilih tindakan';else if(el.matches('img,figure'))t='Lihat artifak';else t='Petunjuk arkib';}return t.length>58?t.slice(0,55)+'…':t;}
 function showTip(el,x,y){if(!tip.isConnected)mount();if(!tip.isConnected)return;tipTarget=el;tipText.textContent=labelFor(el);tip.classList.add('is-visible');tip.setAttribute('aria-hidden','false');positionTip(x,y);clearTimeout(tipTimer);}
 function positionTip(x,y){const pad=14,w=tip.offsetWidth||160,h=tip.offsetHeight||34;let left=x+18,top=y+18;if(left+w>innerWidth-pad)left=x-w-18;if(top+h>innerHeight-pad)top=y-h-18;tip.style.left=Math.max(pad,left)+'px';tip.style.top=Math.max(pad,top)+'px';}
 function hideTip(){tip.classList.remove('is-visible');tip.setAttribute('aria-hidden','true');tipTarget=null;}
 if(fine){
  document.addEventListener('pointerover',e=>{const el=e.target.closest?.(meaningful);if(el&&el!==tip&& !el.contains(e.relatedTarget))showTip(el,e.clientX,e.clientY);},{passive:true});
  document.addEventListener('pointermove',e=>{lastX=e.clientX;lastY=e.clientY;if(tipTarget&&tipTarget.isConnected)positionTip(lastX,lastY);
   root.style.setProperty('--arkib-mx',lastX+'px');root.style.setProperty('--arkib-my',lastY+'px');
   const stage=$('#dc-stage');if(stage){const dx=((lastX/innerWidth)-.5)*-1.5,dy=((lastY/innerHeight)-.5)*-1.2;root.style.setProperty('--arkib-px',dx.toFixed(2)+'px');root.style.setProperty('--arkib-py',dy.toFixed(2)+'px');}
   const now=performance.now();if(!reduced&&now-lastParticle>34){lastParticle=now;const p=create('i','arkib-trail-particle');p.style.left=lastX+'px';p.style.top=lastY+'px';p.style.setProperty('--tx',(Math.random()*28-14)+'px');p.style.setProperty('--ty',(Math.random()*-28-8)+'px');document.body.appendChild(p);p.addEventListener('animationend',()=>p.remove(),{once:true});}
   if(!reduced&&now-(window.__arkibLastPop||0)>145){window.__arkibLastPop=now;const pop=create('i','arkib-cursor-pop');pop.style.left=lastX+'px';pop.style.top=lastY+'px';document.body.appendChild(pop);pop.addEventListener('animationend',()=>pop.remove(),{once:true});}
  },{passive:true});
  document.addEventListener('pointerout',e=>{const el=e.target.closest?.(meaningful);if(el&&!el.contains(e.relatedTarget))hideTip();},{passive:true});
  document.addEventListener('pointerleave',hideTip,{passive:true});
 }

 // Kenal pasti panel mesej muka utama dan kad-kad sedia ada supaya kelihatan berlapis serta hidup.
 function enhancePanels(){
  const p=[...document.querySelectorAll('p')].find(x=>x.textContent.includes('Sebuah perpustakaan lama.')&&x.textContent.includes('misteri'));
  if(p){const panel=p.parentElement?.parentElement;if(panel)panel.classList.add('arkib-living-message');}
  document.querySelectorAll('.pb-rise,.dc-mbox,.dc-card,article,figure,[role="dialog"]').forEach((el,i)=>{if(!el.classList.contains('arkib-no-depth')){el.classList.add('arkib-depth-card');el.style.setProperty('--arkib-float-delay',((i%7)*-.42)+'s');}});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',enhancePanels,{once:true});else enhancePanels();
 const observer=new MutationObserver(()=>enhancePanels());
 if(document.documentElement)observer.observe(document.documentElement,{childList:true,subtree:true});

 // Berlian kemajuan asal (◆) berkilau tanpa menukar teks atau bilangan.
 function animateGems(){
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const nodes=[];
  while(walker.nextNode()){const n=walker.currentNode;if(n.nodeValue.includes('◆')&&!n.parentElement?.closest('script,style,.arkib-gem'))nodes.push(n);}
  nodes.forEach(n=>{const frag=document.createDocumentFragment();for(const ch of n.nodeValue){if(ch==='◆'){const s=create('span','arkib-gem','◆');frag.appendChild(s);}else frag.appendChild(document.createTextNode(ch));}n.parentNode?.replaceChild(frag,n);});
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',animateGems,{once:true});else animateGems();
 const gemObserver=new MutationObserver(()=>animateGems());if(document.documentElement)gemObserver.observe(document.documentElement,{childList:true,subtree:true});

 // Audio global: kelantangan dan status bunyi disimpan supaya tidak perlu dilaraskan semula pada setiap halaman.
 const STORE_VOL='arkib00_audio_volume_v2', STORE_ON='arkib00_audio_enabled_v2';
 // Halaman permainan menggunakan audio terbina dalam; kawalan audio global tidak dipaparkan di sini.
 const isGamePage=/\/games\//i.test(location.pathname);
 let audioCtx=null,masterBus=null,soundOn=localStorage.getItem(STORE_ON)==='1';
 let volumeValue=Number(localStorage.getItem(STORE_VOL));if(!Number.isFinite(volumeValue))volumeValue=42;volumeValue=Math.max(0,Math.min(100,volumeValue))/100;
 const effectScript=document.currentScript;
 const ambientURL=effectScript?new URL('../assets/arkib-ambient-misteri.wav',effectScript.src).href:new URL('assets/arkib-ambient-misteri.wav',location.href).href;
 const ambientAudio=new Audio(ambientURL);ambientAudio.loop=true;ambientAudio.preload='auto';ambientAudio.volume=volumeValue;
 // Simpan kedudukan trek sebelum navigasi dan sambung dari kedudukan itu pada halaman seterusnya.
 // Navigasi HTML tradisional tetap menyebabkan jeda singkat ketika dokumen baharu dimuatkan.
 const STORE_TIME='arkib00_audio_time_v2';
 const savedTime=Number(sessionStorage.getItem(STORE_TIME));
 if(Number.isFinite(savedTime)&&savedTime>=0){
  ambientAudio.addEventListener('loadedmetadata',()=>{
   if(Number.isFinite(ambientAudio.duration)&&ambientAudio.duration>0){
    const target=savedTime%ambientAudio.duration;
    try{ambientAudio.currentTime=target;}catch(_){}
   }
  },{once:true});
 }
 ambientAudio.addEventListener('timeupdate',()=>{
  if(Number.isFinite(ambientAudio.currentTime))sessionStorage.setItem(STORE_TIME,String(ambientAudio.currentTime));
 });
 window.addEventListener('pagehide',()=>{
  if(Number.isFinite(ambientAudio.currentTime))sessionStorage.setItem(STORE_TIME,String(ambientAudio.currentTime));
 });
 function audio(){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;if(!audioCtx){audioCtx=new AC();masterBus=audioCtx.createGain();masterBus.gain.value=volumeValue;masterBus.connect(audioCtx.destination);}if(audioCtx.state==='suspended')audioCtx.resume();return audioCtx;}
 function setVolume(v){volumeValue=Math.max(0,Math.min(100,Number(v)||0))/100;localStorage.setItem(STORE_VOL,String(Math.round(volumeValue*100)));ambientAudio.volume=volumeValue;if(masterBus&&audioCtx)masterBus.gain.setTargetAtTime(volumeValue,audioCtx.currentTime,.035);if(volumeOutput)volumeOutput.textContent=Math.round(volumeValue*100)+'%';if(volumeSlider)volumeSlider.value=String(Math.round(volumeValue*100));}
 function startAmbient(){if(isGamePage)return;ambientAudio.volume=volumeValue;if(!ambientAudio.paused)return;const promise=ambientAudio.play();if(promise&&promise.catch)promise.catch(()=>{if(soundLabel)soundLabel.textContent='KLIK UNTUK SAMBUNG AUDIO';});}
 function stopAmbient(){ambientAudio.pause();}
 function clickTone(kind='click'){
  const c=audio();if(!c||!soundOn||!masterBus)return;const now=c.currentTime;
  const notes=kind==='select'?[784,1046.5,1318.5]:[587.33,783.99];
  notes.forEach((hz,i)=>{const o=c.createOscillator(),g=c.createGain();o.type=i?'triangle':'sine';o.frequency.setValueAtTime(hz,now);o.frequency.exponentialRampToValueAtTime(hz*(kind==='select'?1.16:.82),now+.16);g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime((kind==='select'?.075:.06)/(i?1.7:1),now+.014);g.gain.exponentialRampToValueAtTime(.0001,now+.28);o.connect(g);g.connect(masterBus);o.start(now);o.stop(now+.29);});
 }
 const audioPanel=create('div','arkib-audio-panel');
 const sound=create('button','arkib-sound-toggle','<span class="arkib-sound-toggle__icon">♫</span>');sound.type='button';sound.setAttribute('aria-expanded','false');sound.setAttribute('aria-controls','arkib-audio-controls');sound.setAttribute('aria-label','Buka kawalan audio');
 const controls=create('div','arkib-audio-controls');controls.id='arkib-audio-controls';controls.setAttribute('aria-hidden','true');
 const mute=create('button','arkib-mute-toggle','');mute.type='button';
 const volume=create('label','arkib-volume');volume.innerHTML='<span>KELANTANGAN</span><input type="range" min="0" max="100" value="42" step="1" aria-label="Laraskan kelantangan bunyi"><output>42%</output>';
 const volumeSlider=volume.querySelector('input'),volumeOutput=volume.querySelector('output');
 controls.append(mute,volume);audioPanel.append(sound,controls);
 let panelOpen=false;
 function setPanelOpen(open){panelOpen=!!open;audioPanel.classList.toggle('is-expanded',panelOpen);sound.setAttribute('aria-expanded',String(panelOpen));sound.setAttribute('aria-label',panelOpen?'Tutup kawalan audio':'Buka kawalan audio');controls.setAttribute('aria-hidden',String(!panelOpen));}
 function paintAudio(){sound.classList.toggle('is-on',soundOn);sound.title=soundOn?'Audio sedang dimainkan':'Audio dimatikan';mute.textContent=soundOn?'MATIKAN BUNYI':'HIDUPKAN BUNYI';mute.setAttribute('aria-pressed',String(soundOn));mute.classList.toggle('is-muted',!soundOn);audioPanel.style.setProperty('--arkib-volume-level',Math.round(volumeValue*100)+'%');}
 function mountSound(){if(!isGamePage&&document.body&&!audioPanel.isConnected)document.body.appendChild(audioPanel);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountSound,{once:true});else mountSound();
 setVolume(Math.round(volumeValue*100));paintAudio();setPanelOpen(false);
 volumeSlider.addEventListener('input',()=>{setVolume(volumeSlider.value);paintAudio();});
 sound.addEventListener('click',()=>{setPanelOpen(!panelOpen);if(soundOn)clickTone('select');});
 mute.addEventListener('click',()=>{soundOn=!soundOn;localStorage.setItem(STORE_ON,soundOn?'1':'0');paintAudio();if(soundOn){audio();startAmbient();clickTone('select');}else stopAmbient();});
 // Jika audio pernah dihidupkan, cuba sambung secara automatik pada halaman seterusnya.
 if(soundOn&&!isGamePage){const resume=()=>{audio();startAmbient();};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',resume,{once:true});else resume();}
 document.addEventListener('click',e=>{if(e.target.closest('.arkib-audio-panel'))return;const el=e.target.closest('button,a,[role="button"],input,select,summary,[data-arkib-pop]');if(el&&soundOn)clickTone(el.matches('select,input[type="radio"],input[type="checkbox"]')?'select':'click');},{capture:true});
 document.addEventListener('change',e=>{if(soundOn&&e.target.matches('select,input[type="radio"],input[type="checkbox"]'))clickTone('select');},{capture:true});

 // Watak Penjaga Arkib: ilustrasi PNG lutsinar yang timbul, bergetar dan memberi reaksi apabila pointer menghampiri.
 const character=create('div','arkib-guardian','<span class="arkib-guardian__halo"></span><img class="arkib-guardian__image" src="'+new URL('../assets/penjaga-arkib.png',effectScript.src).href+'" alt="Penjaga Arkib"><span class="arkib-guardian__bubble">Penjaga Arkib menyedari kehadiranmu…</span><span class="arkib-guardian__spark">✦</span>');
 character.setAttribute('aria-label','Penjaga Arkib');
 function mountCharacter(){if(/\/games\/eksplorasi/i.test(location.pathname))return;/* Permainan 2 (Eksplorasi Arkib) tanpa watak Penjaga Arkib */if(document.body&&!character.isConnected)document.body.appendChild(character);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountCharacter,{once:true});else mountCharacter();
 let guardianActive=false,guardianCooldown=0;
 function wakeGuardian(){if(!character.isConnected)mountCharacter();character.classList.add('is-awake');clearTimeout(guardianCooldown);guardianCooldown=setTimeout(()=>character.classList.remove('is-awake'),1250);}
 character.addEventListener('pointerenter',wakeGuardian,{passive:true});
 if(fine)document.addEventListener('pointermove',e=>{const r=character.getBoundingClientRect();const cx=r.left+r.width/2,cy=r.top+r.height/2;const d=Math.hypot(e.clientX-cx,e.clientY-cy);if(d<190){if(!guardianActive){guardianActive=true;wakeGuardian();}}else guardianActive=false;},{passive:true});
 character.addEventListener('click',()=>{wakeGuardian();if(soundOn)clickTone('select');});
 // Watak murid lelaki (pelita): kedudukan kanan atas butang audio; saiz dan kesan sama seperti Penjaga Arkib.
 const murid=create('div','arkib-guardian arkib-guardian--murid','<span class="arkib-guardian__halo"></span><img class="arkib-guardian__image" src="'+new URL('../assets/jantan-C.png',effectScript.src).href+'" alt="Penyiasat Muda"><span class="arkib-guardian__bubble">Cahaya ini akan menunjukkan jalan…</span><span class="arkib-guardian__spark">✦</span>');
 murid.setAttribute('aria-label','Penyiasat Muda');
 function mountMurid(){if(/\/games\//i.test(location.pathname)||/admin\.html/i.test(location.pathname))return;if(document.body&&!murid.isConnected)document.body.appendChild(murid);}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountMurid,{once:true});else mountMurid();
 let muridActive=false,muridCooldown=0;
 function wakeMurid(){if(!murid.isConnected)mountMurid();murid.classList.add('is-awake');clearTimeout(muridCooldown);muridCooldown=setTimeout(()=>murid.classList.remove('is-awake'),1250);}
 murid.addEventListener('pointerenter',wakeMurid,{passive:true});
 if(fine)document.addEventListener('pointermove',e=>{if(!murid.isConnected)return;const r=murid.getBoundingClientRect();const d=Math.hypot(e.clientX-(r.left+r.width/2),e.clientY-(r.top+r.height/2));if(d<190){if(!muridActive){muridActive=true;wakeMurid();}}else muridActive=false;},{passive:true});
 murid.addEventListener('click',()=>{wakeMurid();if(soundOn)clickTone('select');});
 // Kelas untuk kawalan 3D pada kandungan interaktif termasuk kandungan yang dimuatkan kemudian.
 function markInteractive(){document.querySelectorAll('a,button,[role="button"],input,select,textarea,.pb-rise,.dc-mbox,.dc-card,.dc-game button').forEach(el=>el.classList.add('arkib-interactive-depth'));document.querySelectorAll('h1,h2,h3,h4,[data-arkib-title]').forEach(el=>el.classList.add('arkib-title-depth'));document.querySelectorAll('img:not(.arkib-guardian__image),.pb-pop svg,.pb-rise svg').forEach(el=>{if(!el.closest('.arkib-audio-panel'))el.classList.add('arkib-character-art');});document.querySelectorAll('p,li,label').forEach(el=>el.classList.add('arkib-text-awake'));}
 markInteractive();new MutationObserver(markInteractive).observe(document.documentElement,{childList:true,subtree:true});

 // Muzik latar laman web hanya untuk laman web: apabila permainan dibuka (body.dc-ingame), butang disembunyikan dan muzik dijeda kerana permainan ada bunyi latar sendiri.
 if(!isGamePage){let heldForGame=false;const syncGameAudio=()=>{const inGame=document.body&&document.body.classList.contains('dc-ingame');if(inGame&&!heldForGame){heldForGame=true;if(!ambientAudio.paused)ambientAudio.pause();}else if(!inGame&&heldForGame){heldForGame=false;if(soundOn){audio();startAmbient();}}};
  const watchBody=()=>{if(!document.body)return;new MutationObserver(syncGameAudio).observe(document.body,{attributes:true,attributeFilter:['class']});syncGameAudio();};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watchBody,{once:true});else watchBody();}
})();

/* Pautan Bahagian Guru -> admin.html (tidak dipaparkan dalam game / halaman admin) */
(function(){
  if(/\/games\//.test(location.pathname)||/admin\.html/.test(location.pathname))return;
  function pasang(){
    if(document.getElementById('arkib-guru-link'))return;
    try{var S=JSON.parse(localStorage.getItem('arkib0004.sesi')||'null');if(!S||(S.peranan!=='guru'&&S.peranan!=='admin'))return;}catch(e){return;}
    var a=document.createElement('a');
    a.id='arkib-guru-link';a.href='admin.html';a.target='_blank';a.rel='noopener';
    a.textContent='🔒 Bahagian Guru';
    a.setAttribute('style','position:fixed;left:12px;bottom:12px;z-index:9000;padding:7px 12px;border-radius:999px;font:600 12px/1 system-ui,sans-serif;color:#fff;background:rgba(20,16,30,.78);border:1px solid rgba(255,255,255,.25);text-decoration:none;backdrop-filter:blur(4px)');
    document.body.appendChild(a);
    new MutationObserver(function(){a.style.display=document.body.classList.contains('dc-ingame')?'none':'';}).observe(document.body,{attributes:true,attributeFilter:['class']});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',pasang,{once:true});else pasang();
})();

/* Peralihan lembut (gradasi) + kesan pecahan/serpihan pada garis antara gambar latar dan ruang hitam */
(function(){
  if(/\/games\//.test(location.pathname)||/admin\.html/.test(location.pathname))return;
  var RAK=new URL('../assets/latar-rak3.webp',(document.currentScript&&document.currentScript.src)||(function(){var l=document.querySelector('script[src*="arkib-effects.js"]');return l?l.src:location.href})()).href,kiri,kanan,cv,cx,G=0,ON=false,sh=[],em=[],VW=0,VH=0;
  function grad(d,g,f){
    return 'linear-gradient('+d+',#030201 0,#080503 '+(g*.45)+'px,rgb(26,14,7) '+(g*.85)+'px,rgb(30,16,8) '+g+'px,rgba(30,16,8,.8) '+(g+f*.15)+'px,rgba(30,16,8,.5) '+(g+f*.4)+'px,rgba(30,16,8,.2) '+(g+f*.7)+'px,rgba(30,16,8,0) '+(g+f)+'px)';
  }
  function rn(){return (Math.random()+Math.random()+Math.random()-1.5)/1.5}
  function semula(){
    sh=[];em=[];
    for(var i=0;i<320;i++){var s=rn();sh.push({s:i%2?1:-1,o:s*34,y:Math.random()*VH,w:1+Math.random()*(Math.abs(s)<.4?7:4),h:1+Math.random()*(Math.abs(s)<.4?14:6),a:.35+Math.random()*.55,p:Math.random()*6.28,v:.4+Math.random()*1.2})}
    for(var j=0;j<130;j++)em.push(ember(true));
  }
  function ember(init){return {x:Math.random()*VW,y:init?Math.random()*VH:VH+10,r:.7+Math.random()*1.9,v:.2+Math.random()*.7,sw:6+Math.random()*22,f:.3+Math.random()*.8,p:Math.random()*6.28}}
  function ukur(){
    if(!kiri)return;
    var vw=document.documentElement.clientWidth,vh=window.innerHeight,w=1464,ds=document.querySelectorAll('#dc-root div');
    for(var k=0;k<ds.length;k++){var r=ds[k].getBoundingClientRect();if(r.height>300&&r.width>900&&r.width<vw-60){w=r.width;break}}
    var g=Math.max(0,(vw-w)/2),f=190;ON=g>40&&!document.body.classList.contains('dc-ingame');G=g;
    [kiri,kanan].forEach(function(e,n){
      var m='linear-gradient(90deg,#000 0,#000 '+g+'px,rgba(0,0,0,.62) '+(g+f*.3)+'px,rgba(0,0,0,.22) '+(g+f*.65)+'px,rgba(0,0,0,0) '+(g+f)+'px)';
      var bg='linear-gradient(90deg,rgba(2,1,1,.78) 0,rgba(2,1,1,.35) '+(g*.55)+'px,rgba(2,1,1,0) '+g+'px),url("'+RAK+'") '+(n?'22%':'left')+' center/cover no-repeat,#070403';
      e.style.cssText='position:fixed;top:0;height:100vh;z-index:3;pointer-events:none;'+(n?'right':'left')+':0;width:'+(g+f)+'px;display:'+(ON?'block':'none')+';background:'+bg+';-webkit-mask-image:'+m+';mask-image:'+m+(n?';transform:scaleX(-1)':'');
    });
    cv.style.display=ON?'block':'none';
    if(vw!==VW||vh!==VH){VW=vw;VH=vh;cv.width=vw;cv.height=vh;semula()}
  }
  function lukis(t){
    requestAnimationFrame(lukis);
    if(!ON||!cx)return;
    cx.clearRect(0,0,VW,VH);
    var T=t/1000,i,p,x;
    for(i=0;i<sh.length;i++){p=sh[i];x=(p.s<0?G:VW-G)+p.o*p.s*-1;
      cx.fillStyle='rgba(6,3,2,'+(p.a*(.6+.4*Math.sin(T*p.v+p.p))).toFixed(3)+')';
      cx.fillRect(x,p.y,p.w,p.h)}
    for(i=0;i<em.length;i++){p=em[i];p.y-=p.v;
      if(p.y<-10){em[i]=ember(false);continue}
      x=p.x+Math.sin(T*p.f+p.p)*p.sw;
      var al=.2+.6*Math.abs(Math.sin(T*1.3+p.p));
      cx.fillStyle='rgba(255,176,72,'+al.toFixed(3)+')';cx.shadowColor='rgba(255,150,40,.9)';cx.shadowBlur=6;
      cx.beginPath();cx.arc(x,p.y,p.r,0,6.283);cx.fill()}
    cx.shadowBlur=0;
  }
  function pasang(){
    if(!document.body||document.querySelector('.arkib-tepi'))return;
    kiri=document.createElement('div');kanan=document.createElement('div');
    kiri.className='arkib-tepi arkib-tepi--kiri';kanan.className='arkib-tepi arkib-tepi--kanan';
    cv=document.createElement('canvas');cv.className='arkib-tepi arkib-tepi--pecah';
    cv.style.cssText='position:fixed;left:0;top:0;z-index:4;pointer-events:none';
    [kiri,kanan,cv].forEach(function(e){e.setAttribute('aria-hidden','true');document.body.appendChild(e)});
    cx=cv.getContext('2d');
    ukur();addEventListener('resize',ukur);var n0=0;(function cepat(){ukur();if(++n0<180)requestAnimationFrame(cepat)})();setInterval(ukur,1500);lukis(performance.now());
  }
  if(document.body)pasang();else{document.addEventListener('DOMContentLoaded',pasang,{once:true})}
})();

/* Penunjuk berlian pada halaman Misi: tuding pada Misi N → N berlian pertama berkelip */
(function(){
  function berlian(){
    var ds=document.querySelectorAll('[aria-hidden="true"]');
    for(var i=0;i<ds.length;i++){var k=ds[i].children;if(k.length===7&&k[0].tagName==='SPAN'&&/rotate\(45deg\)/.test(k[0].getAttribute('style')||''))return ds[i]}
    return null;
  }
  function nyala(n){
    var b=berlian();if(!b)return;
    for(var i=0;i<7;i++){var s=b.children[i];
      if(n<0){s.classList.remove('arkib-bk-on','arkib-bk-off')}
      else if(i<n){s.classList.add('arkib-bk-on');s.classList.remove('arkib-bk-off')}
      else{s.classList.add('arkib-bk-off');s.classList.remove('arkib-bk-on')}}
  }
  function no(e){var a=e.target.closest&&e.target.closest('a[href]');var m=a&&/Misi([1-7])\.dc\.html/.exec(a.getAttribute('href')||'');return m?+m[1]:0}
  document.addEventListener('mouseover',function(e){var n=no(e);if(n)nyala(n)});
  document.addEventListener('mouseout',function(e){if(no(e)&&!(e.relatedTarget&&e.relatedTarget.closest&&e.relatedTarget.closest('a[href*="Misi"]')))nyala(-1)});
  document.addEventListener('focusin',function(e){var n=no(e);if(n)nyala(n)});
  document.addEventListener('focusout',function(e){if(no(e))nyala(-1)});
})();

/* Semua halaman: watak dan peralatan atas meja pada gambar latar "timbul" bila tetikus melaluinya */
(function(){
  function C(x,y,rx,ry,k){return [x/1474,(y+83)/1067,rx/1474,ry/1067,k]} /* Laman Utama: koordinat kotak 1474x900 */
  var T={
    'laman-utama':[C(205,420,225,320,1.045),C(30,705,60,150,1.08),C(110,725,115,85,1.07),C(410,740,235,72,1.06),C(365,845,180,72,1.07),C(850,815,325,105,1.04),C(1290,840,160,72,1.07),C(1375,400,115,92,1.06),C(1355,670,122,98,1.06)],
    'arkib':[[.19,.53,.21,.43,1.04],[.03,.8,.05,.18,1.08],[.33,.2,.05,.13,1.08],[.14,.87,.17,.07,1.06],[.45,.93,.2,.07,1.05],[.67,.92,.08,.06,1.07],[.83,.91,.14,.07,1.05]],
    'maklum':[[.18,.5,.17,.42,1.04],[.09,.9,.12,.1,1.06],[.39,.91,.17,.07,1.05],[.65,.92,.1,.07,1.07],[.84,.9,.09,.07,1.06],[.97,.93,.05,.08,1.08]],
    'misi':[[.62,.31,.15,.27,1.04],[.94,.35,.09,.13,1.07],[.39,.89,.2,.07,1.05],[.69,.915,.12,.07,1.06],[.07,.9,.1,.08,1.06],[.84,.85,.08,.06,1.06]],
    'misi-1':[[.28,.5,.2,.4,1.04],[.1,.9,.12,.1,1.06],[.43,.94,.16,.06,1.06],[.67,.94,.1,.05,1.07],[.78,.93,.1,.06,1.06],[.95,.94,.07,.06,1.06]],
    'misi-2':[[.23,.5,.22,.4,1.04],[.07,.92,.1,.08,1.06],[.42,.91,.13,.06,1.06],[.58,.93,.06,.06,1.08],[.7,.92,.09,.05,1.07],[.87,.91,.1,.06,1.06]],
    'misi-3':[[.25,.5,.27,.4,1.04],[.11,.92,.13,.08,1.06],[.42,.93,.15,.05,1.06],[.68,.92,.1,.05,1.07],[.78,.9,.1,.05,1.07],[.96,.92,.06,.06,1.07]],
    'misi-4':[[.24,.5,.22,.4,1.04],[.09,.93,.1,.08,1.06],[.27,.94,.07,.05,1.07],[.4,.95,.1,.05,1.06],[.58,.95,.1,.04,1.07],[.78,.93,.1,.05,1.06],[.92,.95,.1,.06,1.06]],
    'misi-5':[[.22,.52,.21,.39,1.04],[.12,.93,.12,.08,1.06],[.43,.94,.18,.05,1.05],[.64,.94,.08,.05,1.07],[.8,.93,.09,.05,1.07]],
    'misi-6':[[.24,.5,.27,.4,1.04],[.08,.92,.1,.08,1.06],[.24,.93,.06,.05,1.07],[.45,.94,.15,.05,1.06],[.68,.94,.1,.05,1.07],[.85,.93,.1,.06,1.06],[.95,.92,.05,.06,1.08]],
    'misi-7':[[.23,.5,.27,.42,1.04],[.1,.93,.12,.08,1.06],[.42,.94,.15,.05,1.06],[.68,.94,.09,.05,1.07],[.79,.92,.08,.05,1.07],[.97,.93,.05,.06,1.07]]
  };
  var SKIP='a,button,p,h1,h2,h3,input,textarea,select,[style*="clip-path"],.arkib-guardian,.arkib-audio-panel,#arkib-guru-link';
  var wrap,pops=[],img=null,H=null,cur=-1,gkey='',ikey='';
  function cari(){
    var l=document.querySelectorAll('#dc-root img[src*="latar-"]');
    for(var i=0;i<l.length;i++){var m=/latar-(laman-utama|arkib|maklum|misi-[1-7]|misi)(?:-asal)?\.webp/.exec(l[i].getAttribute('src')||'');if(m&&T[m[1]]&&l[i].offsetWidth>400&&(m[1]!=='arkib'||/\/Arkib\.dc\.html/i.test(location.pathname)))return {el:l[i],k:m[1]}}
    return null;
  }
  function geom(){
    var f=cari();if(!f){img=null;return null}
    if(f.el!==img||f.k!==ikey){img=f.el;ikey=f.k;H=T[f.k];gkey='';bangun()}
    var r=img.getBoundingClientRect(),bw=img.offsetWidth,bh=img.offsetHeight,nw=img.naturalWidth||1474,nh=img.naturalHeight||1067;
    var s=Math.max(bw/nw,bh/nh),dw=nw*s,dh=nh*s,op=(getComputedStyle(img).objectPosition||'50% 50%').split(' '),
        px=op[0].slice(-1)==='%'?parseFloat(op[0])/100:0.5,py=(op[1]||'50%').slice(-1)==='%'?parseFloat(op[1])/100:0.5,
        ox=(bw-dw)*px,oy=(bh-dh)*py,sc=r.width/bw;
    var k=[r.left,r.top,sc,bw,bh,dw,dh,ox,oy].map(function(v){return Math.round(v*10)/10}).join();
    wrap.style.cssText='position:fixed;left:'+r.left+'px;top:'+r.top+'px;width:'+bw+'px;height:'+bh+'px;transform-origin:0 0;transform:scale('+sc+');pointer-events:none;z-index:2';
    if(k!==gkey){gkey=k;var ov=img.nextElementSibling,og='';
      if(ov){var cs=getComputedStyle(ov);if(cs.backgroundImage&&cs.backgroundImage!=='none')og=cs.backgroundImage+','}
      H.forEach(function(h,i){var d=pops[i],cx=h[0]*dw+ox,cy=h[1]*dh+oy,rx=h[2]*dw,ry=h[3]*dh,
        m='radial-gradient(ellipse '+rx+'px '+ry+'px at '+cx+'px '+cy+'px,#000 0,#000 52%,rgba(0,0,0,.55) 78%,rgba(0,0,0,0) 100%)';
        d.style.cssText='position:absolute;left:0;top:0;width:'+bw+'px;height:'+bh+'px;opacity:'+(i===cur?1:0)+';transform-origin:'+cx+'px '+cy+'px;background:'+og+'url("'+(img.currentSrc||img.src)+'") '+ox+'px '+oy+'px/'+dw+'px '+dh+'px no-repeat;-webkit-mask-image:'+m+';mask-image:'+m;
        if(i===cur)aktif(i);
      });
    }
    return {r:r,sc:sc,bw:bw,dw:dw,dh:dh,ox:ox,oy:oy};
  }
  function bangun(){
    if(wrap)wrap.remove();
    wrap=document.createElement('div');wrap.className='arkib-pops';wrap.setAttribute('aria-hidden','true');pops=[];cur=-1;
    H.forEach(function(){var d=document.createElement('div');d.className='arkib-pop';wrap.appendChild(d);pops.push(d)});
    document.body.appendChild(wrap);
  }
  function aktif(i){var d=pops[i];d.style.opacity='1';d.style.transform='translateY(-8px) scale('+H[i][4]+')';d.style.filter='brightness(1.22) saturate(1.15) contrast(1.04)'}
  function tunjuk(i){
    if(i===cur)return;cur=i;
    pops.forEach(function(d,k){if(k===i)aktif(k);else{d.style.opacity='0';d.style.transform='none';d.style.filter='none'}});
  }
  function gerak(e){
    var t=e.target;
    if(t&&t.closest&&t.closest(SKIP)){tunjuk(-1);return}
    var g=geom();if(!g){tunjuk(-1);return}
    var x=(e.clientX-g.r.left)/g.sc,y=(e.clientY-g.r.top)/g.sc,best=-1,bd=9;
    H.forEach(function(h,k){var dx=(x-(h[0]*g.dw+g.ox))/(h[2]*g.dw),dy=(y-(h[1]*g.dh+g.oy))/(h[3]*g.dh),d=dx*dx+dy*dy;if(d<=1&&d<bd){bd=d;best=k}});
    tunjuk(best);
  }
  function mula(){
    if(/\/games\//.test(location.pathname)||/admin\.html/.test(location.pathname))return;
    document.addEventListener('mousemove',gerak,{passive:true});
    document.addEventListener('mouseleave',function(){tunjuk(-1)});
    addEventListener('resize',function(){gkey=''});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mula,{once:true});else mula();
})();
