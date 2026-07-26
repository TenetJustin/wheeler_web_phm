"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function CinematicTransition({ active, label, onCovered }: { active: boolean; label: string; onCovered: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const called = useRef(false);

  useEffect(() => {
    if (!active || !root.current || called.current) return;
    called.current = true;
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline();
      timeline
        .set(root.current, { display: "grid" })
        .fromTo(".transition-reticle", { scale: 0.3, opacity: 0 }, { scale: 1.4, opacity: 1, duration: 1.4, ease: "power2.out" })
        .to(".transition-lines i", { scaleX: 1, duration: 1.2, stagger: 0.08, ease: "power3.in" }, 0.4)
        .to(".transition-copy", { letterSpacing: "1em", opacity: 0.9, duration: 1.2 }, 1)
        .to(root.current, { backgroundColor: "#000", duration: 1.7, ease: "power2.in" }, 2.2)
        .call(onCovered, [], 4.15);
    }, root);
    return () => ctx.revert();
  }, [active, onCovered]);

  return (
    <div ref={root} className="cinematic-transition" aria-live="polite">
      <div className="transition-lines">{Array.from({ length: 8 }, (_, i) => <i key={i} />)}</div>
      <div className="transition-reticle"><span /></div>
      <p className="transition-copy">{label}</p>
    </div>
  );
}
