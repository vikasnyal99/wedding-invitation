"use client";

import { useEffect, useRef, type RefObject } from "react";
import "@/app/sv-templates/journey.css";

type Variant = "pahadi" | "night";

type Particle = {
  kind: "petal" | "mote" | "leaf";
  x: number; y: number; z: number;
  size: number; spin: number; spinSpeed: number; sway: number; swaySpeed: number;
  fall: number; color: string; alpha: number;
};

type Bird = { x: number; y: number; speed: number; size: number; phase: number };

const palettes: Record<Variant, { petals: string[]; motes: string[]; leaves: string[] }> = {
  pahadi: {
    petals: ["#f5c55a", "#e6893a", "#d84a3a"],
    motes: ["#ffe6b0", "#fff3d8", "#f8d58c"],
    leaves: ["#7f9a3b", "#b08a2c", "#a7b84f", "#c46d2c"],
  },
  night: {
    petals: ["#f2a541", "#e86a2c"],
    motes: ["#ffd27a", "#ffe9a8", "#ffb347", "#d8f27a"],
    leaves: [],
  },
};

const NEAR = 0.24;
const FAR = 3.2;

/**
 * A depth-projected particle layer. Particles drift and fall gently while idle;
 * when `rushKey` changes the field streams past the viewer, which makes every
 * journey step read as forward (or backward) movement through space.
 */
export default function JourneyAtmosphere({ variant, rushKey = 0, direction = 1, speedRef }: {
  variant: Variant;
  rushKey?: number;
  direction?: number;
  /** Optional live forward speed (scroll-driven journeys). Positive moves towards the viewer. */
  speedRef?: RefObject<number>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rush = useRef({ start: -1e9, dir: 1 });

  useEffect(() => {
    rush.current = { start: performance.now(), dir: direction };
  }, [rushKey, direction]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const palette = palettes[variant];
    let width = 0, height = 0, dpr = 1, frame = 0, last = performance.now();
    let particles: Particle[] = [];
    const birds: Bird[] = [];
    let nextBird = performance.now() + 2500;

    const random = (min: number, max: number) => min + Math.random() * (max - min);
    const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

    const spawn = (p: Partial<Particle> = {}, far = false): Particle => {
      const roll = Math.random();
      const kind: Particle["kind"] = variant === "night"
        ? roll < 0.9 ? "mote" : "petal"
        : roll < 0.62 ? "mote" : roll < 0.84 ? "leaf" : "petal";
      const color = kind === "petal" ? pick(palette.petals) : kind === "leaf" ? pick(palette.leaves) : pick(palette.motes);
      return {
        kind,
        x: random(-1.25, 1.25),
        y: random(-1.15, 1.15),
        z: far ? random(FAR * 0.75, FAR) : random(NEAR + 0.25, FAR),
        size: kind === "mote" ? (variant === "night" ? random(1.6, 3.6) : random(1.2, 2.8)) : random(6, 12),
        spin: random(0, Math.PI * 2),
        spinSpeed: random(-2.2, 2.2),
        sway: random(0, Math.PI * 2),
        swaySpeed: random(0.5, 1.4),
        fall: kind === "mote" ? random(-0.018, 0.02) : random(0.045, 0.11),
        color,
        alpha: kind === "mote" ? random(0.35, 0.9) : random(0.75, 1),
        ...p,
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const count = Math.round(Math.min(78, Math.max(34, (width * height) / 17000)));
      particles = Array.from({ length: count }, () => spawn());
    };

    const drawPetal = (p: Particle, sx: number, sy: number, scale: number, alpha: number) => {
      const size = p.size * scale;
      context.save();
      context.translate(sx, sy);
      context.rotate(p.spin);
      context.scale(1, 0.35 + Math.abs(Math.cos(p.spin * 1.7)) * 0.65);
      context.globalAlpha = alpha;
      context.fillStyle = p.color;
      context.beginPath();
      if (p.kind === "leaf") {
        context.moveTo(-size, 0);
        context.quadraticCurveTo(0, -size * 0.55, size, 0);
        context.quadraticCurveTo(0, size * 0.55, -size, 0);
      } else {
        context.ellipse(0, 0, size * 0.62, size * 0.42, 0, 0, Math.PI * 2);
      }
      context.fill();
      context.globalAlpha = alpha * 0.35;
      context.fillStyle = "#fff8e6";
      context.beginPath();
      context.ellipse(-size * 0.15, -size * 0.1, size * 0.22, size * 0.1, 0.3, 0, Math.PI * 2);
      context.fill();
      context.restore();
    };

    // Pre-rendered glow sprites: far cheaper than a gradient per particle per frame.
    const sprites = new Map<string, HTMLCanvasElement>();
    const glowSprite = (color: string) => {
      let sprite = sprites.get(color);
      if (sprite) return sprite;
      sprite = document.createElement("canvas");
      sprite.width = sprite.height = 64;
      const g = sprite.getContext("2d");
      if (g) {
        const gradient = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, color);
        gradient.addColorStop(0.25, `${color}aa`);
        gradient.addColorStop(1, `${color}00`);
        g.fillStyle = gradient;
        g.fillRect(0, 0, 64, 64);
      }
      sprites.set(color, sprite);
      return sprite;
    };

    const drawMote = (p: Particle, sx: number, sy: number, scale: number, alpha: number, twinkle: number) => {
      const radius = Math.max(0.6, p.size * scale * 0.6) * 4;
      context.globalAlpha = alpha * twinkle;
      context.drawImage(glowSprite(p.color), sx - radius, sy - radius, radius * 2, radius * 2);
    };

    const drawBird = (bird: Bird, now: number) => {
      const flap = Math.sin(now / 130 + bird.phase);
      const span = bird.size;
      context.globalAlpha = 0.72;
      context.strokeStyle = "#2a2a26";
      context.lineWidth = Math.max(1.1, span * 0.13);
      context.lineCap = "round";
      context.beginPath();
      context.moveTo(bird.x - span, bird.y - flap * span * 0.45);
      context.quadraticCurveTo(bird.x - span * 0.45, bird.y - span * 0.35 - flap * span * 0.2, bird.x, bird.y);
      context.quadraticCurveTo(bird.x + span * 0.45, bird.y - span * 0.35 - flap * span * 0.2, bird.x + span, bird.y - flap * span * 0.45);
      context.stroke();
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);
      if (!width || !height) { resize(); return; }

      // Forward speed: a gentle idle drift plus a rush that peaks mid-transition.
      const since = (now - rush.current.start) / 1000;
      const stepRush = since < 1.7 ? Math.sin(Math.min(1, since / 1.7) * Math.PI) ** 1.4 : 0;
      const live = speedRef?.current ?? 0;
      const rushAmount = speedRef ? Math.min(1, Math.abs(live) / 1.4) : stepRush;
      const speed = speedRef ? 0.035 + live : 0.035 + stepRush * 1.75 * rush.current.dir;
      const heading = speedRef ? (live >= 0 ? 1 : -1) : rush.current.dir;

      const focal = Math.min(width, height) * 0.62;
      const cx = width / 2;
      const cy = height * 0.52;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.z -= speed * dt;
        p.y += p.fall * dt;
        p.sway += p.swaySpeed * dt;
        p.spin += p.spinSpeed * dt * (1 + rushAmount * 2);
        const swayX = Math.sin(p.sway) * (p.kind === "mote" ? 0.008 : 0.03);
        if (p.z < NEAR) { particles[i] = spawn({}, true); continue; }
        if (p.z > FAR) { particles[i] = spawn({ z: NEAR + random(0.05, 0.4) }); continue; }
        const scale = focal / (p.z * Math.min(width, height) * 0.5);
        const sx = cx + (p.x + swayX) * (width * 0.5) / p.z * 0.9;
        const sy = cy + p.y * (height * 0.5) / p.z * 0.9;
        if (sy > height + 40) { particles[i] = spawn({ y: random(-1.6, -1.15), z: p.z }); continue; }
        if (sx < -60 || sx > width + 60 || sy < -80) {
          if (rushAmount > 0.05) particles[i] = spawn({}, heading > 0);
          continue;
        }
        const depthFade = Math.min(1, (FAR - p.z) / 0.8) * Math.min(1, (p.z - NEAR) / 0.18);
        const alpha = p.alpha * depthFade;
        if (p.kind === "mote") drawMote(p, sx, sy, scale, alpha, variant === "night" ? Math.max(0, Math.sin(now / 520 + p.sway * 5)) ** 2 : 0.65 + Math.sin(now / 600 + p.sway * 3) * 0.35);
        else drawPetal(p, sx, sy, scale, alpha);
      }

      if (variant === "pahadi") {
        if (now > nextBird && birds.length < 4) {
          const flock = Math.random() < 0.5 ? 1 : 3;
          const baseY = height * random(0.1, 0.26);
          for (let b = 0; b < flock; b += 1) {
            birds.push({ x: -30 - b * random(18, 34), y: baseY + b * random(-10, 14), speed: random(34, 52), size: random(4.5, 7.5), phase: random(0, 6) });
          }
          nextBird = now + random(7000, 13000);
        }
        for (let b = birds.length - 1; b >= 0; b -= 1) {
          const bird = birds[b];
          bird.x += bird.speed * dt;
          bird.y += Math.sin(now / 900 + bird.phase) * 0.12;
          if (bird.x > width + 40) birds.splice(b, 1);
          else drawBird(bird, now);
        }
      }
      context.globalAlpha = 1;
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (reduced.matches || document.hidden) { context.clearRect(0, 0, canvas.width, canvas.height); return; }
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    resize();
    start();
    const onResize = () => { resize(); };
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", start);
    reduced.addEventListener("change", start);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", start);
      reduced.removeEventListener("change", start);
    };
  }, [variant, speedRef]);

  return <canvas ref={canvasRef} className="journey-atmosphere" aria-hidden="true" />;
}
