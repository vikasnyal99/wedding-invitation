"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

/**
 * A pinned section whose panels travel sideways while the page scrolls down. Scrolling down still
 * works exactly as before; this adds sideways control on top of it, because a guest who sees panels
 * moving left/right naturally tries to swipe them:
 *  - a finger swipe left/right drags the panels with the finger and settles on the nearest one;
 *  - a sideways trackpad swipe (or Shift + mouse wheel) moves them too, then settles;
 *  - `goTo(index)` glides to a panel (for arrow and dot buttons).
 * Everything is translated into the page's vertical scroll position, so the scroll-driven
 * animation, the progress bars and the rest of the page stay in step.
 */
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const jump = (y: number) => window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });

export function useSidewaysTrack(sectionRef: RefObject<HTMLElement | null>, stickyRef: RefObject<HTMLElement | null>, panels: number) {
  const [active, setActive] = useState(0);
  const animation = useRef(0);

  // Where the track starts on the page and how far the page scrolls while it is pinned.
  const geometry = useCallback(() => {
    const section = sectionRef.current;
    const sticky = stickyRef.current;
    if (!section || !sticky) return null;
    const top = section.getBoundingClientRect().top + window.scrollY;
    const travel = Math.max(1, section.offsetHeight - sticky.offsetHeight);
    return { top, travel, step: travel / Math.max(1, panels - 1) };
  }, [sectionRef, stickyRef, panels]);

  const stop = () => { cancelAnimationFrame(animation.current); animation.current = 0; };

  const glideTo = useCallback((y: number) => {
    stop();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = window.scrollY;
    if (reduced || Math.abs(y - from) < 2) { jump(y); return; }
    const duration = Math.min(900, Math.max(420, Math.abs(y - from) * 0.8));
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      jump(from + (y - from) * ease(t));
      animation.current = t < 1 ? requestAnimationFrame(step) : 0;
    };
    animation.current = requestAnimationFrame(step);
  }, []);

  const goTo = useCallback((index: number) => {
    const g = geometry();
    if (!g) return;
    const k = Math.max(0, Math.min(panels - 1, index));
    glideTo(g.top + k * g.step);
  }, [geometry, glideTo, panels]);

  useEffect(() => {
    const sticky = stickyRef.current;
    if (!sticky) return;

    const position = () => {
      const g = geometry();
      if (!g) return 0;
      return Math.max(0, Math.min(panels - 1, (window.scrollY - g.top) / g.step));
    };
    const clampY = (y: number) => {
      const g = geometry();
      return g ? Math.max(g.top, Math.min(g.top + g.travel, y)) : y;
    };
    // Only take over sideways gestures while the track fills the screen.
    const engaged = () => {
      const rect = sticky.getBoundingClientRect();
      return rect.top > -2 && rect.top < window.innerHeight * 0.35 && rect.bottom > window.innerHeight * 0.65;
    };
    // One screen width of sideways movement equals one panel.
    const pxToScroll = (dx: number) => {
      const g = geometry();
      return g ? (dx / window.innerWidth) * g.step : 0;
    };
    const settle = (direction = 0) => {
      const g = geometry();
      if (!g) return;
      const at = position();
      const target = direction > 0 ? Math.ceil(at - 0.08) : direction < 0 ? Math.floor(at + 0.08) : Math.round(at);
      glideTo(g.top + Math.max(0, Math.min(panels - 1, target)) * g.step);
    };

    const onScroll = () => {
      const index = Math.round(position());
      setActive((previous) => (previous === index ? previous : index));
    };

    // --- Finger swipes ---
    let startX = 0;
    let startY = 0;
    let startScroll = 0;
    let lastX = 0;
    let lastT = 0;
    let velocity = 0;
    let mode: "none" | "sideways" | "vertical" = "none";
    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) { mode = "vertical"; return; }
      stop();
      const touch = event.touches[0];
      startX = lastX = touch.clientX;
      startY = touch.clientY;
      startScroll = window.scrollY;
      lastT = performance.now();
      velocity = 0;
      mode = "none";
    };
    const onTouchMove = (event: TouchEvent) => {
      if (mode === "vertical" || event.touches.length !== 1) return;
      const touch = event.touches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;
      if (mode === "none") {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        mode = Math.abs(dx) > Math.abs(dy) * 1.15 && engaged() ? "sideways" : "vertical";
        if (mode === "vertical") return;
        startX = touch.clientX; // start the drag from here so it does not jump by the slop
      }
      if (event.cancelable) event.preventDefault();
      const now = performance.now();
      velocity = (touch.clientX - lastX) / Math.max(1, now - lastT);
      lastX = touch.clientX;
      lastT = now;
      // Finger moves left → the next panel comes in from the right, like turning a page.
      jump(clampY(startScroll - pxToScroll(touch.clientX - startX)));
    };
    const onTouchEnd = () => {
      if (mode === "sideways") settle(Math.abs(velocity) > 0.25 ? -Math.sign(velocity) : 0);
      mode = "none";
    };

    // --- Trackpad sideways swipes and Shift + wheel ---
    let wheelTimer = 0;
    let wheelDirection = 0;
    const onWheel = (event: WheelEvent) => {
      const sideways = Math.abs(event.deltaX) > Math.abs(event.deltaY) * 1.1 ? event.deltaX : event.shiftKey ? event.deltaY : 0;
      if (!sideways || !engaged()) return;
      event.preventDefault();
      stop();
      const delta = event.deltaMode === 1 ? sideways * 32 : sideways;
      wheelDirection = Math.sign(delta);
      jump(clampY(window.scrollY + pxToScroll(delta)));
      window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => settle(wheelDirection), 160);
    };

    const cancelGlide = () => stop();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", cancelGlide, { passive: true });
    sticky.addEventListener("touchstart", onTouchStart, { passive: true });
    sticky.addEventListener("touchmove", onTouchMove, { passive: false });
    sticky.addEventListener("touchend", onTouchEnd);
    sticky.addEventListener("touchcancel", onTouchEnd);
    sticky.addEventListener("wheel", onWheel, { passive: false });
    onScroll();
    return () => {
      stop();
      window.clearTimeout(wheelTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", cancelGlide);
      sticky.removeEventListener("touchstart", onTouchStart);
      sticky.removeEventListener("touchmove", onTouchMove);
      sticky.removeEventListener("touchend", onTouchEnd);
      sticky.removeEventListener("touchcancel", onTouchEnd);
      sticky.removeEventListener("wheel", onWheel);
    };
  }, [geometry, glideTo, panels, stickyRef]);

  return { active, goTo };
}
