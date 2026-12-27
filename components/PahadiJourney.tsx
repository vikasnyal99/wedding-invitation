"use client";

import { useEffect, useRef, useState } from "react";
import Countdown from "@/components/pahadi/Countdown";
import ScrollGuide from "@/components/pahadi/ScrollGuide";
import Link from "next/link";
import type { Invitation } from "@/lib/invitations";
import JourneyAtmosphere from "@/components/journey/JourneyAtmosphere";
import { AipanMotif, ArchArt, BuranshBranch, MarigoldToran, Polaroid, couplePhotos, eventArt } from "@/components/pahadi/shared";
import "@/app/sv-templates/pahadi.css";

/** How many screen-heights of scrolling the walk from the hills to the temple door takes. */
const SCROLL_SCREENS = 9;

const storyPhotos = [couplePhotos.river, couplePhotos.saree, couplePhotos.cafe, couplePhotos.canal, couplePhotos.mussoorie, couplePhotos.temple];
/** Progress spent cross-fading (and zooming through) from one scene into the next. */
const OVERLAP = 0.05;
/** Progress spent fading a chapter in or out. */
const FADE = 0.035;

// The camera walks continuously: each scene owns a slice of the scroll, and keeps pushing
// towards its focal point (the temple, then the doorway) for the whole slice.
const scenes = [
  { name: "hills", image: "/images/concepts/pahadi-wide.webp", start: 0, end: 0.3, from: 1.02, to: 1.58 },
  { name: "terrace", image: "/images/concepts/pahadi-terrace.webp", start: 0.3, end: 0.57, from: 1.02, to: 1.46 },
  { name: "porch", image: "/images/concepts/pahadi-porch.webp", start: 0.57, end: 0.82, from: 1.02, to: 1.4 },
  { name: "door", image: "/images/concepts/pahadi-door.webp", start: 0.82, end: 1, from: 1.02, to: 1.12 },
] as const;

type Chapter = {
  id: string;
  label: string;
  from: number;
  to: number;
  event?: number;
};

const chapters: Chapter[] = [
  { id: "welcome", label: "The hills", from: 0, to: 0.055 },
  { id: "story", label: "Us", from: 0.09, to: 0.14 },
  { id: "haldi", label: "Haldi", from: 0.18, to: 0.26, event: 0 },
  { id: "mehendi", label: "Mehendi", from: 0.33, to: 0.43, event: 1 },
  { id: "baraat", label: "Baraat", from: 0.47, to: 0.54, event: 2 },
  { id: "vivaah", label: "Vivaah", from: 0.61, to: 0.7, event: 3 },
  { id: "doli", label: "Doli", from: 0.73, to: 0.79, event: 4 },
  { id: "final", label: "The door", from: 0.87, to: 1.01 },
];

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smooth = (value: number) => value * value * (3 - 2 * value);

// A winding hill path for the desktop progress line (x wanders, y follows the scroll).
const PATH_POINTS = Array.from({ length: 61 }, (_, i) => {
  const y = i / 60;
  return { x: 50 + Math.sin(y * Math.PI * 3.2) * 32 + Math.sin(y * Math.PI * 7) * 6, y };
});
const pathX = (y: number) => 50 + Math.sin(y * Math.PI * 3.2) * 32 + Math.sin(y * Math.PI * 7) * 6;
const PATH_D = PATH_POINTS.map((point, i) => `${i ? "L" : "M"}${point.x.toFixed(2)} ${(point.y * 1000).toFixed(1)}`).join(" ");

export default function PahadiJourney({ invitation }: { invitation: Invitation }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRefs = useRef<(HTMLDivElement | null)[]>([]);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const veilRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const speedRef = useRef(0);
  const [active, setActive] = useState(0);
  const events = invitation.events ?? [];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    const target = () => {
      const max = root.scrollHeight - window.innerHeight;
      return max > 0 ? clamp(window.scrollY / max) : 0;
    };
    let current = target();
    let previous = current;
    let last = performance.now();
    let activeIndex = -1;
    let frame = 0;

    const render = (p: number) => {
      scenes.forEach((scene, index) => {
        const element = sceneRefs.current[index];
        if (!element) return;
        const span = scene.end - scene.start;
        const walked = clamp((p - scene.start) / span);
        let scale = scene.from + (scene.to - scene.from) * (walked * 0.55 + smooth(walked) * 0.45);
        let opacity = index === 0 ? 1 : clamp((p - scene.start) / OVERLAP);
        const isLast = index === scenes.length - 1;
        if (!isLast && p > scene.end) {
          // Walking through this view into the next one: keep pushing in while the next fades up.
          const through = clamp((p - scene.end) / OVERLAP);
          scale = scene.to * (1 + 0.42 * smooth(through));
          opacity = through >= 1 ? 0 : 1;
        }
        element.style.opacity = opacity.toFixed(3);
        element.style.visibility = opacity > 0 ? "visible" : "hidden";
        element.style.transform = `scale(${scale.toFixed(4)})`;
      });

      let best = 0;
      let bestVisibility = -1;
      chapters.forEach((chapter, index) => {
        const element = chapterRefs.current[index];
        const visibility = clamp((p - (chapter.from - FADE)) / FADE) * clamp((chapter.to + FADE - p) / FADE);
        const mid = (chapter.from + chapter.to) / 2;
        const travel = clamp((p - mid) / ((chapter.to - chapter.from) / 2 + FADE), -1, 1);
        if (visibility > bestVisibility || (visibility === bestVisibility && p >= chapter.from)) { best = index; bestVisibility = visibility; }
        if (!element) return;
        element.style.setProperty("--v", smooth(visibility).toFixed(3));
        element.style.setProperty("--t", travel.toFixed(3));
        element.style.visibility = visibility > 0.002 ? "visible" : "hidden";
      });
      if (best !== activeIndex) { activeIndex = best; setActive(best); }

      // A bank of cloud drifts across the lens at each change of scene.
      let veil = 0;
      let drift = 0;
      for (const boundary of [scenes[1].start, scenes[2].start, scenes[3].start]) {
        const x = (p - boundary) / OVERLAP;
        const bell = Math.exp(-((x - 0.45) ** 2) / 0.22);
        if (bell > veil) { veil = bell; drift = clamp((x + 0.6) / 2.1); }
      }
      if (veilRef.current) {
        veilRef.current.style.opacity = (veil * 0.8).toFixed(3);
        veilRef.current.style.transform = `translate3d(${(30 - drift * 60).toFixed(2)}%,0,0) scale(${(0.95 + drift * 0.3).toFixed(3)})`;
      }
      if (glowRef.current) glowRef.current.style.opacity = (clamp((p - 0.84) / 0.08) * 0.9).toFixed(3);
      stageRef.current?.style.setProperty("--p", p.toFixed(4));
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const goal = target();
      current = reduced.matches ? goal : current + (goal - current) * (1 - Math.exp(-dt * 6.5));
      if (Math.abs(goal - current) < 0.00005) current = goal;
      const velocity = (current - previous) / dt;
      previous = current;
      speedRef.current = clamp(velocity * 6, -2.2, 2.2);
      render(current);
    };

    render(current);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  const goToChapter = (index: number) => {
    const chapter = chapters[index];
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const point = index === chapters.length - 1 ? 1 : index === 0 ? 0 : (chapter.from + chapter.to) / 2;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: point * max, behavior: reduced ? "auto" : "smooth" });
  };

  // A tap glides to the middle of the next chapter, where its words are fully shown.
  const chapterStops = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    return chapters.map((chapter, index) => (index === chapters.length - 1 ? 1 : index === 0 ? 0 : (chapter.from + chapter.to) / 2) * max);
  };

  const chapterRef = (index: number) => (element: HTMLElement | null) => { chapterRefs.current[index] = element; };

  return <main className="pahadi-scroll" style={{ height: `${SCROLL_SCREENS * 100}svh` }} aria-label="Pahadi wedding invitation">
    <div ref={stageRef} className="pahadi-journey">
      <div className="pj-camera" aria-hidden="true">
        {scenes.map((scene, index) => <div
          key={scene.name}
          ref={(element) => { sceneRefs.current[index] = element; }}
          className={`pj-scene pj-scene--${scene.name}`}
        >
          <div className="pj-scene__img" style={{ backgroundImage: `url('${scene.image}')` }} />
        </div>)}
        <div ref={glowRef} className="pj-doorglow" />
      </div>
      <div className="pj-shade" aria-hidden="true" />
      <div className="pj-mist" aria-hidden="true" />
      <div ref={veilRef} className="pj-veil" aria-hidden="true" />
      <JourneyAtmosphere variant="pahadi" speedRef={speedRef} />
      <div className="pj-fg" aria-hidden="true">
        <BuranshBranch className="pj-fg__branch pj-fg__branch--left" />
        <BuranshBranch className="pj-fg__branch pj-fg__branch--right" flip />
      </div>
      <div className="pj-frame" aria-hidden="true" />

      <nav className="pj-nav" aria-label="Sample navigation">
        <Link href="/sv-templates">← All styles</Link>
        <span>VEDIHO <i>✦</i> INVITATIONS</span>
        <span className="pj-nav__name">THE PAHADI WEDDING</span>
      </nav>

      {chapters.map((chapter, index) => {
        const event = chapter.event === undefined ? undefined : events[chapter.event];
        if (chapter.id === "welcome") return <section key={chapter.id} ref={chapterRef(index)} className="pj-chapter pj-chapter--welcome">
          <div className="pj-copy">
            <p className="pj-eyebrow">From our hills, with love</p>
            <h1>Where the hills<br /><em>hold our story.</em></h1>
            <p className="pj-body">{invitation.bride} &amp; {invitation.groom} invite you to walk the path to their wedding.</p>
            <span className="pj-date">{invitation.dateLabel}</span>
          </div>
          {invitation.countdownTo && <Countdown target={invitation.countdownTo} className="pj-countdown" />}
        </section>;
        if (chapter.id === "story") return <section key={chapter.id} ref={chapterRef(index)} className="pj-chapter pj-chapter--story">
          {storyPhotos.map((photo, i) => <Polaroid key={photo.src} {...photo} className={`pj-photo pj-photo--${i}`} />)}
          <div className="pj-copy pj-copy--story">
            <p className="pj-eyebrow">Before the path <b>·</b> us</p>
            <h2>Two hearts,<br /><em>one path home.</em></h2>
          </div>
        </section>;
        if (chapter.id === "final") return <section key={chapter.id} ref={chapterRef(index)} className="pj-chapter pj-chapter--final">
          <MarigoldToran className="pj-toran" />
          <div className="pj-final">
            <AipanMotif className="pj-final__corner pj-final__corner--tl" />
            <AipanMotif className="pj-final__corner pj-final__corner--tr" />
            <AipanMotif className="pj-final__corner pj-final__corner--bl" />
            <AipanMotif className="pj-final__corner pj-final__corner--br" />
            <div className="pj-final__inner">
              <AipanMotif className="pj-final__mark" />
              <p className="pj-final__blessing">With the blessings of our families</p>
              <h2>{invitation.bride}<em>&amp;</em>{invitation.groom}</h2>
              <p className="pj-final__message">Our hills, our families and our hearts are ready. Come, walk these last steps with us and bless our new beginning.</p>
              <p className="pj-final__events">{events.map((item) => item.title.replace(" Welcome", "")).join(" · ")}</p>
              <span className="pj-final__date">{invitation.dateLabel}</span>
              <span className="pj-final__venue">{invitation.venueLabel}</span>
            </div>
          </div>
        </section>;
        if (!event) return null;
        const art = eventArt[event.title];
        return <section key={chapter.id} ref={chapterRef(index)} className={`pj-chapter pj-chapter--${chapter.id} ${art ? "has-art" : ""}`}>
          {art && <ArchArt className="pj-art" src={art.warm} alt={art.alt} position={art.position} />}
          <div className="pj-copy">
            <p className="pj-eyebrow">Along the path <b>·</b> {String((chapter.event ?? 0) + 1).padStart(2, "0")} / {String(events.length).padStart(2, "0")}</p>
            <h2>{event.title}</h2>
            <p className="pj-body">{event.description}</p>
            <span className="pj-date">{event.detail}</span>
            {event.title === "Baraat Welcome" && <p className="pj-venue">At {invitation.venueLabel}</p>}
          </div>
        </section>;
      })}

      <nav className="pj-path" aria-label="Journey chapters along the path">
        <svg viewBox="0 0 100 1000" preserveAspectRatio="none" aria-hidden="true">
          <path className="pj-path__trail" d={PATH_D} />
          <path className="pj-path__walked" d={PATH_D} pathLength={1} />
        </svg>
        {chapters.map((chapter, index) => {
          const at = index === chapters.length - 1 ? 0.97 : index === 0 ? 0.03 : (chapter.from + chapter.to) / 2;
          return <button key={chapter.id} type="button" className={`pj-path__stop ${index === active ? "is-active" : index < active ? "is-done" : ""}`} style={{ top: `${at * 100}%`, left: `${pathX(at)}%` }} onClick={() => goToChapter(index)} aria-current={index === active ? "step" : undefined}>
            <span className="pj-path__dot" />
            <span className="pj-path__label">{chapter.label}</span>
          </button>;
        })}
      </nav>
      <nav className="pj-rail" aria-label="Journey chapters">
        <ol>
          {chapters.map((chapter, index) => <li key={chapter.id} className={index === active ? "is-active" : index < active ? "is-done" : ""}>
            <button type="button" onClick={() => goToChapter(index)} aria-current={index === active ? "step" : undefined}>
              <span className="pj-rail__dot" />
              <span className="pj-rail__label">{chapter.label}</span>
            </button>
          </li>)}
        </ol>
        <span className="pj-rail__track" aria-hidden="true"><span /></span>
      </nav>
      <ScrollGuide className="pj-guide" stops={chapterStops} />
    </div>
  </main>;
}
