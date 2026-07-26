"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Navigation } from "@/components/ui/Navigation";
import { CinematicTransition } from "@/components/ui/CinematicTransition";
import { Scene01 } from "./Scene01";
import type { UniverseMode } from "@/config/theme";

export function HomeExperience() {
  const [mode, setMode] = useState<UniverseMode>("normal");
  const [departing, setDeparting] = useState(false);
  const router = useRouter();
  const enterVessel = useCallback(() => router.push("/vessel"), [router]);

  return (
    <main className={`experience home-experience mode-${mode}`}>
      <div className="canvas-layer"><Scene01 mode={mode} /></div>
      <div className="vignette" />
      <Navigation accent={mode === "petrov" ? "red" : "gold"} />
      <div className="mode-switch" role="group" aria-label="观测模式">
        <button className={mode === "normal" ? "selected" : ""} onClick={() => setMode("normal")}>NORMAL</button>
        <button className="switch-track" aria-label="切换观测模式" onClick={() => setMode(mode === "normal" ? "petrov" : "normal")}><i /></button>
        <button className={mode === "petrov" ? "selected" : ""} onClick={() => setMode("petrov")}>PETROV-LINE</button>
      </div>
      <AnimatePresence mode="wait">
        <motion.section key={mode} className="hero" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
          <p className="eyebrow">HUMAN EXPLORATION ARCHIVE · 01</p>
          <h1>欢迎来到椰子Wheeler的个人网站</h1>
          <span className="hero-line" />
          <button className="primary-cta" onClick={() => setDeparting(true)}>开始 <b>Get Started</b><span>→</span></button>
          <p className="tagline">探索宇宙 · 记录灵感 · 构建未来</p>
        </motion.section>
      </AnimatePresence>
      <aside className="telemetry telemetry-left"><strong>{mode === "petrov" ? "PETROV-LINE MODE" : "NORMAL MODE"}</strong><span>WAVELENGTH　{mode === "petrov" ? "700–10000nm" : "500–700nm"}</span><span>RESOLUTION　0.01″</span></aside>
      <aside className="telemetry telemetry-right"><span>OBSERVATORY　TIAN GONG FIVE-E</span><span>DISTANCE　2.41 × 10⁶ km</span></aside>
      <CinematicTransition active={departing} label="APPROACHING EXPLORER VESSEL" onCovered={enterVessel} />
    </main>
  );
}
