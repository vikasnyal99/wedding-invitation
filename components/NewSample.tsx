"use client";

import { useState } from "react";
import Link from "next/link";
import "@/app/sv-templates/new-samples.css";
import "@/app/sv-templates/heirloom.css";
import InvitationSections from "@/components/InvitationSections";
import { previewInvitation, type Invitation } from "@/lib/invitations";

type Concept = "heirloom" | "storybook" | "lavender";

const titles: Record<Concept, string> = {
  heirloom: "The Heirloom Invitation",
  storybook: "The Storybook",
  lavender: "The Lavender Reveal",
};

export default function NewSample({ concept, invitation }: { concept: Concept; invitation?: Invitation }) {
  const couple = invitation ?? previewInvitation;
  const [opened, setOpened] = useState(false);
  return <main className={`experience experience--${concept} ${opened ? "experience--opened" : ""}`}>
    <nav className="experience__nav" aria-label="Sample navigation">
      <Link href="/sv-templates">← All styles</Link>
      <span>VEDIHO ✦ INVITATIONS</span>
      <span>{titles[concept]}</span>
    </nav>
    <section className="experience__stage" aria-label={`${titles[concept]} animated invitation`}>
      <div className="experience__art" />
      <div className="experience__shade" />
      {concept === "heirloom" && <>
        <div className="heirloom-photo-ribbon">
          <div className="heirloom-photo-ribbon__half heirloom-photo-ribbon__half--left" aria-hidden="true" />
          <div className="heirloom-photo-ribbon__half heirloom-photo-ribbon__half--right" aria-hidden="true" />
          <svg className="heirloom-photo-ribbon__crack" viewBox="0 0 100 100" aria-hidden="true">
            <path d="M51 2 43 24 55 42 44 57 56 76 48 98" />
            <path className="heirloom-photo-ribbon__crack-branch" d="M55 42 70 36 84 41" />
            <path className="heirloom-photo-ribbon__crack-branch" d="M44 57 30 62 17 58" />
            <path className="heirloom-photo-ribbon__crack-branch" d="M43 24 31 19" />
          </svg>
          <div className="heirloom-photo-ribbon__burst" aria-hidden="true">
            {Array.from({ length: 9 }, (_, i) => <i key={i} className={`heirloom-chip heirloom-chip--${i}`} />)}
          </div>
          <button className="heirloom-photo-ribbon__button" onClick={() => setOpened(true)} disabled={opened} aria-label="Break the original lotus wax seal and open the invitation" />
        </div>
        <div className="heirloom-photo-copy">
          <p>A PERSONAL INVITATION</p>
          <span aria-hidden="true">✦</span>
          <div>
            <h1>{couple.bride} <em>&amp;</em> {couple.groom}</h1>
            <p>With love, we invite you to celebrate with us.</p>
          </div>
          <button onClick={() => setOpened(true)} disabled={opened}>Break the seal</button>
        </div>
        <div className="heirloom-open-card" aria-hidden={!opened}>
          <img src="/images/concepts/heirloom-card-cutout.webp" alt="" />
          <div className="heirloom-open-card__copy">
            <p>WITH THE BLESSINGS OF OUR FAMILIES</p>
            <span aria-hidden="true">❀</span>
            <h2>{couple.bride} <em>&amp;</em> {couple.groom}</h2>
            <p>joyfully invite you to celebrate their wedding</p>
            <small>{couple.dateLabel}<br />{couple.venueLabel}</small>
          </div>
        </div>
        {!opened && <p className="experience__hint">TAP THE WAX SEAL TO OPEN</p>}
        {opened && <a className="experience__hint heirloom-scroll" href="#our-story">SCROLL TO DISCOVER ↓</a>}
      </>}
      {concept === "storybook" && <>
        <div className="storybook__title">
          <p>AN INVITATION TO OUR STORY</p>
          <span>❦</span>
          <h1>{couple.bride} <em>&amp;</em> {couple.groom}</h1>
          <p>Every love story begins somewhere.</p>
          <button onClick={() => setOpened(true)} disabled={opened}>Turn the page <span>↗</span></button>
        </div>
        <div className="storybook__page storybook__page--left"><div className="storybook__page-detail">❦</div><span>OUR STORY</span></div>
        <div className="storybook__page storybook__page--right"><div className="storybook__page-detail">❦</div><span>CHAPTER ONE</span></div>
        <div className="storybook__chapter" aria-hidden={!opened}>
          <p>CHAPTER ONE · THE CELEBRATION</p>
          <h2>A new chapter<br />begins with you.</h2>
          <div>✦</div>
          <span>We would be delighted to celebrate together.</span>
        </div>
      </>}
      {concept === "lavender" && <>
        <div className="lavender__invitation">
          <div className="lavender__cover lavender__cover--left" />
          <div className="lavender__cover lavender__cover--right" />
          <div className="lavender__cover-copy">
            <p>WITH LOVE, WE INVITE YOU</p>
            <div>✧</div>
            <h1>{couple.bride} <em>&amp;</em> {couple.groom}</h1>
            <span>A celebration written in the stars</span>
          </div>
          <div className="lavender__ribbon lavender__ribbon--left" />
          <div className="lavender__ribbon lavender__ribbon--right" />
          <button className="lavender__bow" onClick={() => setOpened(true)} disabled={opened} aria-label="Untie the ribbon and open the invitation"><span>✦</span></button>
        </div>
        <div className="lavender__message" aria-hidden={!opened}>
          <p>THE DAY WE SAY FOREVER</p>
          <h2>Together, beneath<br />the blooms.</h2>
          <span>✧</span>
          <p>We would love to share this moment with you.</p>
        </div>
        {!opened && <p className="experience__hint">TAP THE RIBBON TO OPEN</p>}
      </>}
      <div className="experience__bottom">A PERSONAL INVITATION · {couple.bride.toUpperCase()} &amp; {couple.groom.toUpperCase()}</div>
    </section>
    <InvitationSections invitation={couple} template={concept} />
  </main>;
}
