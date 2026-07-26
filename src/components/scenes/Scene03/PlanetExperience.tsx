"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { Navigation } from "@/components/ui/Navigation";
import type { UniverseMode } from "@/config/theme";
import { Scene03 } from "./Scene03";

const logs = [
  {
    code: "MISSION LOG · 01",
    title: "Wheeler / 椰子",
    lead: "AI Native Generalist｜AI Product Explorer｜Vibe Coding 爱好者",
    body: ["发掘有趣的 AI，探索 AI、产品和现实问题的交叉点。", "一个原本研究海洋的人类，在 AI 时代开始探索新的未知领域。"],
  },
  {
    code: "ORIGIN · OCEAN SCIENCE",
    title: "从海洋出发",
    lead: "Ocean Science → Artificial Intelligence",
    body: ["曾经，我观察海洋中的风与浪。", "我通过数据、模型和实验理解自然系统。"],
  },
  {
    code: "NEW FRONTIER · AI",
    title: "探索智能时代",
    lead: "Product · Code · Human Curiosity",
    body: ["如今，我开始探索人工智能时代。", "在科学、产品与代码之间寻找新的可能。"],
  },
  {
    code: "PETROV-LINE · COSMIC OBSERVER",
    title: "COSMIC OBSERVER",
    lead: "你好，我是椰子 Wheeler。",
    body: ["一名对宇宙充满好奇的观察者与探索者。", "用代码与数据追逐未知，记录遥远的信号，思考存在的意义。"],
  },
];

export function PlanetExperience() {
  const [mode, setMode] = useState<UniverseMode>("normal");
  const [log, setLog] = useState(0);

  useEffect(() => {
    if (mode === "petrov") return;
    const id = window.setInterval(() => setLog((value) => (value + 1) % 3), 5200);
    return () => window.clearInterval(id);
  }, [mode]);

  const transform = () => {
    setMode("petrov");
    setLog(3);
    gsap.fromTo(".petrov-flash", { opacity: 0 }, { opacity: 0.82, duration: 0.12, repeat: 3, yoyo: true, onComplete: () => gsap.to(".petrov-flash", { opacity: 0, duration: 1.2 }) });
  };

  const item = logs[log];

  return (
    <main className={`experience planet-experience mode-${mode}`}>
      <div className="canvas-layer"><Scene03 mode={mode} /></div>
      <div className="vignette planet-vignette" /><div className="petrov-flash" />
      <Navigation accent={mode === "petrov" ? "red" : "gold"} />
      <div className="chapter-label"><span>03</span> TAU CETI-E · ORBITAL ARCHIVE</div>

      <AnimatePresence mode="wait">
        <motion.section className="mission-log" key={`${mode}-${log}`} initial={{ opacity: 0, y: 20, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0)" }} exit={{ opacity: 0, y: -16, filter: "blur(6px)" }} transition={{ duration: 0.9 }}>
          <p>{item.code}</p>
          <h1>{item.title}</h1>
          <strong>{item.lead}</strong>
          {item.body.map((line) => <span key={line}>{line}</span>)}
        </motion.section>
      </AnimatePresence>

      <div className="log-controls">{logs.map((_, i) => <button key={i} className={i === log ? "active" : ""} onClick={() => setLog(i)} aria-label={`任务记录 ${i + 1}`} />)}</div>
      <button className="transform-cta" onClick={transform} disabled={mode === "petrov"}>{mode === "petrov" ? "PETROV-LINE ACTIVE" : "启动 PETROV-LINE"}</button>
      <aside className="final-telemetry"><strong>{mode === "petrov" ? "INFRARED EVENT DETECTED" : "LIFE-SIGN SPECTRUM STABLE"}</strong><span>TAU CETI-E · 11.9 LY FROM SOL</span><span>ARCHIVE STATUS · RECORDING</span></aside>
      <div className="orbit-scroll" aria-hidden="true"><i>↓</i></div>
    </main>
  );
}
