"use client";

import { useEffect, useState } from "react";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/**
 * Time left until the wedding, ticking once a second. `target` carries its own UTC offset (IST), so
 * guests abroad see the same time left. The page is prerendered, so digits appear only once mounted.
 */
export default function Countdown({ target, className = "" }: { target: string; className?: string }) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const end = new Date(target).getTime();
    let timer = 0;
    const tick = () => {
      const remaining = end - Date.now();
      setLeft(remaining);
      // Wake just after the displayed second changes, so ticks stay even.
      if (remaining > 0) timer = window.setTimeout(tick, (remaining % SECOND) + 5);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [target]);

  if (left !== null && left <= 0) return <div className={`countdown countdown--done ${className}`}><p className="countdown__label">The celebrations have begun</p></div>;

  const units = [
    { label: "Days", value: left === null ? null : Math.floor(left / DAY) },
    { label: "Hours", value: left === null ? null : Math.floor((left % DAY) / HOUR) },
    { label: "Minutes", value: left === null ? null : Math.floor((left % HOUR) / MINUTE) },
    { label: "Seconds", value: left === null ? null : Math.floor((left % MINUTE) / SECOND) },
  ];

  return <div className={`countdown ${left === null ? "" : "is-ready"} ${className}`} role="timer" aria-label={left === null ? "Countdown to the wedding" : `${units[0].value} days until the wedding`}>
    <p className="countdown__label" aria-hidden="true">Until the wedding</p>
    <div className="countdown__units" aria-hidden="true">
      {units.map(({ label, value }) => <div key={label} className="countdown__unit">
        {/* A new key replays the soft drop each time the number changes. */}
        <b key={value ?? "wait"}>{value === null ? "00" : String(value).padStart(2, "0")}</b>
        <span>{label}</span>
      </div>)}
    </div>
  </div>;
}
