"use client";

import type { CSSProperties, ReactNode } from "react";
import type { Invitation } from "@/lib/invitations";
import JourneyAtmosphere from "@/components/journey/JourneyAtmosphere";
import { useJourney, useLeavingStep } from "@/components/journey/useJourney";
import "@/app/sv-templates/temple-journey.css";

// Each scene is a closer camera position on the approach to Shri Ram.
const scenes = [
  { name: "approach", image: "/images/concepts/temple-passage.webp" },
  { name: "gate", image: "/images/concepts/temple-gate-v2.webp" },
  { name: "portal", image: "/images/concepts/temple-entrance-close.webp" },
  { name: "hall", image: "/images/concepts/temple-inner-hall.webp" },
  { name: "shrine", image: "/images/concepts/temple-shrine.webp" },
  { name: "feet", image: "/images/concepts/temple-feet-card-v2.webp" },
] as const;

// One entry per gesture: which scene is in view and how far the camera has pushed in.
const steps = [
  { scene: 0, scale: 1.04, label: "Welcome" },
  { scene: 0, scale: 1.42, label: "Haldi" },
  { scene: 1, scale: 1.06, label: "Mehendi" },
  { scene: 2, scale: 1.07, label: "Baraat" },
  { scene: 3, scale: 1.08, label: "Vivaah" },
  { scene: 4, scale: 1.02, label: "Doli" },
  { scene: 5, scale: 1.04, label: "Invitation" },
] as const;

export default function TempleJourney({ invitation }: { invitation: Invitation }) {
  const { stageRef, step, direction, lastStep, go } = useJourney(steps.length);
  const leaving = useLeavingStep(step);
  const current = steps[step];
  const events = invitation.events ?? [];

  const renderCopy = (index: number): ReactNode => {
    if (index === 0) return <>
      <p className="tj-eyebrow">With the blessings of Shri Ram</p>
      <h1>A journey to<br /><em>our wedding</em></h1>
      <p className="tj-body">{invitation.bride} &amp; {invitation.groom} · {invitation.dateLabel}</p>
      <span className="tj-detail">{invitation.venueLabel}</span>
    </>;
    const event = events[index - 1];
    if (!event || index === lastStep) return null;
    return <>
      <p className="tj-eyebrow">The celebrations <b>·</b> {String(index).padStart(2, "0")} of {String(events.length).padStart(2, "0")}</p>
      <h1>{event.title}</h1>
      <p className="tj-body">{event.description}</p>
      <span className="tj-detail">{event.detail ?? "Details to follow"}</span>
    </>;
  };

  return <section
    ref={stageRef}
    className={`temple-journey ${step === lastStep ? "is-final" : ""}`}
    data-step={step}
    aria-label="Temple wedding invitation"
  >
    <div className="tj-camera" aria-hidden="true">
      {scenes.map((scene, index) => <div
        key={scene.name}
        className={`tj-scene tj-scene--${scene.name} ${index === current.scene ? "is-current" : index < current.scene ? "is-past" : "is-next"}`}
        style={{ "--s": index === current.scene ? current.scale : 1 } as CSSProperties}
      >
        <div className="tj-scene__img" style={{ backgroundImage: `url('${scene.image}')` }} />
      </div>)}
    </div>
    <div className="tj-rays" aria-hidden="true" />
    <div className="tj-shade" aria-hidden="true" />
    <div key={`bloom-${step}`} className="tj-bloom" aria-hidden="true" />
    <JourneyAtmosphere variant="temple" rushKey={step} direction={direction} />

    <div className="tj-copy-layer">
      {leaving !== null && leaving !== lastStep && <div key={`leave-${leaving}`} className={`tj-copy tj-copy--${leaving} is-leaving`} aria-hidden="true">{renderCopy(leaving)}</div>}
      {step !== lastStep && <div key={`copy-${step}`} className={`tj-copy tj-copy--${step}`} aria-live="polite">{renderCopy(step)}</div>}
      {step === lastStep && <div className="tj-final" aria-live="polite">
        <p className="tj-final__blessing">With the blessings of our families</p>
        <span className="tj-final__mark" aria-hidden="true">✦</span>
        <h1>{invitation.bride} <em>&amp;</em> {invitation.groom}</h1>
        <p className="tj-final__message">warmly welcome you to their wedding celebration</p>
        <p className="tj-final__events">{events.map((event) => event.title.replace(" Welcome", "")).join(" · ")}</p>
        <small>{invitation.dateLabel}<br />{invitation.venueLabel}</small>
      </div>}
    </div>

    <nav className="tj-rail" aria-label="Journey steps">
      <button type="button" className="tj-arrow" onClick={() => go(-1)} disabled={step === 0} aria-label="Step back from the temple">↑</button>
      <ol>
        {steps.map((item, index) => <li key={item.label} className={index === step ? "is-active" : index < step ? "is-done" : ""}>
          <span className="tj-rail__dot" />
          <span className="tj-rail__label">{item.label}</span>
        </li>)}
      </ol>
      <button type="button" className="tj-arrow" onClick={() => go(1)} disabled={step === lastStep} aria-label="Move closer to the temple">↓</button>
    </nav>
    <p className="tj-hint" aria-hidden="true">{step === 0 ? "Swipe up or scroll to enter" : "Swipe up to move closer"}</p>
  </section>;
}
