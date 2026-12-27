const $ = (s) => document.querySelector(s),
  all = (s) => Array.from(document.querySelectorAll(s));
$('nav a[href="?v=' + mode + '"]').setAttribute("aria-current", "page");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const paths = ["race", "detail"].map(
  (n) => n + ".webp" + (query.has("bench") ? "?t=" + query.get("bench") : ""),
);
const labels = ["On the straight", "In the pits"],
  notes = [
    "Art direction & framing. I kept the wheels on a single horizontal line and left the blur in the trees. The car looks fast even in a still frame.",
    "Art direction & detail. I chose the diagonal across the door to show the chipped paint, rivets and edge of the number. The same circle anchors both frames.",
  ];
$(".wide").src = paths[0];
$(".tight").src = paths[1];
const scene = $(".scene"),
  track = $("#track"),
  closeUp = $(".tight"),
  wide = $(".wide");
function draw() {
  if (mode !== "c" || motion.matches) return;
  const p = Math.max(
    0,
    Math.min(
      1,
      (parseFloat(getComputedStyle(scene).top) -
        track.getBoundingClientRect().top) /
        (track.offsetHeight - scene.offsetHeight || 1),
    ),
  );
  const ramp = (a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));
  const blend = ramp(0.35, 0.8);
  wide.style.transform =
    "scale(" +
    (matchMedia("(min-aspect-ratio:5/2)").matches ? 1.4 : 1) +
    ") perspective(1400px) translateZ(" +
    p * p * 1000 +
    "px) rotateZ(" +
    p * 12 +
    "deg)";
  closeUp.style.opacity = blend ? 1 : 0;
  closeUp.style.clipPath = "circle(" + blend * 79 + "% at 53% 54%)";
  closeUp.style.transform =
    "perspective(1500px) translateZ(" +
    (p - 1) * 90 +
    "px) rotateZ(" +
    (p - 1) * 7 +
    "deg) scale(1.015)";
  $(".title").style.opacity = 1 - ramp(0.02, 0.23);
  $(".ticks").style.setProperty("--p", p * 100 + "%");
  $(".frame").textContent = p > 0.56 ? "02 / 02" : "01 / 02";
}
function adapt() {
  for (let x of [wide, closeUp, $(".title"), $(".ticks")])
    x.removeAttribute("style");
  $(".frame").textContent =
    mode === "c" && !motion.matches ? "01 / 02" : "01 — 02";
  if (mode === "c" && motion.matches)
    $(".frame").textContent = "Still · reduced motion";
  draw();
}
motion.addEventListener("change", adapt);
addEventListener("scroll", draw, { passive: true });
addEventListener("resize", draw);
adapt();
const modal = $("dialog");
let source;
all(".item").forEach((el, i) => {
  el.querySelector("img").src = paths[i];
  el.onclick = () => {
    source = el;
    $("dialog img").src = paths[i];
    $("dialog img").alt = el.querySelector("img").alt;
    $("#project").textContent = labels[i];
    $("article p").textContent = notes[i];
    modal.showModal();
  };
});
$("#close").onclick = () => modal.close();
modal.addEventListener("close", () => source.focus({ preventScroll: true }));
all(".listMode").forEach(
  (el, i) =>
    (el.onclick = () => {
      let active = i === 0 || !$(".grid").classList.contains("list");
      $(".grid").classList.toggle("list", active);
      all(".listMode")[1].innerHTML = active
        ? "Grid <b>⊞</b>"
        : "Index <b>☰</b>";
      $("#work").scrollIntoView();
      if (i === 0) all(".item")[0].focus({ preventScroll: true });
    }),
);
$(".actions a").onclick = () => {
  $(".grid").classList.remove("list");
  all(".listMode")[1].innerHTML = "Index <b>☰</b>";
};

if (query.has("read") && window.getMetrics) {
  addEventListener("load", () =>
    setTimeout(() => {
      const el = document.createElement("output");
      el.style.cssText =
        "position:fixed;z-index:8;bottom:0;left:0;background:white;color:black";
      el.textContent = [
        ...getMetrics(),
        ...performance
          .getEntriesByType("resource")
          .filter((x) => x.name.includes("webp"))
          .map((x) => x.transferSize),
        document.visibilityState,
      ].join(" ");
      document.body.append(el);
    }, 1200),
  );
}
