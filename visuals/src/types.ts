export interface LyricCue {
  index: number;
  start: number;
  end: number;
  duration: number;
  section: string;
  role: "lead" | "chorus";
  text: string;
  note?: string;
}

export interface AudioEnvelope {
  fps: number;
  durationSec: number;
  totalFrames: number;
  nBars: number;
  rms: number[];
  bass: number[];
  voc: number[];
  high: number[];
  beat: number[];
  bars: number[][];
  peaks: number[][];
  strikes: number[];
}

// Deterministic seeded PRNG (no Math.random flicker between frames)
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

export const PALETTE = {
  navyDeep: "#04111E",
  navyBase: "#061828",
  navyMid: "#0E233A",
  gold: "#C48A30",
  goldBright: "#E8BA67",
  goldSoft: "#FFE6AD",
  ivory: "#F7F2E7",
  muted: "#C4BEB2",
  white: "#FFFFFF",
} as const;
