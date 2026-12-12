"use client";

import { useEffect, useRef, useState } from "react";
import type { Invitation } from "@/lib/invitations";

export default function InvitationExperience({ invitation }: { invitation: Invitation }) {
  const [opened, setOpened] = useState(false);
  const journeyRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const instructionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!opened || !journeyRef.current || !sceneRef.current || !imageRef.current) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    import("gsap").then(async ({ gsap }) => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: journeyRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
          },
        });
        timeline
          .to(titleRef.current, { opacity: 0, y: -32, duration: 0.25 }, 0)
          .to(instructionRef.current, { opacity: 0, duration: 0.18 }, 0)
          .to(imageRef.current, { scale: 1.85, yPercent: -13, duration: 1, ease: "none" }, 0)
          .to(sceneRef.current, { filter: "saturate(1.08)", duration: 1 }, 0);
      });
      cleanup = () => mm.revert();
    });
    return () => { disposed = true; cleanup?.(); };
  }, [opened]);

  function enter() {
    setOpened(true);
    window.setTimeout(() => journeyRef.current?.scrollIntoView({ behavior: "smooth" }), 250);
  }

  return (
    <main>
      <section className={`opening ${opened ? "opening--open" : ""}`} aria-label="Open the invitation">
        <div className="opening__paper-grain" />
        <div className="opening__ornament opening__ornament--top" aria-hidden="true">❋</div>
        <div className="opening__content">
          <p className="eyebrow">A VEDIHO INVITATION</p>
          <p className="opening__lead">With love and blessings</p>
          <h1>{invitation.bride} <span>&</span> {invitation.groom}</h1>
          <div className="opening__divider" aria-hidden="true"><span />✦<span /></div>
          <p className="opening__message">A celebration begins with an invitation.</p>
          <button className="open-button" onClick={enter} disabled={opened}>
            <span className="open-button__seal" aria-hidden="true">V</span>
            <span>{opened ? "Opening…" : "Open invitation"}</span>
          </button>
        </div>
        <div className="opening__flap opening__flap--left" aria-hidden="true" />
        <div className="opening__flap opening__flap--right" aria-hidden="true" />
        <div className="opening__ornament opening__ornament--bottom" aria-hidden="true">❋</div>
      </section>

      {opened && <>
        <section className="journey" ref={journeyRef} aria-label="Temple approach">
          <div className="journey__sticky" ref={sceneRef}>
            <div className="journey__image" ref={imageRef} role="img" aria-label="A golden temple at sunrise, approached through a flower-lined garden" />
            <div className="journey__veil" />
            <div className="journey__frame" aria-hidden="true"><span>✦</span><span>✦</span></div>
            <div className="journey__title" ref={titleRef}>
              <p className="eyebrow">WITH THE BLESSINGS OF OUR FAMILIES</p>
              <h2>{invitation.bride}<em>&</em>{invitation.groom}</h2>
              <p>request the pleasure of your company</p>
            </div>
            <div className="journey__instruction" ref={instructionRef}>
              <span>Scroll to enter</span><span className="journey__line" />
            </div>
          </div>
        </section>
        <section className="reveal" aria-label="Invitation message">
          <div className="reveal__arch">
            <p className="reveal__symbol">✦</p>
            <p className="eyebrow">OUR WEDDING CELEBRATION</p>
            <h2>Two hearts.<br /><em>One beautiful beginning.</em></h2>
            <p>{invitation.subtitle}</p>
            <div className="reveal__rule" />
            <p className="reveal__placeholder">The full invitation will continue here with the couple’s story, celebrations, venue and RSVP.</p>
          </div>
          <p className="prototype-note">VISUAL PROTOTYPE · SAMPLE CONTENT</p>
        </section>
      </>}
    </main>
  );
}
