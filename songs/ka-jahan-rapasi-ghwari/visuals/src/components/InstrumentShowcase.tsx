import React, { useMemo } from "react";
import { Img, staticFile } from "remotion";
import { mulberry32 } from "../types";

interface InstrumentShowcaseProps {
  currentTimeSec: number;
  opacity: number;
  scale: number;
  rms: number;
  bass: number;
  beat: number;
  bars: number[];
  strikes: number[];
}

// Uses the user's real uploaded Harmonium + Tabla photo (cropped to 1261x557 RGBA)
// with beat-reactive subtle motion, expanding golden drumhead ripple rings,
// melodic golden shimmer lights along the real keyboard, and floating sparks.
const IMG_W = 1261;
const IMG_H = 557;
const RENDER_W = 820;
const RENDER_H = Math.round((RENDER_W * IMG_H) / IMG_W); // 362px

// Exact pixel-measured centers in the 1261x557 source image
const DAYAN = { cx: 793, cy: 200, rx: 94, ry: 42 };
const BAYAN = { cx: 1074, cy: 152, rx: 128, ry: 55 };

// 9 glowing melodic shimmer nodes positioned directly along the real harmonium keyboard
// (from left edge x=95,y=192 to right edge x=455,y=282)
const KEY_NODES = Array.from({ length: 9 }, (_, i) => {
  const f = i / 8;
  return {
    x: 105 + f * 345,
    y: 192 + f * 90,
    binIdx: 10 + i * 3,
  };
});

export const InstrumentShowcase: React.FC<InstrumentShowcaseProps> = ({
  currentTimeSec,
  opacity,
  scale,
  rms,
  bass,
  beat,
  bars,
  strikes,
}) => {
  // Deterministic floating luminous golden musical sparks
  const sparks = useMemo(() => {
    const r = mulberry32(441199);
    return Array.from({ length: 18 }, () => ({
      x: 80 + r() * 1100,
      baseY: 420 + r() * 80,
      riseSpeed: 28 + r() * 34,
      swayAmp: 14 + r() * 26,
      swayFreq: 1.0 + r() * 1.4,
      phase: r() * Math.PI * 2,
      size: 3.5 + r() * 4.5,
      cycle: 2.8 + r() * 2.4,
    }));
  }, []);

  if (opacity <= 0.01) {
    return null;
  }

  // Subtle tasteful musical bounce / breathing synced to real tabla bass & beat hits
  const hitScale = 1 + bass * 0.014 + beat * 0.016;
  const hitLiftY = -(bass * 2.0 + beat * 2.6);
  const brightLift = 0.94 + rms * 0.12 + beat * 0.06;

  // Recent tabla strikes within last 1.35s -> expanding concentric golden rings on real drumheads
  const activeRipples = strikes
    .filter((st) => currentTimeSec >= st && currentTimeSec - st <= 1.35)
    .slice(-4)
    .map((st, idx) => {
      const age = (currentTimeSec - st) / 1.35;
      const isBayan = idx % 2 === 0;
      const target = isBayan ? BAYAN : DAYAN;
      return {
        cx: target.cx,
        cy: target.cy,
        rx: target.rx * (0.45 + age * 1.45),
        ry: target.ry * (0.45 + age * 1.45),
        alpha: (1 - age) * (1 - age) * 0.85,
        strokeWidth: 3.2 - age * 1.8,
        key: `${st}-${idx}`,
      };
    });

  // Subtle glowing drumhead hit flash on real beats
  const bayanFlash = Math.min(0.65, bass * 0.42 + beat * 0.28);
  const dayanFlash = Math.min(0.62, beat * 0.48 + rms * 0.14);

  return (
    <div
      style={{
        position: "absolute",
        width: RENDER_W + 120,
        height: RENDER_H + 80,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        transform: `scale(${scale})`,
        pointerEvents: "none",
      }}
    >
      {/* Warm soft spotlight aura behind the real instruments (gold -> gold-transparent, zero ring edge!) */}
      <div
        style={{
          position: "absolute",
          width: RENDER_W + 180,
          height: RENDER_H + 140,
          background:
            "radial-gradient(closest-side, rgba(224,174,84,0.22) 0%, rgba(196,138,48,0.08) 52%, rgba(196,138,48,0) 100%)",
          opacity: 0.85 + rms * 0.25,
        }}
      />

      {/* Soft grounded shadow ellipse beneath instruments */}
      <div
        style={{
          position: "absolute",
          bottom: 24,
          width: RENDER_W * 0.88,
          height: 54,
          background:
            "radial-gradient(closest-side, rgba(0,0,0,0.62) 0%, rgba(0,0,0,0.22) 58%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Real Photo + Pixel-Aligned Animated Light Ripples / Key Shimmers / Sparks */}
      <div
        style={{
          position: "relative",
          width: RENDER_W,
          height: RENDER_H,
          transform: `translate3d(0, ${hitLiftY}px, 0) scale(${hitScale})`,
          transformOrigin: "50% 82%",
        }}
      >
        <Img
          src={staticFile("images/instruments.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            display: "block",
            filter: `brightness(${brightLift}) contrast(1.06) drop-shadow(0 18px 28px rgba(0,0,0,0.58)) drop-shadow(0 0 20px rgba(196,138,48,${0.12 + rms * 0.14}))`,
          }}
        />

        {/* Overlay SVG aligned 1:1 with the 1261x557 photo */}
        <svg
          width="100%"
          height="100%"
          viewBox={`0 0 ${IMG_W} ${IMG_H}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            position: "absolute",
            inset: 0,
            overflow: "visible",
          }}
        >
          <defs>
            <radialGradient id="drumFlash" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255,238,196,0.9)" />
              <stop offset="55%" stopColor="rgba(232,186,103,0.35)" />
              <stop offset="100%" stopColor="rgba(232,186,103,0)" />
            </radialGradient>
            <radialGradient id="keySpark" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255,244,212,0.95)" />
              <stop offset="42%" stopColor="rgba(232,186,103,0.48)" />
              <stop offset="100%" stopColor="rgba(232,186,103,0)" />
            </radialGradient>
          </defs>

          {/* Subtle golden flash on real Dayan & Bayan drumheads on beat hits */}
          <ellipse cx={DAYAN.cx} cy={DAYAN.cy} rx={DAYAN.rx * 0.95} ry={DAYAN.ry * 0.95} fill="url(#drumFlash)" opacity={dayanFlash * 0.55} />
          <ellipse cx={BAYAN.cx} cy={BAYAN.cy} rx={BAYAN.rx * 0.95} ry={BAYAN.ry * 0.95} fill="url(#drumFlash)" opacity={bayanFlash * 0.55} />

          {/* Expanding concentric sound-ripple rings radiating off the real tabla heads */}
          {activeRipples.map((rp) => (
            <ellipse
              key={rp.key}
              cx={rp.cx}
              cy={rp.cy}
              rx={rp.rx}
              ry={rp.ry}
              stroke="#FFE6AD"
              strokeWidth={rp.strokeWidth}
              opacity={rp.alpha}
              fill="none"
            />
          ))}

          {/* Melodic golden shimmer pulses dancing along the real harmonium keys */}
          {KEY_NODES.map((kn, i) => {
            const val = (bars[kn.binIdx] ?? 0) / 100;
            if (val < 0.25) return null;
            return (
              <circle
                key={`kn-${i}`}
                cx={kn.x}
                cy={kn.y}
                r={14 + val * 26}
                fill="url(#keySpark)"
                opacity={(val - 0.20) * 0.72}
              />
            );
          })}

          {/* Floating luminous golden musical sparks rising gently from the instruments */}
          {sparks.map((sp, i) => {
            const p = ((currentTimeSec + sp.phase) % sp.cycle) / sp.cycle;
            const sy = sp.baseY - p * 360;
            const sx = sp.x + Math.sin(currentTimeSec * sp.swayFreq + sp.phase) * sp.swayAmp;
            const sa = Math.sin(p * Math.PI) * (0.35 + rms * 0.45);
            return (
              <circle
                key={`spk-${i}`}
                cx={sx}
                cy={sy}
                r={sp.size * (0.7 + 0.5 * (1 - p))}
                fill={i % 2 === 0 ? "#FFE8B6" : "#E8BA67"}
                opacity={sa}
              />
            );
          })}
        </svg>
      </div>
    </div>
  );
};
