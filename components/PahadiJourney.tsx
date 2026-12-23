"use client";

import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import type { Invitation } from "@/lib/invitations";
import JourneyAtmosphere from "@/components/journey/JourneyAtmosphere";
import { useJourney, useLeavingStep } from "@/components/journey/useJourney";
import "@/app/sv-templates/pahadi.css";

const scenes = [
  { name: "hills", image: "/images/concepts/pahadi-wide.webp" },
  { name: "terrace", image: "/images/concepts/pahadi-terrace.webp" },
  { name: "porch", image: "/images/concepts/pahadi-porch.webp" },
  { name: "door", image: "/images/concepts/pahadi-door.webp" },
] as const;

// Each gesture walks one stage up the path: push in on a scene, then step into the next.
const steps = [
  { scene: 0, scale: 1.04, label: "The hills" },
  { scene: 0, scale: 1.42, label: "Haldi" },
  { scene: 1, scale: 1.05, label: "Mehendi" },
  { scene: 1, scale: 1.34, label: "Baraat" },
  { scene: 2, scale: 1.05, label: "Vivaah" },
  { scene: 2, scale: 1.3, label: "Doli" },
  { scene: 3, scale: 1.04, label: "The door" },
] as const;

function AipanMotif({ className }: { className?: string }) {
  return <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="50" cy="50" r="9" />
      <circle cx="50" cy="50" r="15" strokeDasharray="0.1 4.2" strokeWidth="2.6" />
      {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`rotate(${i * 45} 50 50)`}>
        <path d="M50 34 C43 26 44 15 50 8 C56 15 57 26 50 34Z" />
        <path d="M50 29 C47 24 47 18 50 14" />
        <circle cx="50" cy="4" r="1.5" fill="currentColor" stroke="none" />
      </g>)}
      {Array.from({ length: 8 }, (_, i) => <circle key={`d${i}`} cx="50" cy="27" r="1.3" fill="currentColor" stroke="none" transform={`rotate(${i * 45 + 22.5} 50 50)`} />)}
    </g>
  </svg>;
}

export default function PahadiJourney({ invitation }: { invitation: Invitation }) {
  const { stageRef, step, direction, lastStep, go } = useJourney(steps.length);
  const leaving = useLeavingStep(step);
  const current = steps[step];
  const events = invitation.events ?? [];

  const renderCopy = (index: number): ReactNode => {
    if (index === 0) return <>
      <p className="pj-eyebrow">From our hills, with love</p>
      <h1>Where the hills<br /><em>hold our story.</em></h1>
      <p className="pj-body">{invitation.bride} &amp; {invitation.groom} invite you to walk the path to their wedding.</p>
      <span className="pj-date">{invitation.dateLabel}</span>
    </>;
    const event = events[index - 1];
    if (!event || index === lastStep) return null;
    return <>
      <p className="pj-eyebrow">Along the path <b>·</b> {String(index).padStart(2, "0")} / {String(events.length).padStart(2, "0")}</p>
      <h1>{event.title}</h1>
      <p className="pj-body">{event.description}</p>
      <span className="pj-date">{event.detail}</span>
    </>;
  };

  return <main
    ref={stageRef}
    className={`pahadi-journey ${step === lastStep ? "is-final" : ""}`}
    data-step={step}
    aria-label="Pahadi wedding invitation"
  >
    <div className="pj-camera" aria-hidden="true">
      {scenes.map((scene, index) => {
        const active = index === current.scene;
        return <div
          key={scene.name}
          className={`pj-scene pj-scene--${scene.name} ${active ? "is-current" : index < current.scene ? "is-past" : "is-next"}`}
          style={{ "--s": active ? current.scale : 1 } as CSSProperties}
        >
          <div className="pj-scene__img" style={{ backgroundImage: `url('${scene.image}')` }} />
        </div>;
      })}
      <div className="pj-doorglow" />
    </div>
    <div className="pj-shade" aria-hidden="true" />
    <div className="pj-mist" aria-hidden="true" />
    <div key={`veil-${step}`} className={`pj-veil ${direction < 0 ? "is-back" : ""}`} aria-hidden="true" />
    <JourneyAtmosphere variant="pahadi" rushKey={step} direction={direction} />
    <div className="pj-frame" aria-hidden="true" />

    <nav className="pj-nav" aria-label="Sample navigation">
      <Link href="/sv-templates">← All styles</Link>
      <span>VEDIHO <i>✦</i> INVITATIONS</span>
      <span className="pj-nav__name">THE PAHADI WEDDING</span>
    </nav>

    <div className="pj-copy-layer">
      {leaving !== null && leaving !== lastStep && <div key={`leave-${leaving}`} className={`pj-copy pj-copy--${leaving} is-leaving`} aria-hidden="true">{renderCopy(leaving)}</div>}
      {step !== lastStep && <div key={`copy-${step}`} className={`pj-copy pj-copy--${step}`} aria-live="polite">{renderCopy(step)}</div>}
      {step === lastStep && <div className="pj-final" aria-live="polite">
        <AipanMotif className="pj-final__corner pj-final__corner--tl" />
        <AipanMotif className="pj-final__corner pj-final__corner--tr" />
        <AipanMotif className="pj-final__corner pj-final__corner--bl" />
        <AipanMotif className="pj-final__corner pj-final__corner--br" />
        <div className="pj-final__inner">
          <AipanMotif className="pj-final__mark" />
          <p className="pj-final__blessing">With the blessings of our families</p>
          <h1>{invitation.bride}<em>&amp;</em>{invitation.groom}</h1>
          <p className="pj-final__message">Our hills, our families and our hearts are ready. Come, walk these last steps with us and bless our new beginning.</p>
          <p className="pj-final__events">{events.map((event) => event.title.replace(" Welcome", "")).join(" · ")}</p>
          <span className="pj-final__date">{invitation.dateLabel}</span>
          <span className="pj-final__venue">{invitation.venueLabel}</span>
        </div>
      </div>}
    </div>

    <div className="pj-controls" aria-label="Journey controls">
      <button type="button" onClick={() => go(-1)} disabled={step === 0} aria-label="Step back down the path">↑</button>
      <ol className="pj-steps" aria-label={`Step ${step + 1} of ${steps.length}`}>
        {steps.map((item, index) => <li key={item.label} className={index === step ? "is-active" : index < step ? "is-done" : ""} title={item.label} />)}
      </ol>
      <span className="pj-controls__label" key={`label-${step}`}>{current.label}</span>
      <button type="button" onClick={() => go(1)} disabled={step === lastStep} aria-label="Walk closer to the temple">↓</button>
    </div>
    <p className="pj-hint" aria-hidden="true">{step === 0 ? "Swipe up or scroll to walk the path" : "Swipe up to walk closer"}</p>
  </main>;
}
