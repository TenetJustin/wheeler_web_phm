"use client";

import { useEffect, useRef, useState } from "react";

export function BackgroundMusic() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const node = audio.current;
    if (!node) return;
    node.volume = 0.32;
    const start = () => {
      void node.play().then(() => setPlaying(true)).catch(() => undefined);
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
    window.addEventListener("pointerdown", start, { once: true });
    window.addEventListener("keydown", start, { once: true });
    return () => {
      window.removeEventListener("pointerdown", start);
      window.removeEventListener("keydown", start);
    };
  }, []);

  const toggle = () => {
    const node = audio.current;
    if (!node) return;
    if (node.paused) {
      void node.play().then(() => setPlaying(true));
    } else {
      node.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audio} src="/amaze-music.mov" loop preload="metadata" />
      <button className={`music-toggle ${playing ? "is-playing" : ""}`} onClick={toggle} aria-label={playing ? "暂停背景音乐" : "播放背景音乐"}>
        <span className="music-glyph">{playing ? "Ⅱ" : "▶"}</span>
        <span className="music-label">AMAZE</span>
      </button>
    </>
  );
}
