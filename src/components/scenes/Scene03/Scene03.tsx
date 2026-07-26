"use client";

import { useEffect, useRef } from "react";
import type { UniverseMode } from "@/config/theme";

export function Scene03({ mode }: { mode: UniverseMode }) {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = scene.current;
    if (!node) return;
    const move = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * -22;
      const y = (event.clientY / window.innerHeight - 0.5) * -14;
      node.style.setProperty("--planet-x", `${x}px`);
      node.style.setProperty("--planet-y", `${y}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div ref={scene} className={`planet-scene-plate planet-scene-plate--${mode}`} aria-hidden="true">
      <div className="planet-plate planet-plate-normal" />
      <div className="planet-plate planet-plate-petrov" />
    </div>
  );
}
