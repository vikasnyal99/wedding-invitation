"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "@/app/sv-templates/animated.css";
import InvitationSections from "@/components/InvitationSections";
import { previewInvitation, type Invitation } from "@/lib/invitations";

type Concept = "temple" | "garden" | "heirloom";

const names: Record<Concept, string> = {
  temple: "The Temple Passage",
  garden: "The Royal Garden",
  heirloom: "The Heirloom Invitation",
};

export default function AnimatedSample({ concept, invitation }: { concept: Concept; invitation?: Invitation }) {
  const couple = invitation ?? previewInvitation;
  const journey = useRef<HTMLElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const foregroundLeft = useRef<HTMLDivElement>(null);
  const foregroundRight = useRef<HTMLDivElement>(null);
  const heroText = useRef<HTMLDivElement>(null);
  const lowerText = useRef<HTMLDivElement>(null);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (concept === "heirloom") return;
    let disposed = false;
    let revert: (() => void) | undefined;
    import("gsap").then(async ({ gsap }) => {
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({ scrollTrigger: {
          trigger: journey.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.75,
        }});
        timeline.to(heroText.current, { autoAlpha: 0, y: -55, duration: 0.34 }, 0);
        if (concept === "temple") {
          timeline.to(backdrop.current, { scale: 1.62, yPercent: -5, duration: 1, ease: "none" }, 0);
          timeline.to(foregroundLeft.current, { xPercent: -55, scale: 1.18, duration: 1, ease: "none" }, 0);
          timeline.to(foregroundRight.current, { xPercent: 55, scale: 1.18, duration: 1, ease: "none" }, 0);
        } else {
          timeline.to(backdrop.current, { scale: 1.28, yPercent: -5, duration: 1, ease: "none" }, 0);
        }
        timeline.fromTo(lowerText.current, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 0.65);
      });
      revert = () => mm.revert();
    });
    return () => { disposed = true; revert?.(); };
  }, [concept]);

  return <main className={`animated-sample animated-sample--${concept} ${opened ? "animated-sample--opened" : ""}`}>
    <nav className="animated-sample__nav" aria-label="Sample navigation">
      <Link href="/sv-templates">← All styles</Link>
      <span>VEDIHO <b>✦</b> INVITATIONS</span>
      <span className="animated-sample__nav-label">{names[concept]}</span>
    </nav>

    {concept !== "heirloom" ? <>
      <section className="animated-sample__journey" ref={journey} aria-label={`${names[concept]} animated preview`}>
        <div className="animated-sample__sticky">
          <div className="animated-sample__backdrop" ref={backdrop} />
          {concept === "temple" && <>
            <div className="animated-sample__foreground animated-sample__foreground--left" ref={foregroundLeft} />
            <div className="animated-sample__foreground animated-sample__foreground--right" ref={foregroundRight} />
          </>}
          {concept === "garden" && <div className="animated-sample__petals" aria-hidden="true">
            {Array.from({ length: 14 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}
          </div>}
          <div className="animated-sample__shade" />
          <div className="animated-sample__corner animated-sample__corner--tl">✧</div>
          <div className="animated-sample__corner animated-sample__corner--tr">✧</div>
          <div className="animated-sample__intro" ref={heroText}>
            <p className="animated-sample__eyebrow">{concept === "temple" ? "WITH THE BLESSINGS OF OUR FAMILIES" : "A LOVE STORY IN FULL BLOOM"}</p>
            <h1>{couple.bride} <em>&amp;</em> {couple.groom}</h1>
            <p className="animated-sample__subhead">{concept === "temple" ? "The beginning of our forever" : "Where every moment becomes a memory"}</p>
            <span className="animated-sample__scroll">Scroll to experience <span>↓</span></span>
          </div>
          <div className="animated-sample__reveal" ref={lowerText}>
            <span>✦</span>
            <p>{concept === "temple" ? "A journey to our celebration" : "Our story blossoms here"}</p>
          </div>
        </div>
      </section>
      <section className="animated-sample__chapter">
        <div className="animated-sample__chapter-inner">
          <p>THE INVITATION</p>
          <h2>{concept === "temple" ? "Step into our forever." : "A celebration in bloom."}</h2>
          <span>{couple.bride} &amp; {couple.groom}</span>
          <p className="animated-sample__chapter-note">Together with our families, we invite you to share in every beautiful moment.</p>
          <a href="#our-story">Continue the invitation ↓</a>
        </div>
      </section>
    </> : <section className="animated-sample__heirloom" aria-label="Heirloom card opening preview">
      <div className="animated-sample__heirloom-art" />
      <div className="animated-sample__heirloom-shade" />
      <div className="animated-sample__heirloom-cover">
        <p>A PERSONAL INVITATION</p>
        <h1>{couple.bride} <em>&amp;</em> {couple.groom}</h1>
        <p>With love, we invite you to celebrate with us.</p>
      </div>
      <div className="animated-sample__ribbon animated-sample__ribbon--left" />
      <div className="animated-sample__ribbon animated-sample__ribbon--right" />
      <button className="animated-sample__seal" onClick={() => setOpened(true)} aria-label="Break the seal and open the invitation" disabled={opened}>✦</button>
      <div className="animated-sample__paper" aria-hidden={!opened}>
        <div className="animated-sample__paper-border">
          <p>WITH THE BLESSINGS OF OUR FAMILIES</p>
          <span>❀</span>
          <h2>{couple.bride} <em>&amp;</em> {couple.groom}</h2>
          <p>joyfully invite you to celebrate their wedding.</p>
          <Link href="/sv-templates">Compare all five styles</Link>
        </div>
      </div>
      {!opened && <p className="animated-sample__tap-hint">TAP THE SEAL TO OPEN</p>}
    </section>}
    <InvitationSections invitation={couple} template={concept} />
  </main>;
}
