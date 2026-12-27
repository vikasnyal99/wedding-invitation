"use client";

import { useEffect, useRef, type CSSProperties, type RefObject } from "react";
import "@/app/sv-templates/pahadi-shared.css";

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const smooth = (value: number) => value * value * (3 - 2 * value);

/** The couple's illustrations, colour-graded to sit in the painted temple scenes. */
export const eventArt: Record<string, { warm: string; night: string; alt: string; position?: string } | undefined> = {
  Haldi: { warm: "/images/concepts/pahadi-haldi-warm.webp", night: "/images/concepts/pahadi-haldi-night.webp", alt: "Illustration of the couple laughing as haldi is applied beneath marigold garlands" },
  Mehendi: { warm: "/images/concepts/pahadi-mehendi-warm.webp", night: "/images/concepts/pahadi-mehendi-night.webp", alt: "Illustration of the groom drawing a mehendi heart on the bride's palm" },
  "Baraat Welcome": { warm: "/images/concepts/pahadi-venue.webp", night: "/images/concepts/pahadi-venue-night.webp", alt: "Hotel Jwalpa Palace, Rudraprayag, dressed in marigolds for the baraat", position: "50% 50%" },
  "Vivaah Sanskaar": { warm: "/images/concepts/pahadi-jaimala-warm.webp", night: "/images/concepts/pahadi-jaimala-night.webp", alt: "Illustration of the bride placing the jaimala on the groom" },
  Doli: { warm: "/images/concepts/pahadi-home-gate.webp", night: "/images/concepts/pahadi-home-gate.webp", alt: "The wooden gate of the family home, dressed with marigolds, lights and diyas", position: "50% 50%" },
};

/** Photographs of Shikha and Vedant, warm-graded to sit with the paintings and cropped 4:5 around both faces. */
export const couplePhotos = {
  saree: { src: "/images/concepts/sv-photo-saree.webp", alt: "Shikha in a blue and pink saree beside Vedant in a patterned bandhgala", caption: "Side by side" },
  river: { src: "/images/concepts/sv-photo-river.webp", alt: "Shikha and Vedant smiling by a wide river", caption: "By the river" },
  cafe: { src: "/images/concepts/sv-photo-cafe.webp", alt: "Shikha holding sunflowers with Vedant beside her", caption: "Sunflower days" },
  rooftop: { src: "/images/concepts/sv-photo-rooftop.webp", alt: "Shikha and Vedant hugging under a clear blue sky", caption: "Under one sky" },
  mussoorie: { src: "/images/concepts/sv-photo-mussoorie.webp", alt: "Shikha and Vedant in Mussoorie", caption: "Mountain air" },
  sunlit: { src: "/images/concepts/sv-photo-sunlit.webp", alt: "Shikha and Vedant laughing in the sunlight", caption: "Easy smiles" },
  canal: { src: "/images/concepts/sv-photo-canal.webp", alt: "Shikha and Vedant by the canal at sunrise", caption: "Sunrise walks" },
  temple: { src: "/images/concepts/sv-photo-temple.webp", alt: "Shikha and Vedant with tilak after a temple visit", caption: "Blessings first" },
  hills: { src: "/images/concepts/sv-photo-hills.webp", alt: "Shikha and Vedant on a hill-station promenade", caption: "Into the hills" },
} as const;

/** One full-screen photograph, with a separate picture for upright and wide screens so neither face is ever cropped. */
export const togetherPhoto = {
  wide: "/images/concepts/sv-photo-together-wide.webp",
  tall: "/images/concepts/sv-photo-together-tall.webp",
  alt: "Shikha and Vedant together",
};

/** A photo print with a white border, a soft shadow and a handwritten caption. */
export function Polaroid({ src, alt, caption, className = "", style }: { src: string; alt: string; caption?: string; className?: string; style?: CSSProperties }) {
  return <figure className={`polaroid ${className}`} style={style}>
    <img src={src} alt={alt} loading="lazy" decoding="async" />
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}

export const scenes = {
  hills: "/images/concepts/pahadi-wide.webp",
  terrace: "/images/concepts/pahadi-terrace.webp",
  porch: "/images/concepts/pahadi-porch.webp",
  door: "/images/concepts/pahadi-door.webp",
};

/**
 * One smoothed scroll loop for a whole page. Every element inside `root` with `data-scroll`
 * receives `--sp` (0 when it enters from below → 1 when it has left at the top) and, for tall
 * pinned sections, `--pp` (0 → 1 across the time it is pinned). The root receives `--p` for the
 * whole page. `onFrame` can drive anything else (canvas speed, active chapter...).
 */
export function useScrollScene(root: RefObject<HTMLElement | null>, onFrame?: (state: { p: number; velocity: number; y: number; vh: number }) => void) {
  const frameRef = useRef(onFrame);
  useEffect(() => { frameRef.current = onFrame; });

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let items: { node: HTMLElement; top: number; height: number }[] = [];
    let vh = window.innerHeight;
    const measure = () => {
      vh = window.innerHeight;
      items = [...element.querySelectorAll<HTMLElement>("[data-scroll]")].map((node) => {
        let top = 0;
        let walker: HTMLElement | null = node;
        // offsetTop ignores transforms, so sticky/transformed children do not disturb measurement.
        while (walker) { top += walker.offsetTop; walker = walker.offsetParent as HTMLElement | null; }
        return { node, top, height: node.offsetHeight };
      });
    };
    measure();
    let y = window.scrollY;
    let previous = y;
    let last = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      const goal = window.scrollY;
      y = reduced.matches ? goal : y + (goal - y) * (1 - Math.exp(-dt * 7));
      if (Math.abs(goal - y) < 0.1) y = goal;
      const velocity = (y - previous) / dt / vh;
      previous = y;
      const max = document.documentElement.scrollHeight - vh;
      const p = max > 0 ? clamp(y / max) : 0;
      element.style.setProperty("--p", p.toFixed(4));
      for (const item of items) {
        const sp = clamp((y + vh - item.top) / (vh + item.height));
        item.node.style.setProperty("--sp", sp.toFixed(4));
        if (item.height > vh * 1.05) {
          item.node.style.setProperty("--pp", clamp((y - item.top) / (item.height - vh)).toFixed(4));
        }
      }
      frameRef.current?.({ p, velocity, y, vh });
    };
    frame = requestAnimationFrame(tick);
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [root]);
}

export function AipanMotif({ className, style }: { className?: string; style?: CSSProperties }) {
  return <svg className={className} style={style} viewBox="0 0 100 100" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <circle cx="50" cy="50" r="9" />
      <circle cx="50" cy="50" r="15" strokeDasharray="0.1 4.2" strokeWidth="2.6" />
      {Array.from({ length: 8 }, (_, i) => <g key={i} transform={`rotate(${i * 45} 50 50)`}>
        <path d="M50 34 C43 26 44 15 50 8 C56 15 57 26 50 34Z" />
        <path d="M50 29 C47 24 47 18 50 14" />
        <circle cx="50" cy="4" r="1.5" fill="currentColor" stroke="none" />
      </g>)}
      {Array.from({ length: 8 }, (_, i) => <circle key={`d${i}`} cx="50" cy="27" r="1.3" fill="currentColor" stroke="none" transform={`rotate(${i * 45 + 22.5} 50 50)`} />)}
    </g>
  </svg>;
}

/**
 * An illustration seen through the temple doorway: arch-shaped, edges feathered into the scene,
 * colour-graded, with paper grain, the door's painted yellow-red-blue bands traced around it and
 * a breath of light from above so it shares the scene's lighting.
 */
export function ArchArt({ src, alt, tone = "warm", className = "", style, position }: { src: string; alt: string; tone?: "warm" | "night"; className?: string; style?: CSSProperties; position?: string }) {
  return <figure className={`arch-art arch-art--${tone} ${className}`} style={style}>
    <div className="arch-art__window">
      <img src={src} alt={alt} decoding="async" style={position ? { objectPosition: position } : undefined} />
      <span className="arch-art__light" aria-hidden="true" />
      <span className="arch-art__grain" aria-hidden="true" />
    </div>
    <svg className="arch-art__bands" viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength="1" className="arch-art__band arch-art__band--blue" d="M2 123V46A48 43 0 0 1 98 46V123" />
      <path pathLength="1" className="arch-art__band arch-art__band--red" d="M4.5 123V46.5A45.5 41 0 0 1 95.5 46.5V123" />
      <path pathLength="1" className="arch-art__band arch-art__band--gold" d="M7 123V47A43 39 0 0 1 93 47V123" />
    </svg>
  </figure>;
}

/** A blurred rhododendron (buransh) branch, Uttarakhand's state flower, used as foreground framing. */
export function BuranshBranch({ className, flip = false }: { className?: string; flip?: boolean }) {
  const flowers = [[150, 92], [232, 150], [96, 186], [300, 88], [212, 232]];
  return <svg className={className} viewBox="0 0 400 320" aria-hidden="true">
    <g transform={flip ? "translate(400 0) scale(-1 1)" : undefined}>
    <g fill="none" stroke="#3a2a1d" strokeLinecap="round">
      <path d="M-20 30 C80 60 160 70 250 140 S360 250 420 260" strokeWidth="11" />
      <path d="M120 74 C150 110 160 150 200 230" strokeWidth="6" />
      <path d="M250 140 C290 120 320 100 340 70" strokeWidth="5" />
      <path d="M60 52 C80 100 90 150 96 186" strokeWidth="5" />
    </g>
    {[[40, 40, -20], [110, 120, 40], [180, 60, -10], [270, 190, 30], [330, 120, -40], [200, 270, 60], [70, 150, 70], [350, 240, 10]].map(([x, y, r], i) => <ellipse key={`l${i}`} cx={x} cy={y} rx="34" ry="11" fill={i % 2 ? "#2f4a28" : "#3d5c2f"} transform={`rotate(${r} ${x} ${y})`} />)}
    {flowers.map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>
      {Array.from({ length: 7 }, (_, j) => {
        const angle = (j / 7) * Math.PI * 2;
        return <g key={j} transform={`translate(${Math.cos(angle) * 17} ${Math.sin(angle) * 17}) rotate(${(angle * 180) / Math.PI + 90})`}>
          <path d="M0 -14 C10 -10 11 6 0 10 C-11 6 -10 -10 0 -14Z" fill={j % 2 ? "#c41f2c" : "#de3341"} />
          <circle cy="-4" r="2.2" fill="#7c0d18" />
        </g>;
      })}
      <circle r="7" fill="#a5121f" />
    </g>)}
    </g>
  </svg>;
}

/** A marigold toran (garland) with mango leaves, hung across the top of the frame. */
export function MarigoldToran({ className, swags = 5 }: { className?: string; swags?: number }) {
  const width = 1000;
  const step = width / swags;
  const beads: { x: number; y: number; c: string }[] = [];
  for (let s = 0; s < swags; s += 1) {
    for (let i = 0; i <= 16; i += 1) {
      const t = i / 16;
      beads.push({ x: s * step + t * step, y: 14 + Math.sin(t * Math.PI) * 46, c: (s + i) % 3 === 0 ? "#f5b324" : (s + i) % 3 === 1 ? "#ec8a1c" : "#f7c948" });
    }
  }
  return <svg className={className} viewBox="0 0 1000 120" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
    <rect x="0" y="4" width="1000" height="10" fill="#b5832c" />
    {Array.from({ length: swags + 1 }, (_, s) => <g key={`h${s}`} transform={`translate(${s * step} 14)`}>
      {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} cy={k * 13} r="7.5" fill={k % 2 ? "#ec8a1c" : "#f7c948"} />)}
      <path d="M0 76 C-8 86 -6 98 0 106 C6 98 8 86 0 76Z" fill="#4f7a2c" />
    </g>)}
    {beads.map((bead, i) => <circle key={i} cx={bead.x} cy={bead.y} r="9" fill={bead.c} />)}
    {beads.filter((_, i) => i % 4 === 2).map((bead, i) => <path key={`m${i}`} d={`M${bead.x} ${bead.y + 6} c-7 10 -5 22 0 28 c5 -6 7 -18 0 -28Z`} fill="#3f6b25" />)}
  </svg>;
}

/** A brass diya with a flickering flame. */
export function Diya({ className, lit = true, style }: { className?: string; lit?: boolean; style?: CSSProperties }) {
  return <svg className={`diya ${lit ? "diya--lit" : ""} ${className ?? ""}`} style={style} viewBox="0 0 80 80" aria-hidden="true">
    <ellipse className="diya__glow" cx="40" cy="34" rx="34" ry="30" fill="url(#diyaGlow)" />
    <defs>
      <radialGradient id="diyaGlow"><stop offset="0" stopColor="#ffcf6b" stopOpacity=".9" /><stop offset="1" stopColor="#ff8a1f" stopOpacity="0" /></radialGradient>
      <linearGradient id="diyaBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e7b25a" /><stop offset="1" stopColor="#8a5420" /></linearGradient>
    </defs>
    <path className="diya__flame" d="M40 20 C46 30 46 38 40 44 C34 38 34 30 40 20Z" fill="#ffd36b" />
    <path className="diya__flame-core" d="M40 30 C43 35 43 39 40 42 C37 39 37 35 40 30Z" fill="#fff6d6" />
    <path d="M12 46 C18 62 62 62 68 46 C60 50 20 50 12 46Z" fill="url(#diyaBody)" />
    <path d="M12 46 C24 42 56 42 68 46" fill="none" stroke="#f3cf85" strokeWidth="1.5" />
    <path d="M56 46 L72 40 L66 48Z" fill="#c98b3a" />
  </svg>;
}
