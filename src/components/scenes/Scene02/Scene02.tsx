"use client";

import { useEffect, useRef } from "react";

export function Scene02() {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = scene.current;
    if (!node) return;
    const move = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * -22;
      const y = (event.clientY / window.innerHeight - 0.5) * -14;
      node.style.setProperty("--vessel-x", `${x}px`);
      node.style.setProperty("--vessel-y", `${y}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return <div ref={scene} className="vessel-scene-plate" aria-hidden="true" />;
}
