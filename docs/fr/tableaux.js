const $ = (s) => document.querySelector(s);
const cast = [
  {
    name: "Sunny",
    title: "Lost from Light",
    anchor: "66%",
    alt: "Sunny sous la pluie devant les arches de la Cité sombre au clair de lune.",
  },
  {
    name: "Nephis",
    title: "Changing Star",
    anchor: "57%",
    alt: "Nephis tient une flamme blanche dans sa main. Le soleil perce les nuages derrière les ruines.",
  },
  {
    name: "Cassie",
    title: "Song of the Fallen",
    anchor: "66%",
    alt: "Cassie, les yeux couverts d’un bandeau bleu, écoute la mer devant les arches noyées dans la brume.",
  },
  {
    name: "Effie",
    title: "Raised by Wolves",
    anchor: "64%",
    alt: "Effie sourit au soleil couchant, sa cape blanche au vent, devant les ruines de la Cité sombre.",
  },
  {
    name: "Kai",
    title: "Nightingale",
    anchor: "61%",
    alt: "Kai, les cheveux auburn et les yeux verts, survole les tours qui émergent des nuages au clair de lune.",
  },
];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let motion = !reduced.matches && !navigator.connection?.saveData;
let current, active, movie;
const toggle = $("#animate");
function playState(playing) {
  toggle
    .querySelector("use")
    .setAttribute("href", playing ? "#pause" : "#play");
  toggle.querySelector("span").textContent = playing ? "Pause" : "Lecture";
}
function sync() {
  const film = movie;
  if (!film) return;
  if (!motion || document.hidden) {
    film.pause();
    if (!motion) {
      film.classList.remove("ready");
      playState(false);
    }
    return;
  }
  if (!film.getAttribute("src")) film.src = film.dataset.file;
  playState(true);
  film.play().catch(() => {
    if (movie !== film || document.hidden || !motion || film.error) return;
    motion = false;
    sync();
  });
}
function adjacent(step) {
  return (current + step + cast.length) % cast.length;
}
function show(index) {
  current = index;
  const person = cast[index];
  const key = person.name.toLowerCase();
  const u = new URL(location.href);
  if (u.searchParams.get("de") !== key) {
    u.searchParams.set("de", key);
    history.replaceState(null, "", u.href);
  }
  $("#back").href = key + ".html" + (u.hash === "#volume-2" ? u.hash : "");
  document.title = person.name + " · La Cité sombre";
  $("h1").textContent = person.name;
  $("em").textContent = person.title;
  for (const [selector, step] of [
    ["#prev", -1],
    ["#switch", 1],
  ]) {
    const name = cast[adjacent(step)].name;
    $(selector + " span").textContent = name;
    $(selector).setAttribute("aria-label", "Voir le tableau de " + name);
  }
  const figure = document.createElement("figure");
  const still = new Image();
  const video = document.createElement("video");
  figure.style.setProperty("--anchor", person.anchor);
  still.alt = person.alt;
  video.dataset.file = "../media/tableau-" + person.name + ".mp4";
  video.muted = video.loop = video.playsInline = true;
  video.setAttribute("aria-hidden", "true");
  figure.append(still, video);
  $("#wall").append(figure);
  active = figure;
  if (movie) movie.pause();
  movie = video;
  toggle.hidden = false;
  playState(motion);
  video.onplaying = () => {
    if (movie === video && motion) video.classList.add("ready");
  };
  video.onerror = () => {
    if (movie === video) {
      video.classList.remove("ready");
      toggle.hidden = true;
    }
  };
  function reveal() {
    if (active !== figure) return;
    for (const f of document.querySelectorAll("figure")) {
      if (f === figure) continue;
      f.setAttribute("aria-hidden", "true");
      setTimeout(() => f.remove(), 950);
    }
    requestAnimationFrame(() => figure.classList.add("current"));
    sync();
  }
  still.onload = reveal;
  still.onerror = () => {
    if (active === figure) {
      motion = true;
      reveal();
    }
  };
  still.src = "../media/tableau-" + person.name + ".webp";
}
toggle.onclick = () => {
  motion = !motion;
  sync();
};
$("#prev").onclick = () => show(adjacent(-1));
$("#switch").onclick = () => show(adjacent(1));
function full(on) {
  document.body.classList.toggle("full", on);
  $("#restore").hidden = !on;
  $(on ? "#restore" : "#expand").focus({ preventScroll: true });
}
$("#expand").onclick = () => full(true);
$("#restore").onclick = () => full(false);
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey || e.repeat) return;
  if (e.key === "ArrowRight") show(adjacent(1));
  if (e.key === "ArrowLeft") show(adjacent(-1));
  if (e.key.toLowerCase() === "h") full($("#restore").hidden);
  if (e.key === "Escape" && !$("#restore").hidden) full(false);
});
document.addEventListener("visibilitychange", sync);
reduced.addEventListener("change", () => {
  motion = !reduced.matches;
  sync();
});
const requested = new URLSearchParams(location.search).get("de");
show(
  Math.max(
    0,
    cast.findIndex((person) => person.name.toLowerCase() === requested),
  ),
);
