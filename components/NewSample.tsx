"use client";

import { useState } from "react";
import Link from "next/link";
import "@/app/samples/new-samples.css";

export default function NewSample({ concept }: { concept: "storybook" | "lavender" }) {
  const [open, setOpen] = useState(false);
  const story = concept === "storybook";
  return <main className={`new-sample new-sample--${concept} ${open ? "is-open" : ""}`}>
    <nav className="new-sample__nav"><Link href="/samples">← All styles</Link><span>VEDIHO ✦ INVITATIONS</span><span>{story ? "THE STORYBOOK" : "THE LAVENDER REVEAL"}</span></nav>
    <section className="new-sample__scene">
      <div className="new-sample__art" />
      <div className="new-sample__glow" />
      <div className="new-sample__veil" />
      <div className="new-sample__ornaments" aria-hidden="true">{Array.from({length:10},(_,i)=><i key={i} style={{"--i":i} as React.CSSProperties}/>)}</div>
      {!open && <div className="new-sample__cover">
        <p className="new-sample__eyebrow">{story ? "AN INVITATION TO OUR STORY" : "WITH LOVE, WE INVITE YOU"}</p>
        <div className="new-sample__mark">{story ? "❦" : "✧"}</div>
        <h1>Shikha <em>&</em> Vedant</h1>
        <p className="new-sample__subtitle">{story ? "Every love story begins somewhere." : "A celebration written in the stars."}</p>
        <button onClick={()=>setOpen(true)}>{story ? "Open our story" : "Untie the invitation"} <span>↗</span></button>
      </div>}
      <div className="new-sample__portal" aria-hidden={!open}>
        <p>{story ? "CHAPTER ONE · THE CELEBRATION" : "THE DAY WE SAY FOREVER"}</p>
        <h2>{story ? "The next chapter starts with you." : "Together, beneath the blooms."}</h2>
        <div className="new-sample__rule">✦</div>
        <p className="new-sample__portal-copy">We would be delighted to share this moment with you.</p>
        <Link href="/samples">Compare all five styles</Link>
      </div>
      <div className="new-sample__curtain new-sample__curtain--left" />
      <div className="new-sample__curtain new-sample__curtain--right" />
      <span className="new-sample__bottom">A PERSONAL INVITATION · SHIKHA & VEDANT</span>
    </section>
  </main>;
}
