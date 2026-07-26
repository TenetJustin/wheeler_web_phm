"use client";

import { useEffect, useRef } from "react";
import type { UniverseMode } from "@/config/theme";

export function Scene01({ mode }: { mode: UniverseMode }) {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = scene.current;
    if (!node) return;
    const move = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth - 0.5) * -24;
      const y = (event.clientY / window.innerHeight - 0.5) * -17;
      node.style.setProperty("--scene-x", `${x}px`);
      node.style.setProperty("--scene-y", `${y}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div ref={scene} className={`home-scene-plate home-scene-plate--${mode}`} aria-hidden="true">
      <div className="scene-plate scene-plate-normal" />
      <div className="scene-plate scene-plate-petrov" />
    </div>
  );
}
