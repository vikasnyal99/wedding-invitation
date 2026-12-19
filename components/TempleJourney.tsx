"use client";

import { useEffect, useRef, useState } from "react";
import type { Invitation } from "@/lib/invitations";
import "@/app/sv-templates/temple-journey.css";

const views = [
  { image: "/images/concepts/temple-passage.webp", name: "approach" },
  { image: "/images/concepts/temple-gate-v2.webp", name: "gate" },
  { image: "/images/concepts/temple-shrine.webp", name: "shrine" },
  { image: "/images/concepts/temple-feet-card-v2.webp", name: "feet" },
] as const;
const phases = [0, 0, 0, 1, 2, 3] as const;
const cameras = [
  { scale: 1, x: "0%" }, { scale: 1.34, x: "-5%" },
  { scale: 1.82, x: "-13%" }, { scale: 1, x: "0%" },
  { scale: 1.1, x: "0%" }, { scale: 1, x: "0%" },
] as const;
const lastStep = phases.length - 1;

export default function TempleJourney({ invitation }: { invitation: Invitation }) {
  const stepRef = useRef(0);
  const lockUntil = useRef(0);
  const lastWheelEvent = useRef(0);
  const touchStartY = useRef<number | null>(null);
  const [step, setStep] = useState(0);
  const phase = phases[step];
  const camera = cameras[step];
  const activeEvent = step >= 1 && step <= 3 ? invitation.events?.[step - 1] : undefined;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const move = (direction: number) => {
      if (Date.now() < lockUntil.current) return;
      const next = Math.max(0, Math.min(lastStep, stepRef.current + direction));
      if (next === stepRef.current) return;
      stepRef.current = next;
      lockUntil.current = Date.now() + 1050;
      setStep(next);
    };
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 6) return;
      event.preventDefault();
      const now = Date.now();
      const freshGesture = now - lastWheelEvent.current > 340;
      lastWheelEvent.current = now;
      if (freshGesture) move(event.deltaY > 0 ? 1 : -1);
    };
    const onTouchStart = (event: TouchEvent) => {
      touchStartY.current = event.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (event: TouchEvent) => event.preventDefault();
    const onTouchEnd = (event: TouchEvent) => {
      if (touchStartY.current === null) return;
      const distance = touchStartY.current - (event.changedTouches[0]?.clientY ?? touchStartY.current);
      touchStartY.current = null;
      if (Math.abs(distance) >= 42) move(distance > 0 ? 1 : -1);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const forward = event.key === "ArrowDown" || event.key === "PageDown" || event.key === " ";
      const backward = event.key === "ArrowUp" || event.key === "PageUp";
      if (!forward && !backward) return;
      event.preventDefault();
      move(forward ? 1 : -1);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const navigate = (direction: number) => {
    if (Date.now() < lockUntil.current) return;
    const next = Math.max(0, Math.min(lastStep, stepRef.current + direction));
    if (next === stepRef.current) return;
    stepRef.current = next;
    lockUntil.current = Date.now() + 1050;
    setStep(next);
  };

  return <section className="temple-journey" aria-label="Temple wedding invitation">
    {views.map((view, index) => <div
      key={view.name}
      className={`temple-journey__scene temple-journey__scene--${view.name} ${index === phase ? "is-current" : index < phase ? "is-past" : "is-next"}`}
      style={{
        backgroundImage: `url('${view.image}')`,
        "--camera-scale": index === phase ? camera.scale : 1,
        "--camera-x": index === phase ? camera.x : "0%",
      } as React.CSSProperties}
      aria-hidden="true"
    />)}
    <div className="temple-journey__shade" aria-hidden="true" />
    <div className="temple-journey__light" aria-hidden="true" />

    {step < lastStep && <div className={`temple-journey__copy temple-journey__copy--${step}`} key={step} aria-live="polite">
      {step === 0 && <>
        <p className="temple-journey__eyebrow">WITH THE BLESSINGS OF SHRI RAM</p>
        <h1>A journey to<br /><em>our wedding</em></h1>
        <p>Come closer with every swipe.</p>
      </>}
      {activeEvent && <>
        <p className="temple-journey__eyebrow">THE CELEBRATIONS · {String(step).padStart(2, "0")}</p>
        <h1>{activeEvent.title}</h1>
        <p>{activeEvent.description}</p>
        <span className="temple-journey__detail">{activeEvent.detail ?? "Details to follow"}</span>
      </>}
      {step === 4 && <>
        <p className="temple-journey__eyebrow">WHERE WE CELEBRATE</p>
        <h1>The venue</h1>
        <p>{invitation.venueLabel ?? "Venue details coming soon"}</p>
        <span className="temple-journey__detail">{invitation.dateLabel ?? "Date to be announced"}</span>
      </>}
    </div>}

    {step === lastStep && <div className="temple-journey__final" aria-live="polite">
      <p>WITH THE BLESSINGS OF OUR FAMILIES</p>
      <h1>{invitation.bride} <em>&amp;</em> {invitation.groom}</h1>
      <span>warmly welcome you to their wedding celebration</span>
    </div>}

    <div className="temple-journey__controls" aria-label="Journey controls">
      <button type="button" onClick={() => navigate(-1)} disabled={step === 0} aria-label="Previous temple view">↑</button>
      <span>{String(step + 1).padStart(2, "0")} <i>/</i> {String(phases.length).padStart(2, "0")}</span>
      <button type="button" onClick={() => navigate(1)} disabled={step === lastStep} aria-label="Move closer to the temple">↓</button>
    </div>
    <p className="temple-journey__hint">{step === lastStep ? `WITH LOVE, ${invitation.bride.toUpperCase()} & ${invitation.groom.toUpperCase()}` : "SWIPE UP TO MOVE CLOSER"}</p>
  </section>;
}
