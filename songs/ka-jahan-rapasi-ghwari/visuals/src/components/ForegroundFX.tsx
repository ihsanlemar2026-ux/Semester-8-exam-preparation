import React, { useMemo } from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { mulberry32 } from "../types";

interface ForegroundFXProps {
  rms: number;
}

export const ForegroundFX: React.FC<ForegroundFXProps> = ({ rms }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const t = frame / 30;

  // Sparse soft foreground out-of-focus dust motes (pure radial gradient — zero blur pass!)
  const fgDust = useMemo(() => {
    const r = mulberry32(991733);
    return Array.from({ length: 10 }, () => ({
      x: r() * width,
      y: r() * height,
      size: 26 + r() * 34,
      speedY: 22 + r() * 24,
      swayAmp: 24 + r() * 34,
      swayFreq: 0.22 + r() * 0.2,
      phase: r() * Math.PI * 2,
      opacity: 0.05 + r() * 0.06,
    }));
  }, [width, height]);

  // Subtle tile shift per frame so film grain feels authentically alive with zero SVG cost!
  const gx = (frame * 53) % 256;
  const gy = (frame * 97) % 256;

  return (
    <>
      {/* Out-of-focus foreground dust motes */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {fgDust.map((p, idx) => {
          const yPos = ((p.y - t * p.speedY) % (height + 120) + (height + 120)) % (height + 120) - 60;
          const xPos = p.x + Math.sin(t * p.swayFreq + p.phase) * p.swayAmp;
          return (
            <div
              key={`fg-${idx}`}
              style={{
                position: "absolute",
                left: xPos,
                top: yPos,
                width: p.size,
                height: p.size,
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(242,202,126,0.85) 0%, rgba(242,202,126,0.22) 38%, rgba(242,202,126,0) 72%)",
                opacity: p.opacity * (0.9 + rms * 0.35),
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* Soft cinematic edge vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 84% 82% at 50% 48%, rgba(0,0,0,0) 48%, rgba(2,8,16,0.52) 100%)",
        }}
      />

      {/* Pre-baked tileable monochrome film grain (fast & eliminates gradient banding!) */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          opacity: 0.045,
          backgroundImage: `url(${staticFile("images/grain.png")})`,
          backgroundRepeat: "repeat",
          backgroundPosition: `${gx}px ${gy}px`,
        }}
      />
    </>
  );
};
