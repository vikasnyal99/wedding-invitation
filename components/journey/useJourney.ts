"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Gesture-driven step journey shared by the Temple and Pahadi invitations.
 *
 * Touch and trackpad input "pull" the camera live (the stage receives a
 * `--pull` custom property between -1 and 1) before a step is committed, so
 * every gesture produces immediate, visible forward movement. A committed step
 * locks input until the camera transition has finished, and a single trackpad
 * swipe (with its inertia tail) never advances more than one step.
 */
export function useJourney(stepCount: number, lockMs = 1500) {
  const stageRef = useRef<HTMLElement>(null);
  const stepRef = useRef(0);
  const lockUntil = useRef(0);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const lastStep = stepCount - 1;

  const setPull = useCallback((value: number, live: boolean) => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty("--pull", value.toFixed(3));
    stage.classList.toggle("is-pulling", live);
  }, []);

  const go = useCallback((dir: number) => {
    const now = Date.now();
    if (now < lockUntil.current) return false;
    const next = Math.max(0, Math.min(lastStep, stepRef.current + dir));
    if (next === stepRef.current) return false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lockUntil.current = now + (reduced ? 250 : lockMs);
    stepRef.current = next;
    setDirection(dir > 0 ? 1 : -1);
    setStep(next);
    return true;
  }, [lastStep, lockMs]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Wheel / trackpad: accumulate the gesture into a live pull, commit past a threshold.
    let wheelAccum = 0;
    let wheelSpent = false;
    let wheelTimer = 0;
    const releaseWheel = () => {
      wheelAccum = 0;
      wheelSpent = false;
      setPull(0, false);
    };
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const delta = event.deltaMode === 1 ? event.deltaY * 32 : event.deltaY;
      window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(releaseWheel, 210);
      if (wheelSpent || Date.now() < lockUntil.current) return;
      wheelAccum += delta;
      const dir = Math.sign(wheelAccum);
      const atEdge = (dir > 0 && stepRef.current === lastStep) || (dir < 0 && stepRef.current === 0);
      const ratio = Math.max(-1, Math.min(1, wheelAccum / 140));
      setPull(atEdge ? ratio * 0.18 : ratio, true);
      if (Math.abs(wheelAccum) >= 85 && !atEdge) {
        wheelSpent = true;
        setPull(0, false);
        go(dir);
      }
    };

    // Touch: the camera follows the finger, the step commits on release.
    let touchStartY: number | null = null;
    let touchStartX = 0;
    let touchStartTime = 0;
    const onTouchStart = (event: TouchEvent) => {
      if ((event.target as HTMLElement)?.closest("a,button")) { touchStartY = null; return; }
      touchStartY = event.touches[0]?.clientY ?? null;
      touchStartX = event.touches[0]?.clientX ?? 0;
      touchStartTime = Date.now();
    };
    const onTouchMove = (event: TouchEvent) => {
      event.preventDefault();
      if (touchStartY === null || Date.now() < lockUntil.current) return;
      const distance = touchStartY - (event.touches[0]?.clientY ?? touchStartY);
      const dir = Math.sign(distance);
      const atEdge = (dir > 0 && stepRef.current === lastStep) || (dir < 0 && stepRef.current === 0);
      const ratio = Math.max(-1, Math.min(1, distance / Math.min(260, window.innerHeight * 0.32)));
      setPull(atEdge ? ratio * 0.18 : ratio, true);
    };
    const onTouchEnd = (event: TouchEvent) => {
      if (touchStartY === null) return;
      const touch = event.changedTouches[0];
      const distance = touchStartY - (touch?.clientY ?? touchStartY);
      const sideways = Math.abs((touch?.clientX ?? touchStartX) - touchStartX);
      const quickFlick = Date.now() - touchStartTime < 260 && Math.abs(distance) > 24;
      touchStartY = null;
      setPull(0, false);
      if ((Math.abs(distance) >= 46 || quickFlick) && Math.abs(distance) > sideways) go(distance > 0 ? 1 : -1);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const forward = ["ArrowDown", "PageDown", "ArrowRight", " "].includes(event.key);
      const backward = ["ArrowUp", "PageUp", "ArrowLeft"].includes(event.key);
      if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        lockUntil.current = 0;
        const target = event.key === "Home" ? 0 : lastStep;
        go(target - stepRef.current);
        return;
      }
      if (!forward && !backward) return;
      if ((event.target as HTMLElement)?.tagName === "BUTTON" && event.key === " ") return;
      event.preventDefault();
      go(forward ? 1 : -1);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(wheelTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [go, lastStep, setPull]);

  return { stageRef, step, direction, lastStep, go };
}

/** Keeps the previous step around briefly so its copy can play an exit animation. */
export function useLeavingStep(step: number, duration = 650) {
  const [leaving, setLeaving] = useState<number | null>(null);
  const previous = useRef(step);
  useEffect(() => {
    if (previous.current === step) return;
    setLeaving(previous.current);
    previous.current = step;
    const timer = window.setTimeout(() => setLeaving(null), duration);
    return () => window.clearTimeout(timer);
  }, [step, duration]);
  return leaving;
}
