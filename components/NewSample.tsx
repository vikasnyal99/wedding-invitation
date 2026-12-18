"use client";

import { useState } from "react";
import Link from "next/link";
import "@/app/sv-templates/new-samples.css";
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
        <div className="heirloom__envelope">
          <div className="heirloom__back" />
          <div className="heirloom__cover">
            <div className="heirloom__foil">✦</div>
            <p>AN INVITATION TO CELEBRATE</p>
            <h1>{couple.bride} <em>&amp;</em> {couple.groom}</h1>
            <span>With love, from our families to yours</span>
          </div>
          <div className="heirloom__flap" />
          <div className="heirloom__ribbon heirloom__ribbon--left" />
          <div className="heirloom__ribbon heirloom__ribbon--right" />
          <button className="heirloom__seal" onClick={() => setOpened(true)} disabled={opened} aria-label="Break the wax seal and open the invitation"><span>✦</span></button>
          <div className="heirloom__seal-piece heirloom__seal-piece--left">✦</div>
          <div className="heirloom__seal-piece heirloom__seal-piece--right">✦</div>
        </div>
        <div className="heirloom__letter" aria-hidden={!opened}>
          <div className="heirloom__letter-inner">
            <p>WITH THE BLESSINGS OF OUR FAMILIES</p>
            <span className="heirloom__ornament">❀</span>
            <h2>{couple.bride} <em>&amp;</em> {couple.groom}</h2>
            <p>joyfully invite you to celebrate their wedding.</p>
            <div className="heirloom__rule" />
            <span>THE CELEBRATION BEGINS HERE</span>
          </div>
        </div>
        {!opened && <p className="experience__hint">TAP THE WAX SEAL TO OPEN</p>}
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
