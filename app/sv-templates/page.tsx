import type { Metadata } from "next";
import "./samples.css";

export const metadata: Metadata = {
  title: "Wedding invitation style samples | Vediho",
  description: "Six visual directions for the Shikha and Vedant invitation, shown for desktop and mobile.",
};

const concepts = [
  {
    id: "temple",
    number: "01",
    title: "The Temple Passage",
    note: "A cinematic entrance with carved architecture, warm light and a swipe journey toward the ceremony.",
    motion: "On each swipe: the camera moves closer through the temple.",
  },
  {
    id: "garden",
    number: "02",
    title: "The Royal Garden",
    note: "A dreamlike floral mandap with a reflective lotus pond and a softer, more romantic mood.",
    motion: "On scroll: floating petals, water shimmer, mandap reveal and story panels.",
  },
  {
    id: "heirloom",
    number: "03",
    title: "The Heirloom Invitation",
    note: "A tactile card experience with silk, gold foil and an opening seal, inspired by premium printed invitations.",
    motion: "On tap: wax seal opens, ribbon parts, invitation unfolds into the event details.",
  },
  {
    id: "storybook",
    number: "04",
    title: "The Storybook",
    note: "An illustrated Indian palace world unfolding from an open book, with space for your story and celebrations.",
    motion: "On tap: storybook pages sweep across, then the next chapter appears in layered depth.",
  },
  {
    id: "lavender",
    number: "05",
    title: "The Lavender Reveal",
    note: "A romantic garden invitation with a soft floral reveal, fine details and a more editorial look.",
    motion: "On tap: silk panels part, flowers drift, and the invitation settles into view.",
  },
  {
    id: "pahadi",
    number: "06",
    title: "The Pahadi Wedding",
    note: "A journey through the family’s Uttarakhand village temple, from the mountain path to its colourful stone doorway.",
    motion: "As you scroll, the camera walks continuously up the path to the temple door, and illustrated Haldi, Mehendi and Jaimala moments appear along the way.",
  },
];

function InvitationFrame({ concept, mobile = false }: { concept: string; mobile?: boolean }) {
  return (
    <div className={`sample-frame sample-frame--${concept} ${mobile ? "sample-frame--mobile" : "sample-frame--desktop"}`}>
      <div className="sample-frame__art" />
      {concept !== "heirloom" && <div className="sample-frame__shade" />}
      <div className="sample-frame__border" />
      <div className="sample-frame__topline">
        <span className="sample-frame__brand">VEDIHO <span>✦</span> INVITATIONS</span>
        {!mobile && <span className="sample-frame__nav">THE STORY&nbsp;&nbsp;&nbsp; THE CELEBRATIONS&nbsp;&nbsp;&nbsp; RSVP</span>}
        {mobile && <span className="sample-frame__nav">☰</span>}
      </div>
      {concept === "temple" && <div className="sample-frame__copy sample-frame__copy--temple">
        <span className="sample-frame__eyebrow">WITH THE BLESSINGS OF OUR FAMILIES</span>
        <h3>Shikha <em>&</em> Vedant</h3>
        <p>The beginning of our forever</p>
        <span className="sample-frame__cta">ENTER THE CELEBRATION</span>
      </div>}
      {concept === "pahadi" && <div className="sample-frame__copy sample-frame__copy--pahadi">
        <span className="sample-frame__eyebrow">FROM OUR HILLS, WITH LOVE</span>
        <h3>Shikha <em>&</em> Vedant</h3>
        <p>A celebration rooted in home</p>
        <span className="sample-frame__cta">WALK TOWARD THE TEMPLE</span>
      </div>}
      {concept === "garden" && <div className="sample-frame__copy sample-frame__copy--garden">
        <span className="sample-frame__eyebrow">A LOVE STORY IN FULL BLOOM</span>
        <h3>Shikha <em>&</em> Vedant</h3>
        <p>Where every moment becomes a memory</p>
        <span className="sample-frame__cta">OPEN OUR INVITATION</span>
      </div>}
      {concept === "heirloom" && <div className="sample-frame__copy sample-frame__copy--heirloom">
        <span className="sample-frame__eyebrow">A PERSONAL INVITATION</span>
        <span className="sample-frame__flourish">✦</span>
        <h3>Shikha <em>&</em> Vedant</h3>
        <p>With love, we invite you to celebrate with us.</p>
        <span className="sample-frame__cta">BREAK THE SEAL</span>
      </div>}
      {(concept === "storybook" || concept === "lavender") && <div className="sample-frame__copy sample-frame__copy--new">
        <span className="sample-frame__eyebrow">{concept === "storybook" ? "AN INVITATION TO OUR STORY" : "WITH LOVE, WE INVITE YOU"}</span>
        <span className="sample-frame__flourish">{concept === "storybook" ? "❦" : "✧"}</span>
        <h3>Shikha <em>&</em> Vedant</h3>
        <p>{concept === "storybook" ? "Every love story begins somewhere." : "A celebration written in the stars."}</p>
        <span className="sample-frame__cta">{concept === "storybook" ? "OPEN OUR STORY" : "UNTIE THE INVITATION"}</span>
      </div>}
      <div className="sample-frame__bottomline"><span>AN INVITATION TO REMEMBER</span><span>{concept === "pahadi" ? "SCROLL TO WALK THE PATH ↓" : "SCROLL TO DISCOVER ↓"}</span></div>
    </div>
  );
}

export default function SamplesPage() {
  return <main className="samples-page">
    <header className="samples-header">
      <div className="samples-header__brand">VEDIHO <span>✦</span> INVITATIONS</div>
      <div className="samples-header__content">
        <p className="samples-kicker">VISUAL DIRECTION STUDY · SHIKHA & VEDANT</p>
        <h1>Six ways to begin<br /><em>a celebration.</em></h1>
        <p>Explore six invitation templates on desktop or mobile, now with Shikha and Vedant’s wedding details.</p>
      </div>
      <nav aria-label="Jump to a style">
        {concepts.map((c) => <a key={c.id} href={`#${c.id}`}>{c.number} &nbsp; {c.title}</a>)}
      </nav>
    </header>
    {concepts.map((concept) => <section className="concept" id={concept.id} key={concept.id}>
      <div className="concept__heading">
        <div><p className="samples-kicker">DIRECTION {concept.number}</p><h2>{concept.title}</h2><p>{concept.note}</p><a className="concept__play" href={`/sv-templates/${concept.id}`}>Explore full template <span aria-hidden="true">↗</span></a></div>
        <p className="concept__motion"><strong>Motion idea</strong><br />{concept.motion}</p>
      </div>
      <div className="concept__frames">
        <div className="concept__display"><span className="concept__label">DESKTOP VIEW</span><InvitationFrame concept={concept.id} /></div>
        <div className="concept__phone"><span className="concept__label">MOBILE VIEW</span><div className="concept__phone-shell"><InvitationFrame concept={concept.id} mobile /></div></div>
      </div>
    </section>)}
    <footer className="samples-footer">SIX TEMPLATE PREVIEWS · NO FINAL DESIGN SELECTED</footer>
  </main>;
}
