import React, { useMemo } from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { mulberry32, PALETTE } from "../types";

interface AtmosphereProps {
  rms: number;
  bass: number;
  beat: number;
  voc: number;
  isChorus: boolean;
}

interface DustParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  blur: number;
  warmth: number;
}

interface Star {
  x: number;
  y: number;
  size: number;
  twinkleSpeed: number;
  phase: number;
  baseOpacity: number;
}

export const Atmosphere: React.FC<AtmosphereProps> = ({ rms, bass, beat, voc, isChorus }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, width, height } = useVideoConfig();
  const t = frame / 30;
  const progress = frame / Math.max(1, durationInFrames - 1);

  // Deterministic dust layers + twinkling stars
  const { backBokeh, midDust, stars } = useMemo(() => {
    const r1 = mulberry32(104729);
    const r2 = mulberry32(224737);
    const r3 = mulberry32(350377);

    const bBokeh: DustParticle[] = Array.from({ length: 18 }, () => ({
      x: r1() * width,
      y: r1() * height,
      size: 18 + r1() * 38,
      speedY: 5 + r1() * 9,
      swayAmp: 16 + r1() * 24,
      swayFreq: 0.14 + r1() * 0.16,
      phase: r1() * Math.PI * 2,
      opacity: 0.045 + r1() * 0.065,
      blur: 8 + r1() * 14,
      warmth: r1(),
    }));

    const mDust: DustParticle[] = Array.from({ length: 58 }, () => ({
      x: r2() * width,
      y: r2() * height,
      size: 2.8 + r2() * 5.6,
      speedY: 11 + r2() * 19,
      swayAmp: 10 + r2() * 20,
      swayFreq: 0.25 + r2() * 0.42,
      phase: r2() * Math.PI * 2,
      opacity: 0.30 + r2() * 0.52,
      blur: r2() > 0.72 ? 2.2 : 0.6,
      warmth: r2(),
    }));

    const st: Star[] = Array.from({ length: 42 }, () => ({
      x: r3() * width,
      y: r3() * height * 0.62,
      size: 1.4 + r3() * 2.2,
      twinkleSpeed: 0.8 + r3() * 1.9,
      phase: r3() * Math.PI * 2,
      baseOpacity: 0.25 + r3() * 0.55,
    }));

    return { backBokeh: bBokeh, midDust: mDust, stars: st };
  }, [width, height]);

  // Ultra-slow Ken Burns drift + gentle beat breathing (dignified, never jarring!)
  const kenBurnsScale = interpolate(progress, [0, 1], [1.02, 1.095]);
  const kenBurnsX = interpolate(progress, [0, 1], [-12, 14]);
  const beatBreath = 1 + bass * 0.011 + beat * 0.009;
  const totalBgScale = kenBurnsScale * beatBreath;

  // Dynamic chorus warmth & light-ray breath
  const chorusLift = isChorus ? 0.055 : 0;
  const rayOpacity1 = 0.105 + rms * 0.065 + chorusLift;
  const rayOpacity2 = 0.065 + voc * 0.05 + chorusLift * 0.75;
  const rayShiftX = Math.sin(t * 0.11) * 35;

  // Subtle aura behind the singer portrait (right side) & behind lyrics (left side)
  const singerAuraOpacity = 0.34 + bass * 0.14 + beat * 0.09 + chorusLift;
  const lyricAuraOpacity = 0.18 + voc * 0.10 + chorusLift;

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.navyDeep, overflow: "hidden" }}>
      {/* Layer 1: Midnight-navy deep animated gradient base */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 85% 75% at 32% 66%, #132A43 0%, ${PALETTE.navyBase} 52%, ${PALETTE.navyDeep} 100%)`,
        }}
      />

      {/* Layer 2: Pre-blurred twilight mountain & starry sky backdrop (zero per-frame CSS blur!) */}
      <AbsoluteFill
        style={{
          opacity: 0.56 + rms * 0.08,
          transform: `translate3d(${kenBurnsX}px, 0px, 0) scale(${totalBgScale})`,
          transformOrigin: "50% 60%",
        }}
      >
        <Img
          src={staticFile("images/bg_twilight_blurred.png")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </AbsoluteFill>

      {/* Dark readability veil so foreground gold/ivory typography keeps > 8:1 contrast */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(100deg, rgba(4,16,29,0.72) 0%, rgba(5,19,34,0.52) 48%, rgba(5,18,32,0.58) 100%)",
        }}
      />

      {/* Layer 3: Soft diagonal volumetric amber light rays (pure gradient, zero blur pass!) */}
      <div
        style={{
          position: "absolute",
          top: "-28%",
          left: `${8 + rayShiftX * 0.06}%`,
          width: "36%",
          height: "155%",
          transform: "rotate(-24deg)",
          background:
            "linear-gradient(90deg, rgba(232,186,103,0) 0%, rgba(232,186,103,0.16) 28%, rgba(232,186,103,0.52) 50%, rgba(196,138,48,0.18) 72%, rgba(196,138,48,0) 100%)",
          opacity: rayOpacity1,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "-22%",
          left: `${36 - rayShiftX * 0.04}%`,
          width: "26%",
          height: "145%",
          transform: "rotate(-18deg)",
          background:
            "linear-gradient(90deg, rgba(245,222,179,0) 0%, rgba(232,186,103,0.14) 26%, rgba(232,186,103,0.44) 50%, rgba(245,222,179,0.14) 74%, rgba(245,222,179,0) 100%)",
          opacity: rayOpacity2,
          pointerEvents: "none",
        }}
      />

      {/* Layer 4a: Subtle twinkling distant stars */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {stars.map((s, idx) => {
          const twinkle = 0.45 + 0.55 * Math.sin(t * s.twinkleSpeed + s.phase);
          return (
            <div
              key={`st-${idx}`}
              style={{
                position: "absolute",
                left: s.x,
                top: s.y,
                width: s.size * 2.2,
                height: s.size * 2.2,
                borderRadius: "50%",
                background:
                  idx % 3 === 0
                    ? "radial-gradient(circle, rgba(255,233,188,1) 0%, rgba(255,233,188,0.35) 45%, rgba(255,233,188,0) 75%)"
                    : "radial-gradient(circle, rgba(245,247,250,1) 0%, rgba(245,247,250,0.35) 45%, rgba(245,247,250,0) 75%)",
                opacity: s.baseOpacity * twinkle,
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* Layer 4b: Far-field soft warm bokeh orbs (pure radial gradient — zero blur pass!) */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {backBokeh.map((p, idx) => {
          const yPos = ((p.y - t * p.speedY) % (height + 140) + (height + 140)) % (height + 140) - 70;
          const xPos = p.x + Math.sin(t * p.swayFreq + p.phase) * p.swayAmp;
          const col = p.warmth > 0.35 ? "232,182,94" : "120,162,210";
          const sz = p.size * 1.45;
          return (
            <div
              key={`bk-${idx}`}
              style={{
                position: "absolute",
                left: xPos,
                top: yPos,
                width: sz,
                height: sz,
                borderRadius: "50%",
                background: `radial-gradient(circle, rgba(${col},0.85) 0%, rgba(${col},0.28) 38%, rgba(${col},0) 72%)`,
                opacity: p.opacity * (0.9 + rms * 0.45 + chorusLift * 2.4),
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* Layer 5: Mid-field glowing warm-gold stardust motes (pure radial gradient — fast!) */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {midDust.map((p, idx) => {
          const speedBoost = 1 + rms * 0.25;
          const yPos = ((p.y - t * p.speedY * speedBoost) % (height + 40) + (height + 40)) % (height + 40) - 20;
          const xPos = p.x + Math.sin(t * p.swayFreq + p.phase) * p.swayAmp;
          const pulse = 0.65 + 0.35 * Math.sin(t * 1.4 + p.phase);
          const col = p.warmth > 0.2 ? "244,204,126" : "247,242,231";
          const sz = p.size * 2.6;
          return (
            <div
              key={`md-${idx}`}
              style={{
                position: "absolute",
                left: xPos,
                top: yPos,
                width: sz,
                height: sz,
                borderRadius: "50%",
                background: `radial-gradient(circle, rgba(${col},1) 0%, rgba(${col},0.55) 28%, rgba(${col},0) 72%)`,
                opacity: p.opacity * pulse * (0.85 + voc * 0.35),
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* Layer 6: Beat-reactive radial warm halos behind singer (right) & lyric stage (left) */}
      <div
        style={{
          position: "absolute",
          right: "0%",
          bottom: "4%",
          width: 860,
          height: 860,
          background:
            "radial-gradient(closest-side, rgba(196,138,48,0.38) 0%, rgba(196,138,48,0.12) 45%, rgba(196,138,48,0) 100%)",
          opacity: singerAuraOpacity,
          transform: `scale(${1 + beat * 0.08 + bass * 0.05})`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: "6%",
          top: "26%",
          width: 980,
          height: 580,
          background:
            "radial-gradient(closest-side, rgba(196,138,48,0.24) 0%, rgba(196,138,48,0.06) 52%, rgba(196,138,48,0) 100%)",
          opacity: lyricAuraOpacity,
          transform: `scale(${1 + voc * 0.06})`,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
