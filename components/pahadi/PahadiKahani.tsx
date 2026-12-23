"use client";

import { useRef, type CSSProperties } from "react";
import Link from "next/link";
import type { Invitation } from "@/lib/invitations";
import JourneyAtmosphere from "@/components/journey/JourneyAtmosphere";
import { AipanMotif, ArchArt, BuranshBranch, MarigoldToran, eventArt, scenes, useScrollScene } from "@/components/pahadi/shared";
import "@/app/sv-templates/pahadi-kahani.css";

/** The main temple of the terrace view, traced so it can stand in front of the names. */
const TEMPLE_SILHOUETTE = "polygon(43.3% 2.4%, 44.3% 8.5%, 46.5% 11.5%, 49.8% 13.6%, 50.2% 15.8%, 48.8% 16.6%, 49.2% 19.8%, 50.6% 22.5%, 52.2% 30%, 53.2% 36.5%, 55.8% 38.5%, 58.6% 42.8%, 57.6% 44.6%, 57.2% 46%, 57.2% 60.5%, 60% 62.5%, 60% 66.5%, 26.6% 66.5%, 26.6% 62.5%, 30.4% 60%, 30.4% 47.5%, 27.6% 46.8%, 29.6% 43.2%, 33.6% 41.6%, 34.4% 36%, 35.6% 29.5%, 36.8% 22.5%, 37.8% 19.8%, 37.6% 16.6%, 36.4% 15.8%, 36.8% 13.6%, 40.2% 11.5%, 42.3% 8.5%)";

/** Events without an illustration are told through the temple itself. */
const sceneForEvent: Record<string, { src: string; alt: string }> = {
  "Baraat Welcome": { src: scenes.porch, alt: "The village temple porch where the baraat is welcomed" },
  Doli: { src: scenes.door, alt: "The painted temple doorway" },
};

const collage = [
  { src: scenes.hills, x: 4, y: 8, w: 25, speed: 0.55, r: -3 },
  { src: "/images/concepts/pahadi-haldi-warm.webp", x: 70, y: 4, w: 19, speed: 1.1, r: 4, arch: true },
  { src: scenes.door, x: 76, y: 56, w: 20, speed: 0.8, r: 2 },
  { src: "/images/concepts/pahadi-mehendi-warm.webp", x: 9, y: 58, w: 18, speed: 1.25, r: -4, arch: true },
  { src: scenes.porch, x: 38, y: 74, w: 22, speed: 0.4, r: 1 },
  { src: scenes.terrace, x: 40, y: -4, w: 20, speed: 0.9, r: -1 },
];

export default function PahadiKahani({ invitation }: { invitation: Invitation }) {
  const rootRef = useRef<HTMLElement>(null);
  const speedRef = useRef(0);
  useScrollScene(rootRef, ({ velocity }) => { speedRef.current = Math.max(-2, Math.min(2, velocity * 1.4)); });
  const events = invitation.events ?? [];
  const intro = `Together with our families, we invite you home to the hills — to laugh through the haldi, sing through the mehendi, welcome the baraat, and stand beside us as we take our pheras.`.split(" ");

  return <main ref={rootRef} className="pahadi-kahani" aria-label="Pahadi Kahani wedding invitation">
    <div className="pk-air" aria-hidden="true"><JourneyAtmosphere variant="pahadi" speedRef={speedRef} /></div>

    <nav className="pk-nav" aria-label="Sample navigation">
      <Link href="/sv-templates">← All styles</Link>
      <span>SHIKHA <i>✦</i> VEDANT</span>
      <span className="pk-nav__date">{invitation.dateLabel}</span>
    </nav>
    <div className="pk-progress" aria-hidden="true"><span /></div>

    {/* 1 — Layered hero: the names stand behind the temple; the hills rise past. */}
    <section className="pk-hero" data-scroll>
      <div className="pk-hero__sticky">
        <div className="pk-plate pk-plate--base" style={{ backgroundImage: `url('${scenes.terrace}')` }} aria-hidden="true" />
        <div className="pk-hero__title" aria-hidden="true">
          <span className="pk-hero__line pk-hero__line--1">Shikha</span>
          <span className="pk-hero__amp">&amp;</span>
          <span className="pk-hero__line pk-hero__line--2">Vedant</span>
        </div>
        <div className="pk-plate pk-plate--temple" style={{ backgroundImage: `url('${scenes.terrace}')`, clipPath: TEMPLE_SILHOUETTE }} aria-hidden="true" />
        <BuranshBranch className="pk-hero__branch pk-hero__branch--left" />
        <BuranshBranch className="pk-hero__branch pk-hero__branch--right" flip />
        <div className="pk-hero__copy">
          <h1 className="pk-sr">Shikha &amp; Vedant</h1>
          <p className="pk-hero__eyebrow">From our village temple · Uttarakhand</p>
          <p className="pk-hero__date">{invitation.dateLabel} · {invitation.venueLabel}</p>
        </div>
        <p className="pk-hero__cue" aria-hidden="true"><span />Scroll to begin our story</p>
        <div className="pk-hero__fade" aria-hidden="true" />
      </div>
    </section>

    {/* 2 — The invitation, written in ink as you read. */}
    <section className="pk-intro" data-scroll>
      <AipanMotif className="pk-intro__mark" />
      <p className="pk-intro__text" style={{ "--n": intro.length } as CSSProperties}>
        {intro.map((word, i) => <span key={i} style={{ "--i": i } as CSSProperties}>{word} </span>)}
      </p>
    </section>

    {/* 3 — Five chapters, each opening through the temple doorway. */}
    {events.map((event, index) => {
      const art = eventArt[event.title];
      const scene = sceneForEvent[event.title];
      const [day, time] = (event.detail ?? "").split(" · ");
      return <section key={event.title} className={`pk-chapter pk-chapter--${index % 2 ? "right" : "left"} pk-chapter--${index}`} data-scroll>
        <div className="pk-chapter__sticky">
          <span className="pk-chapter__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <div className="pk-chapter__art">
            {art ? <ArchArt src={art.warm} alt={art.alt} /> : scene ? <ArchArt src={scene.src} alt={scene.alt} /> : null}
          </div>
          <div className="pk-chapter__copy">
            <p className="pk-chapter__eyebrow">Chapter {String(index + 1).padStart(2, "0")} <b>·</b> {day}</p>
            <h2>{event.title}</h2>
            <p className="pk-chapter__body">{event.description}</p>
            <span className="pk-chapter__time">{time}</span>
          </div>
        </div>
      </section>;
    })}

    {/* 4 — The celebrations at a glance: tall doorways rising at different speeds. */}
    <section className="pk-glance" data-scroll>
      <h2>Two days, <em>five celebrations</em></h2>
      <div className="pk-glance__row">
        {events.map((event, index) => {
          const art = eventArt[event.title];
          const src = art?.warm ?? sceneForEvent[event.title]?.src ?? scenes.door;
          return <div key={event.title} className="pk-glance__card" style={{ "--speed": [0.6, 1.25, 0.85, 1.4, 0.7][index] } as CSSProperties}>
            <div className="pk-glance__door" style={{ backgroundImage: `url('${src}')` }} />
            <strong>{event.title.replace(" Welcome", "")}</strong>
            <span>{event.detail?.replace("Tuesday, ", "Tue ").replace("Wednesday, ", "Wed ")}</span>
          </div>;
        })}
      </div>
    </section>

    {/* 5 — Our village: memories floating at different depths. */}
    <section className="pk-collage" data-scroll>
      {collage.map((item, index) => <div
        key={index}
        className={`pk-collage__item ${item.arch ? "is-arch" : ""}`}
        style={{ "--x": `${item.x}%`, "--y": `${item.y}%`, "--w": `${item.w}vw`, "--speed": item.speed, "--r": `${item.r}deg`, backgroundImage: `url('${item.src}')` } as CSSProperties}
        aria-hidden="true"
      />)}
      <div className="pk-collage__copy">
        <p>Our village · our temple · our people</p>
        <h2>Rooted in <em>these hills.</em></h2>
        <span>{invitation.venueLabel}</span>
      </div>
    </section>

    {/* 6 — The final invitation, signed with a giant wordmark. */}
    <section className="pk-final" data-scroll>
      <MarigoldToran className="pk-final__toran" swags={6} />
      <div className="pk-final__card">
        <AipanMotif className="pk-final__mark" />
        <p className="pk-final__blessing">With the blessings of our families</p>
        <p className="pk-final__message">Our hills, our families and our hearts are ready. Come, walk these last steps with us and bless our new beginning.</p>
        <p className="pk-final__when">{invitation.dateLabel}</p>
        <p className="pk-final__where">{invitation.venueLabel}</p>
      </div>
      <div className="pk-final__door" style={{ backgroundImage: `url('${scenes.door}')` }} aria-hidden="true" />
      <p className="pk-final__wordmark" aria-label={`${invitation.bride} and ${invitation.groom}`}><span>{invitation.bride}</span><em>&amp;</em><span>{invitation.groom}</span></p>
      <p className="pk-final__note">With love, from our village temple</p>
    </section>
  </main>;
}
