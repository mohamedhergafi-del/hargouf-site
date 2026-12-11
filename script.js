/* ============ RÉGLAGES (modifiez ici) ============ */
const CONFIG = {
  whatsapp: "21624700799",
  // Photo du bloc « Plus qu'un rythme » (dossier /img)
  portrait: "IMG_8097.JPG",
  // Id YouTube du grand show (ex : "dQw4w9WgXcQ"). Laisser "" pour ne rien afficher.
  showYoutubeId: "",
  // Reels du site : mettez les fichiers dans le dossier /videos puis listez-les ici.
  reels: ["videos/reel-1.mp4", "videos/reel-2.mp4", "videos/reel-3.mp4", "videos/reel-4.mp4"],
  betounsiReels: ["videos/betounsi-1.mp4", "videos/betounsi-2.mp4"],
  // Photos (dossier /img). Celles qui n'existent pas sont simplement ignorées.
  gallery: [
    { file: "IMG_2118.jpg", fr: "L’énergie",      en: "The energy" },
    { file: "IMG_2120.JPG", fr: "Le rythme",      en: "The rhythm" },
    { file: "IMG_2132.jpg", fr: "La scène",       en: "The stage" },
    { file: "IMG_3588.jpg", fr: "Le public",      en: "The audience" },
    { file: "IMG_3595.jpg", fr: "L’instant",      en: "The moment" },
    { file: "IMG_3589.jpg", fr: "La signature",   en: "The signature" }
  ],
  // Avis clients (anonymes), affichés tels quels, sans traduction
  // Avis vocaux : mettez les fichiers .mp3 ou .m4a dans le dossier /audio puis listez-les ici
  audioReviews: [
    { file: "audio/avis-1.mp3" },
    { file: "audio/avis-2.mp3" },
    { file: "audio/avis-3.mp3" }
  ],
  reviews: [
    { q: "Tu as fait sensation auprès de tout le monde. Tu as été à l’écoute, disponible, patient, gentil, performant et super pro. Je recommande à 1000 %. Ce que tu proposes, c’est moderne, c’est tout ce qu’il manque au mariage tunisien.",
      dir: "ltr",
      whoFr: "Message reçu", whoEn: "Message received" },
    { q: "تعدات سهرية تهبل برشا، جو، والناس الكل تشطح وعاملة كيف. ربي يباركلك ويوفقك",
      dir: "rtl",
      whoFr: "La mère de la mariée", whoEn: "The bride’s mother" },
    { q: "انت خدمت خدمة متاع محترفين… عطيت الثقة في ولدي و كنتي الي اختاروكم وفعلا كانت سهرة رائعة جدا وبشهادة الحاضرين. موفقين وإن شاء الله من حسن إلى أحسن… برافو",
      dir: "rtl",
      whoFr: "Commentaire Instagram", whoEn: "Instagram comment" },
    { q: "Merci beaucoup pour l’ambiance d’hier soir, c’était vraiment top. Bravo à toi et à toute l’équipe.",
      dir: "ltr",
      whoFr: "Message reçu", whoEn: "Message received" },
    { q: "Mella jaw w mella soirée w mella Hargouf !",
      dir: "ltr",
      whoFr: "Message reçu", whoEn: "Message received" },
    { q: "Je confirme, walah tfarajt al show mte3ek… ameltou magnifique. Bonne continuation.",
      dir: "ltr",
      whoFr: "Message reçu", whoEn: "Message received" },
    { q: "Chapeau, soirée 10/10",
      dir: "ltr",
      whoFr: "Message reçu", whoEn: "Message received" }
  ]
};
/* ================================================== */

const $ = (s, r = document) => r.querySelector(s);

/* --- Portrait --- */
if ($("#portraitImg")) $("#portraitImg").src = `img/${CONFIG.portrait}`;

/* --- Langue --- */
let lang = "fr"; // le français est la langue principale
try { const s = localStorage.getItem("hargouf:lang"); if (s === "fr" || s === "en") lang = s; } catch {}
function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  document.querySelectorAll("[data-fr]").forEach((el) => { el.textContent = el.dataset[l]; });
  document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === l));
  try { localStorage.setItem("hargouf:lang", l); } catch {}
  buildWhatsApp();
}
document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

/* --- WhatsApp --- */
function buildWhatsApp() {
  const msg = lang === "en"
    ? "Hello HARGOUF, I would like a quote for my event."
    : "Bonjour HARGOUF, je souhaite un devis pour mon événement.";
  const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
  ["waBook", "waContact", "waFloat"].forEach((id) => { const a = document.getElementById(id); if (a) a.href = url; });
}

/* --- Nav --- */
const nav = $("#nav");
const onScroll = () => nav.classList.toggle("solid", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

/* --- Reels (n'affiche que les vidéos qui existent) --- */
function makeReel(src, host) {
  const wrap = document.createElement("div");
  wrap.className = "reel";
  const v = document.createElement("video");
  v.muted = true; v.loop = true; v.playsInline = true; v.preload = "metadata"; v.setAttribute("playsinline", "");
  v.src = src;
  v.addEventListener("error", () => wrap.remove());
  v.addEventListener("loadedmetadata", () => host.appendChild(wrap), { once: true });
  const mute = document.createElement("button");
  mute.className = "mute"; mute.type = "button"; mute.textContent = "🔇"; mute.setAttribute("aria-label", "Son");
  mute.onclick = (e) => { e.stopPropagation(); v.muted = !v.muted; mute.textContent = v.muted ? "🔇" : "🔊"; };
  wrap.append(v, mute);
  wrap.onclick = () => (v.paused ? v.play() : v.pause());
  io.observe(v);
}
const io = new IntersectionObserver((es) => es.forEach((e) => {
  const v = e.target;
  if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
}), { threshold: 0.5 });
if ($("#reels")) CONFIG.reels.forEach((s) => makeReel(s, $("#reels")));
if ($("#betounsiReels")) CONFIG.betounsiReels.forEach((s) => makeReel(s, $("#betounsiReels")));

/* --- Show YouTube --- */
if (CONFIG.showYoutubeId && $("#showVideo")) {
  const box = $("#showVideo");
  box.hidden = false;
  box.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${CONFIG.showYoutubeId}?rel=0" title="HARGOUF Live Show" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
}

/* --- Galerie & avis --- */
function addImages(list, dir, host) {
  list.forEach((n) => {
    const img = new Image();
    img.loading = "lazy"; img.decoding = "async"; img.alt = "";
    img.onerror = () => img.remove();
    img.onclick = () => openBox(img.src);
    img.src = `${dir}/${n}`;
    host.appendChild(img);
  });
}
if ($("#gallery")) CONFIG.gallery.forEach((g) => {
  const fig = document.createElement("figure");
  const img = new Image();
  img.loading = "lazy"; img.decoding = "async"; img.alt = g.fr;
  img.onerror = () => fig.remove();
  img.src = `img/${g.file}`;
  const cap = document.createElement("figcaption");
  cap.dataset.fr = g.fr; cap.dataset.en = g.en; cap.textContent = g.fr;
  fig.append(img, cap);
  fig.onclick = () => openBox(img.src, cap.textContent);
  $("#gallery").appendChild(fig);
});
if ($("#reviews")) CONFIG.reviews.forEach((r, i) => {
  const card = document.createElement("article");
  card.className = "review" + (i === 0 ? " featured" : "");
  const q = document.createElement("blockquote");
  q.className = "q"; q.textContent = r.q; q.dir = r.dir; if (r.dir === "rtl") q.lang = "ar";
  const who = document.createElement("p");
  who.className = "who"; who.dataset.fr = r.whoFr; who.dataset.en = r.whoEn; who.textContent = r.whoFr;
  card.append(q, who);
  $("#reviews").appendChild(card);
});

const box = $("#lightbox");
function openBox(src, caption = "") { if (!box) return; $("img", box).src = src; $("figcaption", box).textContent = caption; box.hidden = false; }
if (box) {
  box.addEventListener("click", () => (box.hidden = true));
  addEventListener("keydown", (e) => e.key === "Escape" && (box.hidden = true));
}

/* --- Avis vocaux --- */
const players = [];
if ($("#reviews")) CONFIG.audioReviews.forEach((a) => {
  const card = document.createElement("article");
  card.className = "review voice";
  const audio = new Audio();
  audio.preload = "metadata"; audio.src = a.file;
  audio.addEventListener("error", () => card.remove());
  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "play"; btn.setAttribute("aria-label", "Play");
  btn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
  const bar = document.createElement("div"); bar.className = "bar"; bar.innerHTML = "<i></i>";
  const time = document.createElement("span"); time.className = "time"; time.textContent = "0:00";
  const who = document.createElement("p");
  who.className = "who"; who.dataset.fr = "Message vocal"; who.dataset.en = "Voice message"; who.textContent = "Message vocal";
  const row = document.createElement("div"); row.className = "vrow"; row.append(btn, bar, time);
  card.append(row, who);
  $("#reviews").appendChild(card);
  const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  audio.addEventListener("loadedmetadata", () => { time.textContent = fmt(audio.duration || 0); });
  audio.addEventListener("timeupdate", () => { bar.firstChild.style.width = `${(audio.currentTime / (audio.duration || 1)) * 100}%`; time.textContent = fmt(audio.currentTime); });
  audio.addEventListener("ended", () => { btn.classList.remove("on"); bar.firstChild.style.width = "0%"; });
  btn.onclick = () => {
    if (audio.paused) { players.forEach((p) => p.pause()); audio.play().catch(() => {}); btn.classList.add("on"); }
    else { audio.pause(); btn.classList.remove("on"); }
  };
  audio.addEventListener("pause", () => btn.classList.remove("on"));
  bar.onclick = (e) => { const r = bar.getBoundingClientRect(); if (audio.duration) audio.currentTime = ((e.clientX - r.left) / r.width) * audio.duration; };
  players.push(audio);
});

/* --- Apparition douce --- */
document.querySelectorAll(".sec .wrap > *, .hero > *").forEach((el) => el.classList.add("reveal"));
const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => rv.observe(el));

setLang(lang);


/* Menu burger (téléphone) */
(function(){
  var nav=document.getElementById('nav'),b=document.getElementById('burger');
  if(!nav||!b)return;
  function close(){nav.classList.remove('open');b.setAttribute('aria-expanded','false')}
  b.addEventListener('click',function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false')});
  nav.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',close)});
  window.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})();

/* Logo : le fond sombre devient réellement transparent (même rendu PC / téléphone) */
(function(){
  document.querySelectorAll('.brand img,.hero-logo').forEach(function(img){
    function run(){
      try{
        var w=img.naturalWidth,h=img.naturalHeight;if(!w||!h)return;
        var cv=document.createElement('canvas');cv.width=w;cv.height=h;
        var cx=cv.getContext('2d');cx.drawImage(img,0,0);
        var d=cx.getImageData(0,0,w,h),p=d.data;
        for(var i=0;i<p.length;i+=4){
          var m=Math.max(p[i],p[i+1],p[i+2]);
          var a=(m-45)/70;a=a<0?0:a>1?1:a;
          p[i+3]=Math.round(p[i+3]*a);
        }
        cx.putImageData(d,0,0);
        img.src=cv.toDataURL('image/png');
        img.classList.add('keyed');
      }catch(e){}
    }
    if(img.complete&&img.naturalWidth)run();else img.addEventListener('load',run,{once:true});
  });
})();

/* Musique d'ambiance (icône à gauche) : le fichier music.js est chargé ici */
(function(){var s=document.createElement("script");s.src="music.js";s.defer=true;document.body.appendChild(s);})();
