import type { Metadata } from "next";
import Link from "next/link";
import "./gallery.css";

export const metadata: Metadata = {
  title: "Shikha & Vedant · Pahadi wedding invitation directions | Vediho",
  description: "Three Pahadi wedding invitation directions for Shikha and Vedant, set at their village temple in Uttarakhand.",
};

const variants = [
  {
    id: "pahadi",
    number: "01",
    title: "Pahadi Yatra",
    subtitle: "The walk to the temple",
    image: "/images/concepts/pahadi-terrace.webp",
    art: "/images/concepts/pahadi-haldi-warm.webp",
    tone: "dusk",
    note: "One continuous walk from the misty hills to the painted temple door. Rhododendron branches part as you set off, cloud drifts across each change of place, and a winding hill path draws itself as you go.",
    motion: ["Scroll moves the camera forward, never jumps", "Your photos drift past from the hills; the venue welcomes the baraat", "A marigold toran drops at the door"],
  },
  {
    id: "pahadi-kahani",
    number: "02",
    title: "Pahadi Kahani",
    subtitle: "Our story, chapter by chapter",
    image: "/images/concepts/pahadi-porch.webp",
    art: "/images/concepts/pahadi-mehendi-warm.webp",
    tone: "paper",
    note: "An editorial story on warm paper. Your names stand behind the temple in the opening, the invitation inks itself in as it is read, and each celebration opens through a doorway.",
    motion: ["Layered hero: the temple stands in front of the names", "Your photo opens from a doorway to the full screen", "Rising doorways, floating photographs and a giant signature"],
  },
  {
    id: "pahadi-raat",
    number: "03",
    title: "Pahadi Prabhat",
    subtitle: "A morning in the hills",
    image: "/images/concepts/pahadi-door.webp",
    art: "/images/concepts/pahadi-jaimala-warm.webp",
    tone: "morning",
    note: "The same village temple in bright morning sun and mist. Scrolling down carries guests sideways through five sunlit chapters, and the finale lights one aarti diya for each celebration.",
    motion: ["Giant letters part as the camera pushes towards the rising sun", "Scrolling down travels sideways through the celebrations", "Your photos hang from a marigold string; five diyas light one by one"],
  },
];

export default function GalleryPage() {
  return <main className="gallery">
    <header className="gallery__header">
      <p className="gallery__brand">VEDIHO <span>✦</span> INVITATIONS</p>
      <p className="gallery__kicker">Shikha &amp; Vedant · 23–24 February 2027 · Hotel Jwalpa Palace, Rudraprayag</p>
      <h1>Three ways to walk<br /><em>to our village temple.</em></h1>
      <p className="gallery__lede">One Pahadi wedding, three motion styles. Open each on your phone and scroll — every one counts down to the wedding and is built around the same village temple, the venue, your family gate, your photographs and your Haldi, Mehendi and Jaimala illustrations.</p>
    </header>
    <section className="gallery__list">
      {variants.map((variant) => <article key={variant.id} className={`gallery__card gallery__card--${variant.tone}`}>
        <Link href={`/sv-templates/${variant.id}`} className="gallery__preview" aria-label={`Open ${variant.title}`}>
          <span className="gallery__scene" style={{ backgroundImage: `url('${variant.image}')` }} />
          <span className="gallery__arch" style={{ backgroundImage: `url('${variant.art}')` }} />
          <span className="gallery__names">Shikha <em>&amp;</em> Vedant</span>
        </Link>
        <div className="gallery__copy">
          <p className="gallery__number">Direction {variant.number}</p>
          <h2>{variant.title}</h2>
          <p className="gallery__subtitle">{variant.subtitle}</p>
          <p>{variant.note}</p>
          <ul>{variant.motion.map((item) => <li key={item}>{item}</li>)}</ul>
          <Link href={`/sv-templates/${variant.id}`} className="gallery__open">Open {variant.title} <span aria-hidden="true">↗</span></Link>
        </div>
      </article>)}
    </section>
  </main>;
}
