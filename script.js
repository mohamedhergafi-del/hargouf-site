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
  // Captures d'avis (dossier /avis)
  avis: [
    "IMG_8056.PNG","IMG_7430.PNG","IMG_4140.PNG","IMG_2362.jpg","IMG_8055.PNG","IMG_2456.PNG",
    "IMG_2407.PNG","IMG_7530.PNG","IMG_7408.PNG","IMG_0813.jpg","IMG_0812.jpg"
  ]
};
/* ================================================== */

const $ = (s, r = document) => r.querySelector(s);

/* --- Portrait --- */
$("#portraitImg").src = `img/${CONFIG.portrait}`;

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
CONFIG.reels.forEach((s) => makeReel(s, $("#reels")));
CONFIG.betounsiReels.forEach((s) => makeReel(s, $("#betounsiReels")));

/* --- Show YouTube --- */
if (CONFIG.showYoutubeId) {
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
CONFIG.gallery.forEach((g) => {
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
addImages(CONFIG.avis, "avis", $("#avisList"));

const box = $("#lightbox");
function openBox(src, caption = "") { $("img", box).src = src; $("figcaption", box).textContent = caption; box.hidden = false; }
box.addEventListener("click", () => (box.hidden = true));
addEventListener("keydown", (e) => e.key === "Escape" && (box.hidden = true));

/* --- Apparition douce --- */
document.querySelectorAll(".sec .wrap > *, .hero > *").forEach((el) => el.classList.add("reveal"));
const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); } }), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => rv.observe(el));

setLang(lang);
