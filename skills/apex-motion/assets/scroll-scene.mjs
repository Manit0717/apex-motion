/**
 * Native scroll progress for a sticky participant inside a longer track.
 * The render callback should only update styles. Return the cleanup on unmount.
 */
export function progress(top, travel, inset = 0) {
  return travel > 0 ? Math.max(0, Math.min(1, (inset - top) / travel)) : 0;
}

export function attachScene(track, panel, render) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let disposed = false;
  function draw() {
    frame = 0;
    const still = media.matches;
    const inset = parseFloat(getComputedStyle(panel).top) || 0;
    const p = progress(
      track.getBoundingClientRect().top,
      track.offsetHeight - panel.offsetHeight,
      inset,
    );
    render(still ? 0 : p, still);
  }
  function queue() {
    if (!disposed && !frame) frame = requestAnimationFrame(draw);
  }
  const observer = new ResizeObserver(queue);
  observer.observe(track);
  observer.observe(panel);
  media.addEventListener("change", queue);
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  draw();
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    media.removeEventListener("change", queue);
    window.removeEventListener("scroll", queue);
    window.removeEventListener("resize", queue);
  };
}
