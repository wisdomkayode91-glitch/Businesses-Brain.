const $ = id => document.getElementById(id);
const main = $("main"), sound = $("sound"), track = $("track");
let clips = [], current;

function load(clip) {
  current = clip;
  main.src = fileUrl(clip.path) + "#t=0.5";
  main.muted = true;
  $("vtitle").textContent = clip.title;
  $("vtag").textContent = clip.sound ? "Full sound design" : "Clean captioned edit";
  sound.hidden = false;
  sound.textContent = "▶ Tap to watch with sound";
  [...$("list").children].forEach((b, i) => b.classList.toggle("on", clips[i] === clip));
}
function play() {
  if (current) main.play().catch(() => (main.controls = true));
}
sound.onclick = () => {
  const turnOn = main.muted;
  main.muted = !turnOn;
  if (turnOn) main.currentTime = 0;
  main.play();
  sound.textContent = turnOn ? "🔊 Sound on · tap to mute" : "▶ Tap to watch with sound";
};
$("full").onclick = () => {
  if (main.requestFullscreen) main.requestFullscreen();
  else if (main.webkitEnterFullscreen) main.webkitEnterFullscreen();
};

const page = () => Math.round(track.scrollLeft / (track.clientWidth || 1));
const count = () => ($("count").textContent = track.children.length ? `${page() + 1} / ${track.children.length}` : "");
track.addEventListener("scroll", count);
$("prev").onclick = () => track.scrollBy({ left: -track.clientWidth, behavior: "smooth" });
$("next").onclick = () => track.scrollBy({ left: track.clientWidth, behavior: "smooth" });

async function loadWork() {
  const { data, error } = await db.from("items").select("*").order("created_at").order("name");
  if (error || !data.length) {
    $("vtitle").textContent = "Samples are loading. Please check back shortly.";
    sound.hidden = true;
    return;
  }
  clips = data.filter(item => item.kind === "clip");
  clips.forEach(clip => {
    const b = document.createElement("button");
    b.type = "button";
    const thumb = document.createElement("video");
    thumb.src = fileUrl(clip.path) + "#t=0.5";
    thumb.muted = true;
    thumb.preload = "metadata";
    thumb.style.cssText = "width:54px;height:80px;object-fit:cover;border-radius:8px";
    b.append(thumb, clip.title);
    b.onclick = () => { load(clip); play(); main.scrollIntoView({ behavior: "smooth", block: "center" }); };
    $("list").append(b);
  });
  data.filter(item => item.kind === "slide").forEach(item => {
    const img = new Image();
    img.src = fileUrl(item.path);
    img.alt = item.title;
    track.append(img);
  });
  if (clips.length) { load(clips[0]); route(); }
  count();
}

function route() {
  const view = $(`v-${location.hash.slice(1) || "home"}`) || $("v-home");
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("on", v === view));
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", `v-${a.hash.slice(1)}` === view.id));
  main.pause();
  if (view.id === "v-home") play();
  count();
  window.scrollTo(0, 0);
}

const chat = `https://wa.me/${WHATSAPP_USERNAME}`;
document.querySelectorAll(".contact").forEach(a => (a.href = chat));
const reach = document.createElement("p");
reach.innerHTML = `<b>Reach us:</b> <a href="${chat}">WhatsApp</a> · <a href="mailto:${EMAIL}">Email</a>`;
document.querySelector("footer").prepend(reach);
document.querySelectorAll(".copy").forEach(b => (b.onclick = () =>
  navigator.clipboard.writeText($(b.dataset.copy).innerText).then(() => {
    b.textContent = "Copied";
    setTimeout(() => (b.textContent = "Copy text"), 1500);
  })));
window.addEventListener("hashchange", route);
route();
loadWork();
