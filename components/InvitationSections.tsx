"use client";

import { useEffect, useState } from "react";
import type { Invitation } from "@/lib/invitations";
import "@/app/sv-templates/full-invitation.css";

export type Template = "temple" | "garden" | "heirloom" | "storybook" | "lavender";

const art: Record<Template, string> = {
  temple: "/images/concepts/temple-passage.webp",
  garden: "/images/concepts/lavender-garden.webp",
  heirloom: "/images/concepts/heirloom-card.webp",
  storybook: "/images/concepts/storybook.webp",
  lavender: "/images/concepts/lavender-reveal.webp",
};

const language: Record<Template, { preface: string; story: string; events: string; moments: string; closing: string }> = {
  temple: { preface: "WITH THE BLESSINGS OF OUR FAMILIES", story: "The path that brought us here", events: "The celebrations", moments: "Moments to remember", closing: "Join us at the beginning of forever." },
  garden: { preface: "A LOVE STORY IN FULL BLOOM", story: "A story in bloom", events: "Our celebrations", moments: "A garden of memories", closing: "Come celebrate in full bloom." },
  heirloom: { preface: "A PERSONAL INVITATION", story: "A note from our hearts", events: "The order of celebrations", moments: "Our treasured moments", closing: "Your presence is our greatest gift." },
  storybook: { preface: "CHAPTER ONE · OUR STORY", story: "Every story has a beginning", events: "The next chapters", moments: "Pages worth keeping", closing: "The next chapter starts with you." },
  lavender: { preface: "WITH LOVE, WE INVITE YOU", story: "Written in the stars", events: "The days to celebrate", moments: "Little moments, forever", closing: "Together, beneath the blooms." },
};

export default function InvitationSections({ invitation, template }: { invitation: Invitation; template: Template }) {
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const copy = language[template];
  const events = invitation.events ?? [];
  useEffect(() => {
    const items = document.querySelectorAll(`[data-invitation="${template}"] .inv-reveal`);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } });
    }, { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [template]);
  return <div className={`full-invitation full-invitation--${template}`} data-invitation={template}>
    <div className="full-invitation__utility"><span>{invitation.bride} &amp; {invitation.groom}</span><nav aria-label="Invitation sections"><a href="#our-story">Our story</a><a href="#celebrations">Celebrations</a><a href="#the-venue">Venue</a><a href="#rsvp">RSVP</a></nav></div>
    <section className="inv-intro" id="our-story">
      <div className="inv-intro__ornament inv-reveal">{template === "storybook" ? "❦" : template === "lavender" ? "✧" : "✦"}</div>
      <p className="inv-kicker inv-reveal">{copy.preface}</p>
      <h2 className="inv-reveal">{copy.story}<span>.</span></h2>
      <p className="inv-intro__text inv-reveal">{invitation.story}</p>
      <div className="inv-intro__signoff inv-reveal">{invitation.bride} <em>&amp;</em> {invitation.groom}</div>
    </section>
    <section className="inv-story" aria-label="Our story visual">
      <div className="inv-story__art inv-reveal" style={{ backgroundImage: `url('${art[template]}')` }}><span>{template === "storybook" ? "I" : "✦"}</span></div>
      <div className="inv-story__copy inv-reveal"><p className="inv-kicker">{template === "storybook" ? "CHAPTER II" : "TWO HEARTS, ONE CELEBRATION"}</p><h2>Here&apos;s to everything that comes next.</h2><p>We are grateful for every person who has been part of our journey. Your love and blessings make this celebration complete.</p><div className="inv-story__line" /><span>{invitation.bride} &amp; {invitation.groom}</span></div>
    </section>
    <section className="inv-events" id="celebrations"><div className="inv-section-heading inv-reveal"><p className="inv-kicker">THE DAYS WE SHARE</p><h2>{copy.events}</h2><p>Each moment is more beautiful with you there.</p></div><div className="inv-events__grid">{events.map((event, index) => <article className="inv-event inv-reveal" key={event.title}><span className="inv-event__index">0{index + 1}</span><div className="inv-event__symbol">{["❀", "♫", "✦"][index % 3]}</div><h3>{event.title}</h3><p>{event.description}</p><span className="inv-event__detail">{event.detail ?? "Details to follow"}</span></article>)}</div><p className="inv-events__note">Event names and details are sample content for this template preview.</p></section>
    <section className="inv-moments"><div className="inv-section-heading inv-reveal"><p className="inv-kicker">A GLIMPSE INTO OUR WORLD</p><h2>{copy.moments}</h2><p>Room for the photographs and memories that make this invitation yours.</p></div><div className="inv-moments__grid"><div className="inv-moment inv-moment--one inv-reveal" style={{ backgroundImage: `url('${art[template]}')` }}><span>01 / OUR WORLD</span></div><div className="inv-moment inv-moment--two inv-reveal" style={{ backgroundImage: `url('/images/concepts/storybook.webp')` }}><span>02 / CELEBRATION</span></div><div className="inv-moment inv-moment--three inv-reveal" style={{ backgroundImage: `url('/images/concepts/lavender-reveal.webp')` }}><span>03 / TOGETHER</span></div></div></section>
    <section className="inv-venue" id="the-venue"><div className="inv-venue__frame inv-reveal"><div className="inv-venue__small">✦</div><p className="inv-kicker">SAVE THE MOMENT</p><h2>Where we<br /><em>meet again.</em></h2><div className="inv-venue__details"><div><span>WHEN</span><strong>{invitation.dateLabel ?? "Date to be announced"}</strong></div><div><span>WHERE</span><strong>{invitation.venueLabel ?? "Venue details coming soon"}</strong></div></div><p>Full timing, address and directions will appear here once confirmed.</p></div></section>
    <section className="inv-rsvp" id="rsvp"><div className="inv-rsvp__inner inv-reveal"><span>❦</span><p className="inv-kicker">WE HOPE YOU CAN JOIN US</p><h2>{copy.closing}</h2><p>{invitation.subtitle}</p><button onClick={() => setRsvpOpen(true)}>RSVP preview <span>↗</span></button><small>RSVP collection will be enabled when the wedding details are final.</small></div></section>
    <footer className="inv-footer"><span>VEDIHO ✦ INVITATIONS</span><span>Made with love for {invitation.bride} &amp; {invitation.groom}</span><a href="#our-story">Back to the beginning ↑</a></footer>
    {rsvpOpen && <div className="inv-modal" role="dialog" aria-modal="true" aria-label="RSVP preview" onClick={() => setRsvpOpen(false)}><div className="inv-modal__card" onClick={(event) => event.stopPropagation()}><button className="inv-modal__close" onClick={() => setRsvpOpen(false)} aria-label="Close">×</button><span>✦</span><h2>We can&apos;t wait to celebrate with you.</h2><p>This is a preview of the RSVP experience. Guest responses will open when the invitation is ready to publish.</p><button onClick={() => setRsvpOpen(false)}>Return to invitation</button></div></div>}
  </div>;
}
