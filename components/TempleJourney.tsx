"use client";

import { useEffect, useRef, useState } from "react";
import type { Invitation } from "@/lib/invitations";
import "@/app/sv-templates/temple-journey.css";

const scenes = [
  { image: "/images/concepts/temple-passage.webp", zoom: 1, position: "center" },
  { image: "/images/concepts/temple-passage.webp", zoom: 1.26, position: "center" },
  { image: "/images/concepts/temple-entrance-close.webp", zoom: 1, position: "center" },
  { image: "/images/concepts/temple-inner-hall.webp", zoom: 1, position: "center" },
  { image: "/images/concepts/temple-inner-hall.webp", zoom: 1.26, position: "center" },
  { image: "/images/concepts/temple-shrine.webp", zoom: 1, position: "center" },
] as const;

const lastStep = scenes.length - 1;

export default function TempleJourney({ invitation }: { invitation: Invitation }) {
  const stageRef = useRef<HTMLElement>(null);
  const stepRef = useRef(0);
  const lockUntil = useRef(0);
  const touchStartY = useRef<number | null>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const active = () => {
      const bounds = stage.getBoundingClientRect();
      return bounds.top <= 2 && bounds.bottom > window.innerHeight * 0.45;
    };

    const move = (direction: number) => {
      if (Date.now() < lockUntil.current) return;
      const next = Math.max(0, Math.min(lastStep, stepRef.current + direction));
      if (next === stepRef.current) return;
      stepRef.current = next;
      lockUntil.current = Date.now() + 1200;
      setStep(next);
    };

    const onWheel = (event: WheelEvent) => {
      if (!active() || Math.abs(event.deltaY) < 8) return;
      if (stepRef.current === lastStep && event.deltaY > 0) return;
      event.preventDefault();
      move(event.deltaY > 0 ? 1 : -1);
    };

    const onTouchStart = (event: TouchEvent) => {
      if (active()) touchStartY.current = event.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!active() || touchStartY.current === null) return;
      const distance = touchStartY.current - (event.touches[0]?.clientY ?? touchStartY.current);
      if (stepRef.current < lastStep || distance < 0) event.preventDefault();
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (!active() || touchStartY.current === null) return;
      const distance = touchStartY.current - (event.changedTouches[0]?.clientY ?? touchStartY.current);
      touchStartY.current = null;
      if (Math.abs(distance) < 45) return;
      if (distance > 0 && stepRef.current === lastStep) return;
      move(distance > 0 ? 1 : -1);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (!active() || event.altKey || event.ctrlKey || event.metaKey) return;
      const forward = event.key === "ArrowDown" || event.key === "PageDown" || event.key === " ";
      const backward = event.key === "ArrowUp" || event.key === "PageUp";
      if (!forward && !backward) return;
      if (forward && stepRef.current === lastStep) return;
      event.preventDefault();
      move(forward ? 1 : -1);
    };

    stage.addEventListener("wheel", onWheel, { passive: false });
    stage.addEventListener("touchstart", onTouchStart, { passive: true });
    stage.addEventListener("touchmove", onTouchMove, { passive: false });
    stage.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      stage.removeEventListener("wheel", onWheel);
      stage.removeEventListener("touchstart", onTouchStart);
      stage.removeEventListener("touchmove", onTouchMove);
      stage.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const advance = () => {
    if (step === lastStep) {
      document.getElementById("our-story")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (Date.now() < lockUntil.current) return;
    stepRef.current = step + 1;
    lockUntil.current = Date.now() + 1200;
    setStep(step + 1);
  };

  const goBack = () => {
    if (step === 0 || Date.now() < lockUntil.current) return;
    stepRef.current = step - 1;
    lockUntil.current = Date.now() + 1200;
    setStep(step - 1);
  };

  return (
    <section className="temple-journey" ref={stageRef} aria-label="Temple invitation journey">
      {scenes.map((scene, index) => (
        <div
          key={index}
          className={`temple-journey__scene ${index === step ? "is-current" : index < step ? "is-past" : "is-next"}`}
          style={{
            backgroundImage: `url('${scene.image}')`,
            backgroundPosition: scene.position,
            "--scene-zoom": scene.zoom,
          } as React.CSSProperties}
          aria-hidden="true"
        />
      ))}
      <div className="temple-journey__shade" aria-hidden="true" />
      <div className="temple-journey__light" aria-hidden="true" />

      {step < lastStep && (
        <div className="temple-journey__copy" key={step} aria-live="polite">
          {step === 0 && <>
            <p className="temple-journey__eyebrow">A JOURNEY OF BLESSINGS</p>
            <h1>Step into<br /><em>our story.</em></h1>
            <p>Walk with us toward a moment made sacred by love.</p>
          </>}
          {step === 1 && <>
            <p className="temple-journey__eyebrow">WITH THE BLESSINGS OF OUR FAMILIES</p>
            <h1>{invitation.bride} <em>&amp;</em> {invitation.groom}</h1>
            <p>The beginning of our forever.</p>
          </>}
          {step === 2 && <>
            <p className="temple-journey__eyebrow">CLOSER TO THE CELEBRATION</p>
            <h1>Every step,<br /><em>a blessing.</em></h1>
          </>}
          {step === 3 && <>
            <p className="temple-journey__eyebrow">BENEATH THE TEMPLE ARCHES</p>
            <h1>Come a little<br /><em>closer.</em></h1>
          </>}
          {step === 4 && <>
            <p className="temple-journey__eyebrow">AT THE HEART OF THE TEMPLE</p>
            <h1>A moment<br /><em>of grace.</em></h1>
          </>}
        </div>
      )}

      {step === lastStep && (
        <div className="temple-journey__final" aria-live="polite">
          <p>AT THE FEET OF SHRI RAM</p>
          <h1>{invitation.bride} <em>&amp;</em> {invitation.groom}</h1>
          <span>With love and blessings</span>
        </div>
      )}

      <div className="temple-journey__controls">
        <button type="button" onClick={goBack} disabled={step === 0} aria-label="Previous temple view">↑</button>
        <span aria-live="off">{String(step + 1).padStart(2, "0")} / {String(scenes.length).padStart(2, "0")}</span>
        <button type="button" onClick={advance} aria-label={step === lastStep ? "Continue the invitation" : "Move closer to the temple"}>↓</button>
      </div>
      <p className="temple-journey__hint">{step === lastStep ? "SWIPE OR SCROLL TO CONTINUE" : "SWIPE OR SCROLL TO MOVE CLOSER"}</p>
    </section>
  );
}
