"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Navigation } from "@/components/ui/Navigation";
import { CinematicTransition } from "@/components/ui/CinematicTransition";
import { animationConfig } from "@/config/animation";
import { Scene02 } from "./Scene02";

const scans = [
  {
    code: "IDENTITY / 01",
    leftTitle: "Wheeler Li / 椰子",
    leftItems: ["AI native generalist", "Vibe Coding 爱好者", "Ocean Science → AI"],
    center: ["一个研究海洋的人类，", "正在用 AI 与代码探索新的未知领域。"],
    rightTitle: "保持好奇",
    rightItems: ["从问题出发", "快速构建与验证"],
    footer: "与 AI 一起，把想法变成可体验的产品",
  },
  {
    code: "MISSION / 02",
    leftTitle: "发掘有趣的 AI",
    leftItems: ["寻找值得被创造的产品", "观察人与技术的新关系"],
    center: ["从 Ocean Science 出发，", "在产品、现实问题与 AI 之间寻找交叉点。"],
    rightTitle: "探索 AI 产品",
    rightItems: ["现实问题的交叉点", "从洞察走向原型"],
    footer: "让想法成为可被体验的未来",
  },
  {
    code: "TOOLS / 03",
    leftTitle: "AI 工作台",
    leftItems: ["Codex｜ChatGPT", "Prompt Engineering｜结构化 AI 输出", "Vibe Coding｜快速构建与验证"],
    center: ["工具不是终点，", "它们是通往未知世界的航行系统。"],
    rightTitle: "持续学习",
    rightItems: ["English for global exploration", "CET-6｜IELTS 7.0"],
    links: [
      { label: "OriginSphere ↗", href: "https://tenetjustin.github.io/originsphere/" },
      { label: "Experjectory ↗", href: "https://experjectory.top" },
    ],
    footer: "用工具放大好奇心与创造力",
  },
  {
    code: "EXPERIENCE / 04",
    leftTitle: "现场推进者",
    leftItems: ["校棒球队队长｜从 0 到 1 组建团队", "学生会外联｜合作沟通与活动执行", "现场协调与问题推进"],
    center: ["把模糊的问题拆成可执行的下一步，", "在真实现场推进协作、验证与交付。"],
    rightTitle: "跨学科实践",
    rightItems: ["入境旅行服务需求验证", "海洋与气象数据分析", "Python · MATLAB · NetCDF · ERA5"],
    footer: "从海洋科学出发，在现实问题中持续构建",
  },
  {
    code: "EDUCATION / 05",
    leftTitle: "上海海洋大学",
    leftItems: ["本科｜2024.09 – 2028.06（预计）", "海洋科学类 · 物理海洋", "CET-6｜IELTS 7.0"],
    center: ["从海洋中的风与浪出发，", "用数据、模型和实验理解自然系统。"],
    rightTitle: "可到现场",
    rightItems: ["跨学科沟通与英文资料检索", "cv.ha7ch.com/seacoconut"],
    footer: "Ocean Science → Artificial Intelligence",
  },
  {
    code: "PROJECTS / 06",
    leftTitle: "Experjectory",
    leftItems: ["AI 求职与经历匹配产品", "经历资产库｜JD 解析｜证据匹配", "真实性等级 L1–L6 与可解释推荐"],
    center: ["从需求分析、数据结构到前后端开发，", "独立把模糊概念推进为可注册的线上 MVP。"],
    rightTitle: "OriginSphere",
    rightItems: ["AI 创作资产与过程溯源平台", "记录模型、素材、版本与参与者", "围绕真实访谈收敛 MVP 范围"],
    links: [
      { label: "Experjectory ↗", href: "https://experjectory.top" },
      { label: "OriginSphere ↗", href: "https://tenetjustin.github.io/originsphere/" },
    ],
    footer: "寻找值得被创造的产品",
  },
  {
    code: "SKILLS / 07",
    leftTitle: "AI 产品与快速开发",
    leftItems: ["Prompt Engineering｜结构化 AI 输出", "AI 辅助开发｜Vibe Coding｜MVP 构建", "React｜TanStack Start｜Node.js｜Supabase"],
    center: ["把复杂任务拆成获取、清洗、计算、", "验证与输出，持续迭代到可被体验。"],
    rightTitle: "开发与数据",
    rightItems: ["Python｜MATLAB｜NetCDF｜ERA5", "Git / GitHub｜Vercel", "用户访谈｜需求分析｜流程梳理"],
    footer: "用工具放大好奇心与创造力",
  },
];

export function VesselExperience() {
  const [scan, setScan] = useState(0);
  const [departing, setDeparting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const id = window.setInterval(() => setScan((value) => (value + 1) % scans.length), animationConfig.narrativeInterval);
    return () => window.clearInterval(id);
  }, []);

  const enterOrbit = useCallback(() => router.push("/tau-ceti-e"), [router]);
  const item = scans[scan];

  return (
    <main className={`experience vessel-experience vessel-stage-${scan + 1}`}>
      <div className="canvas-layer"><Scene02 /></div>
      <div className="vignette vessel-vignette" />
      <Navigation />
      <div className="chapter-label"><span>02</span> EXPLORER VESSEL · INTERNAL PASSAGE</div>

      <AnimatePresence mode="wait">
        <motion.div className="vessel-narrative" key={scan} initial={{ opacity: 0, filter: "blur(10px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} exit={{ opacity: 0, filter: "blur(8px)" }} transition={{ duration: 0.75 }}>
          <section className="vessel-panel vessel-panel-left">
            <p>{item.code}</p>
            <h1>{item.leftTitle}</h1>
            {item.leftItems.map((line) => <span key={line}>{line}</span>)}
          </section>

          <section className="vessel-center-copy">
            {item.center.map((line) => <strong key={line}>{line}</strong>)}
          </section>

          <aside className="vessel-panel vessel-panel-right">
            <p>ROCKY // GUIDE SIGNAL</p>
            <div className="signal-orbit"><i /></div>
            <h2>{item.rightTitle}</h2>
            {item.rightItems.map((line) => <span key={line}>{line}</span>)}
            {item.links?.map((link) => <a className="vessel-project-link" key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}</a>)}
            <small>{item.footer}</small>
          </aside>
        </motion.div>
      </AnimatePresence>

      <div className="scene-progress">{scans.map((_, i) => <button key={i} className={i === scan ? "active" : ""} onClick={() => setScan(i)} aria-label={`叙事阶段 ${i + 1}`} />)}</div>
      <button className="continue-cta" onClick={() => setDeparting(true)}>前往飞船出口 <span>→</span></button>
      <p className="subtitle">Rocky 正在继续介绍 Wheeler...</p>
      <CinematicTransition active={departing} label="AIRLOCK OPEN · LEAVING MOTHERSHIP" onCovered={enterOrbit} />
    </main>
  );
}
