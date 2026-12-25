"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

/**
 * Teaches guests to scroll without any words, for people who have never used a scrolling site:
 *  1. the top of a painted temple doorway peeks up from the bottom edge with its bell swaying —
 *     something is clearly waiting below;
 *  2. if nobody touches the screen for a few seconds, the page itself breathes a little way down
 *     and back, so the scene visibly starts to move;
 *  3. a tap anywhere (not on a link or button) glides gently to the next part.
 * The doorway and the nudge go away for good after the guest's own first scroll; tapping keeps working.
 *
 * `stops` returns scroll positions (in px) a tap should glide to. By default every section of the
 * page is a stop, and tall pinned sections get one stop per screen (or the points they name in data-guide).
 */
const IDLE_MS = 3000;
const REPEAT_MS = 6500;
const MAX_NUDGES = 4;

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
const jump = (y: number) => window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });

function defaultStops(root: HTMLElement | null): number[] {
  if (!root) return [];
  const vh = window.innerHeight;
  const stops: number[] = [];
  for (const node of Array.from(root.children) as HTMLElement[]) {
    if (node.tagName !== "SECTION") continue;
    const top = node.getBoundingClientRect().top + window.scrollY;
    const height = node.offsetHeight;
    // A pinned section can name where its picture is fully open, e.g. data-guide="0.5" (fractions of its pinned travel).
    const marks = node.dataset.guide?.split(",").map(Number).filter((n) => !Number.isNaN(n));
    if (marks?.length) { marks.forEach((m) => stops.push(top + m * Math.max(0, height - vh))); continue; }
    stops.push(top);
    for (let y = top + vh; y < top + height - vh * 1.5; y += vh) stops.push(y);
    if (height > vh * 1.05) stops.push(top + height - vh);
  }
  return stops;
}

export default function ScrollGuide({ rootRef, stops, className = "" }: { rootRef?: RefObject<HTMLElement | null>; stops?: () => number[]; className?: string }) {
  const [gone, setGone] = useState(false);
  const stopsRef = useRef(stops);
  useEffect(() => { stopsRef.current = stops; });

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let programmatic = false;
    let animation = 0;
    let idleTimer = 0;
    let nudges = 0;
    let dismissed = false;

    const stopAnimation = () => { cancelAnimationFrame(animation); animation = 0; programmatic = false; };

    // Glide along a path of [y, duration] legs, driven by rAF so it ignores CSS smooth scrolling.
    const glide = (legs: [number, number][], onDone?: () => void) => {
      stopAnimation();
      programmatic = true;
      let leg = 0;
      let from = window.scrollY;
      let start = performance.now();
      const step = (now: number) => {
        const [to, duration] = legs[leg];
        const t = Math.min(1, (now - start) / duration);
        jump(from + (to - from) * ease(t));
        if (t < 1) { animation = requestAnimationFrame(step); return; }
        leg += 1;
        if (leg >= legs.length) { animation = 0; requestAnimationFrame(() => { programmatic = false; onDone?.(); }); return; }
        from = window.scrollY;
        start = now;
        animation = requestAnimationFrame(step);
      };
      animation = requestAnimationFrame(step);
    };

    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      window.clearTimeout(idleTimer);
      setGone(true);
    };

    const scheduleNudge = (delay: number) => {
      window.clearTimeout(idleTimer);
      if (dismissed || reduced || nudges >= MAX_NUDGES) return;
      idleTimer = window.setTimeout(() => {
        if (dismissed || window.scrollY > 4) return;
        nudges += 1;
        const depth = Math.min(maxScroll(), Math.round(window.innerHeight * 0.16));
        // Down a little, a short pause, then back: the scene starts to move and settles again.
        glide([[depth, 900], [depth, 260], [0, 1000]], () => scheduleNudge(REPEAT_MS));
      }, delay);
    };

    // Anything the guest does themselves cancels a nudge or glide in progress.
    const onUserInput = () => {
      if (animation) stopAnimation();
    };
    const onUserScroll = () => {
      onUserInput();
      dismiss();
    };
    const onKey = (event: KeyboardEvent) => {
      if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " ", "End", "Home"].includes(event.key)) onUserScroll();
    };
    const onScroll = () => {
      if (!programmatic && window.scrollY > 24) dismiss();
    };

    const onTap = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      const target = event.target as Element | null;
      if (target?.closest("a, button, input, textarea, select, label, summary, [role='button'], [data-no-advance]")) return;
      if (window.getSelection()?.toString()) return;
      const y = window.scrollY;
      const list = (stopsRef.current?.() ?? defaultStops(rootRef?.current ?? null)).concat(maxScroll());
      const next = list.map((s) => Math.min(maxScroll(), Math.round(s))).sort((a, b) => a - b).find((s) => s > y + window.innerHeight * 0.3);
      if (next === undefined) return;
      dismiss();
      if (reduced) { jump(next); return; }
      const distance = next - y;
      glide([[next, Math.min(1700, Math.max(800, distance * 0.9))]]);
    };

    window.addEventListener("wheel", onUserScroll, { passive: true });
    window.addEventListener("touchmove", onUserScroll, { passive: true });
    window.addEventListener("touchstart", onUserInput, { passive: true });
    window.addEventListener("pointerdown", onUserInput, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("click", onTap);
    if (window.scrollY > 24) dismiss(); else scheduleNudge(IDLE_MS);

    return () => {
      stopAnimation();
      window.clearTimeout(idleTimer);
      window.removeEventListener("wheel", onUserScroll);
      window.removeEventListener("touchmove", onUserScroll);
      window.removeEventListener("touchstart", onUserInput);
      window.removeEventListener("pointerdown", onUserInput);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("click", onTap);
    };
  }, [rootRef]);

  // The top of the temple doorway — blue, red and gold bands — with its bell, rising out of mist.
  return <div className={`scroll-guide ${gone ? "is-gone" : ""} ${className}`} aria-hidden="true">
    <svg className="scroll-guide__door" viewBox="0 0 160 92">
      <defs>
        <radialGradient id="sg-light" cx="50%" cy="85%" r="70%">
          <stop offset="0" stopColor="#fff1c8" />
          <stop offset=".55" stopColor="#f6c56f" stopOpacity=".85" />
          <stop offset="1" stopColor="#c9782e" stopOpacity=".55" />
        </radialGradient>
        <linearGradient id="sg-brass" x1="0" x2="1">
          <stop offset="0" stopColor="#9a6a26" />
          <stop offset=".45" stopColor="#f3cf7a" />
          <stop offset="1" stopColor="#8a5a1c" />
        </linearGradient>
      </defs>
      <path d="M22 92V62a58 58 0 0 1 116 0v30Z" fill="url(#sg-light)" />
      <path d="M14 92V62a66 66 0 0 1 132 0v30" fill="none" stroke="#3c5fae" strokeWidth="6" />
      <path d="M19.5 92V62a60.5 60.5 0 0 1 121 0v30" fill="none" stroke="#c93a2c" strokeWidth="5" />
      <path d="M24 92V62a56 56 0 0 1 112 0v30" fill="none" stroke="#f0b840" strokeWidth="3.5" />
      <g className="scroll-guide__bell">
        <line x1="80" y1="6" x2="80" y2="30" stroke="#7a5524" strokeWidth="1.6" />
        <path d="M70 52c0-13 3-20 10-21 7 1 10 8 10 21l3 4H67Z" fill="url(#sg-brass)" stroke="#6e4818" strokeWidth=".8" />
        <circle className="scroll-guide__clapper" cx="80" cy="59" r="2.6" fill="#8a5a1c" />
      </g>
    </svg>
  </div>;
}
