"use client";

import { useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import type { Invitation } from "@/lib/invitations";
import JourneyAtmosphere from "@/components/journey/JourneyAtmosphere";
import { ArchArt, Diya, Polaroid, couplePhotos, eventArt, scenes, useScrollScene } from "@/components/pahadi/shared";
import Countdown from "@/components/pahadi/Countdown";
import ScrollGuide from "@/components/pahadi/ScrollGuide";
import { useSidewaysTrack } from "@/components/pahadi/useSidewaysTrack";
import "@/app/sv-templates/pahadi-raat.css";

// Backdrops differ from what is shown inside each arch, so no view is shown twice at once.
const panelScene = [scenes.hills, scenes.terrace, scenes.terrace, scenes.porch, scenes.hills];

// Two strings of prints, mixing close-ups and full-length pictures on each.
const strings = [
  [couplePhotos.saree, couplePhotos.river, couplePhotos.cafe, couplePhotos.hills],
  [couplePhotos.temple, couplePhotos.sunlit, couplePhotos.rooftop, couplePhotos.mussoorie],
];

export default function PahadiRaat({ invitation }: { invitation: Invitation }) {
  const rootRef = useRef<HTMLElement>(null);
  const finalRef = useRef<HTMLElement>(null);
  const speedRef = useRef(0);
  const [lit, setLit] = useState(0);
  const events = invitation.events ?? [];
  const trackRef = useRef<HTMLElement>(null);
  const trackStickyRef = useRef<HTMLDivElement>(null);
  const track = useSidewaysTrack(trackRef, trackStickyRef, events.length);

  useScrollScene(rootRef, ({ velocity }) => {
    speedRef.current = Math.max(-2, Math.min(2, velocity * 1.4));
    const sp = parseFloat(finalRef.current?.style.getPropertyValue("--sp") || "0");
    const count = Math.max(0, Math.min(events.length, Math.floor((sp - 0.3) / 0.065)));
    setLit((previous) => (previous === count ? previous : count));
  });

  const letters = `${invitation.bride}·${invitation.groom}`.toUpperCase().split("");

  return <main ref={rootRef} className="pahadi-raat" aria-label="Pahadi Prabhat wedding invitation">
    <div className="pr-air" aria-hidden="true"><JourneyAtmosphere variant="pahadi" speedRef={speedRef} /></div>

    <ScrollGuide rootRef={rootRef} />

    <nav className="pr-nav" aria-label="Sample navigation">
      <Link href="/sv-templates">← All styles</Link>
      <span>PRABHAT <i>✦</i> {invitation.dateLabel?.toUpperCase()}</span>
    </nav>

    {/* 1 — Morning over the hills: giant letters, numbered chapters, the camera pushes in. */}
    <section className="pr-hero" data-scroll>
      <div className="pr-hero__sticky">
        <div className="pr-scene pr-hero__scene" style={{ backgroundImage: `url('${scenes.hills}')` }} aria-hidden="true">
          <span className="pr-glow pr-glow--door" />
          <span className="pr-glow pr-glow--shrines" />
        </div>
        <div className="pr-sun" aria-hidden="true"><span className="pr-sun__rays" /></div>
        <div className="pr-hero__head">
          <p className="pr-eyebrow">A morning in our village</p>
          <h1>Where the first light<br /><em>finds the way home.</em></h1>
          {invitation.countdownTo && <Countdown target={invitation.countdownTo} className="pr-hero__countdown" />}
        </div>
        <p className="pr-letters" aria-label={`${invitation.bride} and ${invitation.groom}`}>
          {letters.map((letter, i) => <span key={i} aria-hidden="true" style={{ "--i": i - (letters.length - 1) / 2 } as CSSProperties}>{letter === "·" ? "✦" : letter}</span>)}
        </p>
        <ol className="pr-index" aria-hidden="true">
          {events.map((event, i) => <li key={event.title}><b>{String(i + 1).padStart(2, "0")}</b>{event.title.replace(" Welcome", "")}</li>)}
        </ol>
      </div>
    </section>

    {/* 2 — The celebrations travel sideways past you, one sunlit panel at a time. Scrolling down moves
        them; guests can also swipe them left/right, or use the arrows and bars. */}
    <section ref={trackRef} className="pr-track" data-scroll style={{ "--panels": events.length } as CSSProperties}>
      <div ref={trackStickyRef} className="pr-track__sticky">
        <div className="pr-track__rail">
          {events.map((event, index) => {
            const art = eventArt[event.title];
            const [day, time] = (event.detail ?? "").split(" · ");
            return <article key={event.title} className="pr-panel" style={{ "--k": index } as CSSProperties}>
              <div className="pr-scene pr-panel__scene" style={{ backgroundImage: `url('${panelScene[index]}')` }} aria-hidden="true" />
              <span className="pr-panel__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div className="pr-panel__copy">
                <p className="pr-eyebrow">{day}</p>
                <h2>{event.title}</h2>
                <p className="pr-panel__body">{event.description}</p>
                <span className="pr-panel__time">{time}</span>
                {event.title === "Baraat Welcome" && <p className="pr-panel__venue">At {invitation.venueLabel}</p>}
              </div>
              <div className="pr-panel__art">
                <span className="pr-panel__halo" aria-hidden="true" />
                <ArchArt tone="warm" src={art?.warm ?? scenes.door} alt={art?.alt ?? `${event.title} at the village temple`} className={art ? "" : "is-scene"} position={art?.position} />
                <Diya className="pr-panel__diya pr-panel__diya--l" />
                <Diya className="pr-panel__diya pr-panel__diya--r" />
              </div>
            </article>;
          })}
        </div>
        <nav className="pr-track__controls" aria-label="Celebrations">
          <button type="button" className="pr-track__arrow" onClick={() => track.goTo(track.active - 1)} disabled={track.active === 0} aria-label="Previous celebration">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5" /></svg>
          </button>
          <div className="pr-track__progress">
            {events.map((event, i) => <button key={event.title} type="button" className="pr-track__dot" onClick={() => track.goTo(i)} aria-label={`Show ${event.title}`} aria-current={i === track.active ? "step" : undefined}><span style={{ "--k": i } as CSSProperties} /></button>)}
          </div>
          <button type="button" className="pr-track__arrow" onClick={() => track.goTo(track.active + 1)} disabled={track.active === events.length - 1} aria-label="Next celebration">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5" /></svg>
          </button>
        </nav>
      </div>
    </section>

    {/* 2b — Their photographs hang from a marigold string and swing into the light. */}
    <section className="pr-memories" data-scroll>
      <div className="pr-memories__head">
        <p className="pr-eyebrow">Before the morning bells</p>
        <h2>Little moments, <em>one long road home.</em></h2>
      </div>
      {strings.map((photos, row) => <div key={row} className="pr-memories__line" data-scroll>
        <svg className="pr-memories__string" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 20 Q500 130 1010 20" /></svg>
        {photos.map((photo, i) => <div key={photo.src} className="pr-memories__item" style={{ "--k": i } as CSSProperties}>
          <span className="pr-memories__pin" aria-hidden="true" />
          <Polaroid {...photo} />
        </div>)}
        {Array.from({ length: 18 }, (_, i) => <span key={`b${i}`} className="pr-memories__bulb" style={{ "--b": i } as CSSProperties} aria-hidden="true" />)}
      </div>)}
    </section>

    {/* 3 — Morning aarti: one diya for each celebration, then the doorway glows. */}
    <section ref={finalRef} className="pr-final" data-scroll>
      <div className="pr-final__sticky">
        <div className="pr-scene pr-final__door" style={{ backgroundImage: `url('${scenes.door}')` }} aria-hidden="true">
          <span className="pr-glow pr-glow--doorway" style={{ opacity: lit / Math.max(1, events.length) }} />
        </div>
        <ul className="pr-diyas" aria-label="The celebrations">
          {events.map((event, i) => <li key={event.title} className={i < lit ? "is-lit" : ""}>
            <Diya lit={i < lit} />
            <span>{event.title.replace(" Welcome", "")}</span>
          </li>)}
        </ul>
        <div className={`pr-final__card ${lit >= events.length ? "is-open" : ""}`}>
          <p className="pr-eyebrow">With the blessings of our families</p>
          <h2>{invitation.bride} <em>&amp;</em> {invitation.groom}</h2>
          <p className="pr-final__message">Our hills, our families and our hearts are ready. Come, walk these last steps with us and bless our new beginning.</p>
          <p className="pr-final__when">{invitation.dateLabel} · {invitation.venueLabel}</p>
        </div>
      </div>
    </section>
  </main>;
}
