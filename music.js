/* Musique d'ambiance : petite icône à gauche. Fichier : audio/music.mp3 */
(function(){
  var CANDIDATES=["audio/music.mp3","audio/music.MP3","audio/music.m4a","audio/music.mp4","audio/music.MP4","audio/music.wav"];
  var VOL=0.35, KEY="hargouf:music", KT="hargouf:musicT";
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  var css=document.createElement("style");
  css.textContent=".mbtn{position:fixed;left:16px;bottom:18px;z-index:60;width:46px;height:46px;border-radius:50%;border:1px solid #c9a24b99;background:#08060acc;color:#e6c77a;display:flex;align-items:center;justify-content:center;cursor:pointer;backdrop-filter:blur(6px);padding:0}"+
  ".mbtn[hidden]{display:none}.mbtn svg{width:22px;height:22px}.mbtn .eq{display:none;gap:3px;align-items:flex-end;height:18px}.mbtn .eq i{display:block;width:3px;background:#e6c77a;border-radius:2px;animation:mq 1s ease-in-out infinite}"+
  ".mbtn .eq i:nth-child(2){animation-delay:.2s}.mbtn .eq i:nth-child(3){animation-delay:.4s}.mbtn .eq i:nth-child(4){animation-delay:.1s}"+
  ".mbtn.on svg{display:none}.mbtn.on .eq{display:flex}.mbtn.hint{animation:mp 2s ease-in-out infinite}"+
  "@keyframes mq{0%,100%{height:4px}50%{height:18px}}@keyframes mp{0%,100%{box-shadow:0 0 0 0 #c9a24b66}50%{box-shadow:0 0 0 10px #c9a24b00}}";
  document.head.appendChild(css);

  var a=new Audio(); a.loop=true; a.volume=VOL; a.preload="none"; a.setAttribute("playsinline","");
  var idx=0, found=false;
  var b=document.createElement("button"); b.type="button"; b.className="mbtn hint"; b.hidden=true; b.setAttribute("aria-label","Musique / Music");
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg><span class="eq"><i></i><i></i><i></i><i></i></span>';
  document.body.appendChild(b);

  function tryNext(){
    if(idx>=CANDIDATES.length){ b.hidden=true; return; }
    a.src=CANDIDATES[idx++]; a.load();
  }
  a.addEventListener("error",tryNext);
  a.addEventListener("loadedmetadata",function(){
    if(found) return; found=true; b.hidden=false;
    var t=parseFloat(get(KT)||"0"); if(t>0 && t<(a.duration||1e9)-1){ try{a.currentTime=t}catch(e){} }
  });
  a.addEventListener("play",function(){ b.classList.add("on"); b.classList.remove("hint"); });
  a.addEventListener("pause",function(){ b.classList.remove("on"); });

  function start(){ set(KEY,"on"); var p=a.play(); if(p&&p.catch) p.catch(function(){}); }
  function stop(){ a.pause(); }
  b.addEventListener("click",function(e){
    e.stopPropagation();
    if(a.paused){ start(); } else { stop(); set(KEY,"off"); }
  });

  /* Reprise automatique au premier toucher si l'utilisateur l'avait activée */
  function firstTouch(){
    document.removeEventListener("pointerdown",firstTouch,true);
    if(get(KEY)==="on" && found && a.paused) start();
  }
  document.addEventListener("pointerdown",firstTouch,true);

  /* Couper la musique quand une vidéo avec son démarre */
  document.addEventListener("play",function(e){
    var t=e.target; if(t && t.tagName==="VIDEO" && !t.muted && !a.paused){ a.pause(); }
  },true);
  document.addEventListener("click",function(e){
    if(e.target.closest && e.target.closest(".vface") && !a.paused){ a.pause(); }
  },true);

  function save(){ if(found) set(KT,String(a.currentTime||0)); }
  window.addEventListener("pagehide",save);
  setInterval(function(){ if(!a.paused) save(); },3000);

  tryNext();
})();
