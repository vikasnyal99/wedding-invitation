"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import "@/app/sv-templates/animated.css";
import InvitationSections from "@/components/InvitationSections";
import TempleJourney from "@/components/TempleJourney";
import { previewInvitation, type Invitation } from "@/lib/invitations";

export default function AnimatedSample({ concept, invitation }: { concept: "temple" | "garden"; invitation?: Invitation }) {
  const couple = invitation ?? previewInvitation;
  const journey = useRef<HTMLElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const heroText = useRef<HTMLDivElement>(null);
  const lowerText = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (concept !== "garden") return;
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
        timeline.to(backdrop.current, { scale: 1.28, yPercent: -5, duration: 1, ease: "none" }, 0);
        timeline.fromTo(lowerText.current, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.3 }, 0.65);
      });
      revert = () => mm.revert();
    });
    return () => { disposed = true; revert?.(); };
  }, [concept]);

  return <main className={`animated-sample animated-sample--${concept}`}>
    <nav className="animated-sample__nav" aria-label="Sample navigation">
      <Link href="/sv-templates">← All styles</Link>
      <span>VEDIHO <b>✦</b> INVITATIONS</span>
      <span className="animated-sample__nav-label">{concept === "temple" ? "The Temple Passage" : "The Royal Garden"}</span>
    </nav>

    {concept === "temple" ? <TempleJourney invitation={couple} /> : <>
      <section className="animated-sample__journey" ref={journey} aria-label="The Royal Garden animated preview">
        <div className="animated-sample__sticky">
          <div className="animated-sample__backdrop" ref={backdrop} />
          <div className="animated-sample__petals" aria-hidden="true">
            {Array.from({ length: 14 }, (_, i) => <i key={i} style={{ "--i": i } as React.CSSProperties} />)}
          </div>
          <div className="animated-sample__shade" />
          <div className="animated-sample__corner animated-sample__corner--tl">✧</div>
          <div className="animated-sample__corner animated-sample__corner--tr">✧</div>
          <div className="animated-sample__intro" ref={heroText}>
            <p className="animated-sample__eyebrow">A LOVE STORY IN FULL BLOOM</p>
            <h1>{couple.bride} <em>&amp;</em> {couple.groom}</h1>
            <p className="animated-sample__subhead">Where every moment becomes a memory</p>
            <span className="animated-sample__scroll">Scroll to experience <span>↓</span></span>
          </div>
          <div className="animated-sample__reveal" ref={lowerText}>
            <span>✦</span>
            <p>Our story blossoms here</p>
          </div>
        </div>
      </section>
      <section className="animated-sample__chapter">
        <div className="animated-sample__chapter-inner">
          <p>THE INVITATION</p>
          <h2>A celebration in bloom.</h2>
          <span>{couple.bride} &amp; {couple.groom}</span>
          <p className="animated-sample__chapter-note">Together with our families, we invite you to share in every beautiful moment.</p>
          <a href="#our-story">Continue the invitation ↓</a>
        </div>
      </section>
    </>}
    {concept === "garden" && <InvitationSections invitation={couple} template={concept} />}
  </main>;
}
