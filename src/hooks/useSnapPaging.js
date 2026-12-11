import { useEffect } from "react";

// Section-by-section scrolling for a page made of full-screen sections.
//
// The direct children of the container marked `snap-start` are the sections.
// - CSS scroll snapping on <html> handles touch swipes and the scrollbar.
// - Mouse wheel, touchpad and keyboard scrolling are taken over to glide to
//   the next or previous stop with an eased animation, instead of the
//   browser's abrupt snap jump. One scroll gesture moves one section.
// - Inactive on short screens (snapping is off there too) and for visitors
//   who prefer reduced motion; the browser's own snapping is used then.

const SNAP_CLASSES = [
  "snap-y",
  "snap-mandatory",
  "[@media(max-height:500px)]:snap-none",
];
const DURATION_MS = 800; // length of one section-to-section glide
const GESTURE_GAP_MS = 250; // wheel silence that ends one scroll gesture
const MIN_GESTURE_PX = 15; // ignore touchpad jitter smaller than this

const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

// Wheel deltas can come in lines or pages (Firefox); convert to pixels.
const wheelPixels = (e) =>
  e.deltaMode === 1
    ? e.deltaY * 16
    : e.deltaMode === 2
      ? e.deltaY * window.innerHeight
      : e.deltaY;

export default function useSnapPaging(containerRef) {
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add(...SNAP_CLASSES);

    const shortScreen = window.matchMedia("(max-height: 500px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const active = () => !shortScreen.matches && !reducedMotion.matches;

    let frame = 0;
    let animating = false;
    let lastWheelAt = -Infinity;
    let gestureDelta = 0;
    let gestureUsed = false;

    // Scroll positions to stop at: the top of every section, plus extra steps
    // through a section taller than the window, so no content is skipped.
    // (active() guarantees a window taller than 500px, so the loop ends.)
    function stops() {
      const height = window.innerHeight;
      const max = html.scrollHeight - height;
      const step = Math.round(height * 0.8); // keep some overlap under the nav
      const positions = [];
      const sections = containerRef.current.querySelectorAll(
        ":scope > .snap-start",
      );
      for (const el of sections) {
        const rect = el.getBoundingClientRect();
        const top = Math.round(rect.top + window.scrollY);
        const lastInside = top + Math.round(rect.height) - height;
        for (let y = top; y < lastInside; y += step) positions.push(y);
        positions.push(Math.max(top, lastInside));
      }
      const clamped = positions.map((y) => Math.min(y, max));
      return [...new Set(clamped)].sort((a, b) => a - b);
    }

    function glideTo(target) {
      const start = window.scrollY;
      const distance = target - start;
      if (Math.abs(distance) < 1) return;
      animating = true;
      // Snapping would catch every intermediate frame; pause it meanwhile.
      html.style.scrollSnapType = "none";
      let startedAt; // time of the first frame, so t never goes below 0
      const step = (now) => {
        startedAt ??= now;
        const t = Math.min((now - startedAt) / DURATION_MS, 1);
        window.scrollTo({
          top: start + distance * easeInOutCubic(t),
          behavior: "instant",
        });
        if (t < 1) {
          frame = requestAnimationFrame(step);
        } else {
          animating = false;
          html.style.scrollSnapType = "";
        }
      };
      frame = requestAnimationFrame(step);
    }

    function move(direction) {
      const y = window.scrollY;
      const all = stops();
      const target =
        direction > 0
          ? all.find((top) => top > y + 1)
          : all.findLast((top) => top < y - 1);
      if (target !== undefined) glideTo(target);
    }

    function onWheel(e) {
      if (!active() || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY))
        return;
      e.preventDefault();
      const now = performance.now();
      if (now - lastWheelAt > GESTURE_GAP_MS) {
        gestureDelta = 0;
        gestureUsed = false;
      }
      lastWheelAt = now;
      gestureDelta += wheelPixels(e);
      if (animating || gestureUsed || Math.abs(gestureDelta) < MIN_GESTURE_PX)
        return;
      gestureUsed = true;
      move(Math.sign(gestureDelta));
    }

    function onKeyDown(e) {
      if (!active() || e.altKey || e.ctrlKey || e.metaKey) return;
      const el = e.target;
      if (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))
        return;
      let direction = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[
        e.key
      ];
      if (e.key === " " && el.tagName !== "BUTTON")
        direction = e.shiftKey ? -1 : 1;
      if (e.key === "Home" || e.key === "End") {
        e.preventDefault();
        const all = stops();
        if (!animating) glideTo(e.key === "Home" ? all[0] : all.at(-1));
        return;
      }
      if (!direction) return;
      e.preventDefault();
      if (!animating) move(direction);
    }

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      html.style.scrollSnapType = "";
      html.classList.remove(...SNAP_CLASSES);
    };
  }, [containerRef]);
}
