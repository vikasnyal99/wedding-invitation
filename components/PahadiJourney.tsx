"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Invitation } from "@/lib/invitations";
import "@/app/sv-templates/pahadi.css";

const views = [
  { name: "hills", image: "/images/concepts/pahadi-wide.webp" },
  { name: "terrace", image: "/images/concepts/pahadi-terrace.webp" },
  { name: "porch", image: "/images/concepts/pahadi-porch.webp" },
  { name: "door", image: "/images/concepts/pahadi-door.webp" },
] as const;
const phases = [0, 0, 1, 1, 2, 3, 3] as const;
const camera = [1, 1.31, 1, 1.22, 1.07, 1, 1.22] as const;
const lastStep = phases.length - 1;

export default function PahadiJourney({ invitation }: { invitation: Invitation }) {
  const [step, setStep] = useState(0);
  const stepRef = useRef(0);
  const lockUntil = useRef(0);
  const lastWheel = useRef(0);
  const touchStart = useRef<number | null>(null);
  const phase = phases[step];
  const event = step > 0 && step < lastStep ? invitation.events?.[step - 1] : undefined;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const move = (direction: number) => {
      if (Date.now() < lockUntil.current) return;
      const next = Math.max(0, Math.min(lastStep, stepRef.current + direction));
      if (next === stepRef.current) return;
      stepRef.current = next;
      lockUntil.current = Date.now() + 1080;
      setStep(next);
    };
    const onWheel = (input: WheelEvent) => {
      if (Math.abs(input.deltaY) < 6) return;
      input.preventDefault();
      const now = Date.now();
      const freshGesture = now - lastWheel.current > 340;
      lastWheel.current = now;
      if (freshGesture) move(input.deltaY > 0 ? 1 : -1);
    };
    const onTouchStart = (input: TouchEvent) => { touchStart.current = input.touches[0]?.clientY ?? null; };
    const onTouchMove = (input: TouchEvent) => input.preventDefault();
    const onTouchEnd = (input: TouchEvent) => {
      if (touchStart.current === null) return;
      const distance = touchStart.current - (input.changedTouches[0]?.clientY ?? touchStart.current);
      touchStart.current = null;
      if (Math.abs(distance) >= 40) move(distance > 0 ? 1 : -1);
    };
    const onKeyDown = (input: KeyboardEvent) => {
      if (input.altKey || input.ctrlKey || input.metaKey) return;
      const forward = input.key === "ArrowDown" || input.key === "PageDown" || input.key === " ";
      const backward = input.key === "ArrowUp" || input.key === "PageUp";
      if (!forward && !backward) return;
      input.preventDefault();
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
    lockUntil.current = Date.now() + 1080;
    setStep(next);
  };

  return <main className={`pahadi-journey ${step === lastStep ? "pahadi-journey--final" : ""}`} aria-label="Pahadi wedding invitation">
    {views.map((view, index) => <div
      key={view.name}
      className={`pahadi-journey__scene pahadi-journey__scene--${view.name} ${index === phase ? "is-current" : index < phase ? "is-past" : "is-next"}`}
      style={{ backgroundImage: `url('${view.image}')`, "--camera-scale": index === phase ? camera[step] : 1 } as React.CSSProperties}
      aria-hidden="true"
    />)}
    <div className="pahadi-journey__shade" aria-hidden="true" />
    <div className="pahadi-journey__mist" aria-hidden="true" />
    <div className="pahadi-journey__frame" aria-hidden="true" />

    <nav className="pahadi-journey__nav" aria-label="Sample navigation">
      <Link href="/sv-templates">← All styles</Link>
      <span>VEDIHO <i>✦</i> INVITATIONS</span>
      <span className="pahadi-journey__nav-name">THE PAHADI WEDDING</span>
    </nav>

    {step < lastStep && <div className={`pahadi-journey__copy pahadi-journey__copy--${step}`} key={step} aria-live="polite">
      {step === 0 ? <>
        <p className="pahadi-journey__eyebrow">FROM OUR HILLS, WITH LOVE</p>
        <h1>Where the hills<br /><em>hold our story.</em></h1>
        <p className="pahadi-journey__body">{invitation.bride} &amp; {invitation.groom} invite you to share their wedding celebrations.</p>
        <span className="pahadi-journey__date">{invitation.dateLabel}</span>
      </> : event ? <>
        <p className="pahadi-journey__eyebrow">{step <= 2 ? "TUESDAY, 23 FEBRUARY" : "WEDNESDAY, 24 FEBRUARY"} <b>·</b> {String(step).padStart(2, "0")}</p>
        <h1>{event.title}</h1>
        <p className="pahadi-journey__body">{event.description}</p>
        <span className="pahadi-journey__date">{event.detail}</span>
      </> : null}
    </div>}

    {step === lastStep && <div className="pahadi-journey__final" aria-live="polite">
      <span className="pahadi-journey__final-mark">✦</span>
      <p>WITH THE BLESSINGS OF OUR FAMILIES</p>
      <h1>{invitation.bride}<em>&amp;</em>{invitation.groom}</h1>
      <span className="pahadi-journey__final-message">warmly invite you to celebrate their wedding</span>
      <span className="pahadi-journey__final-date">{invitation.dateLabel}</span>
      <span className="pahadi-journey__final-venue">{invitation.venueLabel}</span>
    </div>}

    <div className="pahadi-journey__controls" aria-label="Journey controls">
      <button type="button" onClick={() => navigate(-1)} disabled={step === 0} aria-label="Previous view">↑</button>
      <div className="pahadi-journey__progress" role="progressbar" aria-label="Temple approach" aria-valuemin={1} aria-valuemax={phases.length} aria-valuenow={step + 1}>
        <span style={{ width: `${((step + 1) / phases.length) * 100}%` }} />
      </div>
      <span>{String(step + 1).padStart(2, "0")} / {String(phases.length).padStart(2, "0")}</span>
      <button type="button" onClick={() => navigate(1)} disabled={step === lastStep} aria-label="Move closer to the temple">↓</button>
    </div>
    <p className="pahadi-journey__hint">{step === lastStep ? "WITH LOVE, FROM OUR HOME IN THE HILLS" : "SWIPE UP OR SCROLL TO WALK CLOSER"}</p>
  </main>;
}
