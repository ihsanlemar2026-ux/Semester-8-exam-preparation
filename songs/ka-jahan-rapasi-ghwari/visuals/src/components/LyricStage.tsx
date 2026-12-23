import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../loadFonts";
import { LyricCue, PALETTE } from "../types";
import { InstrumentShowcase } from "./InstrumentShowcase";

interface LyricStageProps {
  cues: LyricCue[];
  currentTimeSec: number;
  voc: number;
  rms: number;
  bass: number;
  beat: number;
  bars: number[];
  strikes: number[];
}

export const LyricStage: React.FC<LyricStageProps> = ({
  cues,
  currentTimeSec,
  voc,
  rms,
  bass,
  beat,
  bars,
  strikes,
}) => {
  const frame = useCurrentFrame();
  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const titleY = interpolate(frame, [0, 24], [-14, 0], { extrapolateRight: "clamp" });

  // Locate active cue and upcoming cue
  const activeIdx = cues.findIndex((c) => currentTimeSec >= c.start && currentTimeSec < c.end);
  const activeCue = activeIdx >= 0 ? cues[activeIdx] : null;
  const nextCue =
    activeIdx >= 0 && activeIdx + 1 < cues.length
      ? cues[activeIdx + 1]
      : cues.find((c) => c.start > currentTimeSec) ?? null;

  // Previous cue (for smooth instrumental entrance fade after singing ends!)
  const prevCue =
    activeCue === null
      ? [...cues].reverse().find((c) => c.end <= currentTimeSec) ?? null
      : null;

  const isChorus = activeCue?.role === "chorus";

  // Show subtle preview of upcoming line only when gap is short AND it's a new/different line
  const showNextPreview =
    nextCue !== null &&
    (!activeCue || nextCue.text !== activeCue.text) &&
    (activeCue
      ? nextCue.start - activeCue.end <= 3.5
      : nextCue.start - currentTimeSec <= 3.2);

  // Smooth lyric entrance / hold / exit envelope
  let cueOpacity = 0;
  let cueY = 0;
  let cueBlur = 0;
  let cueScale = 1;

  if (activeCue) {
    const elapsed = currentTimeSec - activeCue.start;
    const remaining = activeCue.end - currentTimeSec;
    const isVeryFirst = activeCue.index === 1;
    const inDur = isVeryFirst ? 0.12 : 0.42;
    const outDur = 0.34;

    const fadeIn = interpolate(elapsed, [0, inDur], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const fadeOut = interpolate(remaining, [0, outDur], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const easeIn = 1 - Math.pow(1 - fadeIn, 3);
    cueOpacity = Math.min(fadeIn, fadeOut);
    cueY = isVeryFirst
      ? interpolate(remaining, [0, outDur], [-10, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : (1 - easeIn) * 16 + (1 - fadeOut) * -10;
    cueBlur = isVeryFirst ? 0 : (1 - easeIn) * 3.8;
    cueScale = 1 + voc * 0.014 + (isChorus ? 0.018 : 0);
  }

  // Next line subtle preview opacity
  let nextOpacity = 0;
  if (showNextPreview && nextCue) {
    if (activeCue) {
      const elapsed = currentTimeSec - activeCue.start;
      nextOpacity = interpolate(elapsed, [0.35, 1.0], [0, 0.36], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    } else {
      const toStart = nextCue.start - currentTimeSec;
      nextOpacity = interpolate(toStart, [0.2, 3.2], [0.48, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
    }
  }

  // Smooth fade-in / fade-out envelope for animated Harmonium + Tabla during instrumental breaks
  let instOpacity = 0;
  let instScale = 0.94;
  if (!activeCue) {
    const sinceEnd = prevCue ? currentTimeSec - prevCue.end : 10;
    const toNext = nextCue ? nextCue.start - currentTimeSec : 10;
    // Only show instruments in genuine instrumental breaks (>= 3.5s gap)
    const gapTotal = prevCue && nextCue ? nextCue.start - prevCue.end : 10;
    if (gapTotal >= 3.5) {
      const inO = interpolate(sinceEnd, [0.05, 0.65], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      const outO = interpolate(toNext, [0.35, 1.05], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      instOpacity = Math.min(inO, outO);
      instScale = 0.94 + 0.06 * (1 - Math.pow(1 - inO, 3));
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 92,
        top: 108,
        width: 1080,
        height: 760,
        zIndex: 14,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
      }}
    >
      {/* Large Ornate Song Title (Bahij Zar Bold) */}
      <div
        dir="rtl"
        style={{
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textAlign: "center",
          marginTop: 22,
        }}
      >
        <h1
          style={{
            margin: 0,
            fontFamily: FONTS.title,
            fontWeight: 700,
            fontSize: 82,
            lineHeight: 1.38,
            background: "linear-gradient(180deg, #FFF5DD 0%, #E8BA67 62%, #C48A30 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: `drop-shadow(0 6px 24px rgba(196,138,48,${0.28 + rms * 0.14})) drop-shadow(0 2px 4px rgba(0,0,0,0.6))`,
            padding: "4px 12px",
          }}
        >
          که جهان راپسې غواړې
        </h1>

        {/* Ornamental Antique-Gold Divider */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            marginTop: 8,
          }}
        >
          <div
            style={{
              width: 190,
              height: 1.5,
              background: "linear-gradient(90deg, rgba(196,138,48,0) 0%, rgba(232,186,103,0.85) 100%)",
            }}
          />
          <div
            style={{
              width: 10,
              height: 10,
              transform: "rotate(45deg)",
              backgroundColor: PALETTE.goldBright,
              boxShadow: "0 0 14px rgba(232,186,103,0.9)",
            }}
          />
          <div
            style={{
              width: 190,
              height: 1.5,
              background: "linear-gradient(90deg, rgba(232,186,103,0.85) 0%, rgba(196,138,48,0) 100%)",
            }}
          />
        </div>
      </div>

      {/* Synchronized Lyric / Animated Instrument Stage (Center-Left Focal Zone) */}
      <div
        dir="rtl"
        style={{
          marginTop: 94,
          width: "100%",
          height: 330,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Active Sung Line (Bahij Nazanin Bold) */}
        {activeCue && (
          <div
            style={{
              opacity: cueOpacity,
              transform: `translate3d(0, ${cueY}px, 0) scale(${cueScale})`,
              filter: cueBlur > 0.15 ? `blur(${cueBlur}px)` : "none",
              textAlign: "center",
              padding: "16px 28px",
              borderRadius: 20,
              background: isChorus
                ? "radial-gradient(closest-side, rgba(196,138,48,0.14) 0%, rgba(196,138,48,0) 100%)"
                : "radial-gradient(closest-side, rgba(255,235,190,0.06) 0%, rgba(255,235,190,0) 100%)",
              maxWidth: "100%",
            }}
          >
            <div
              style={{
                fontFamily: FONTS.lyric,
                fontWeight: 700,
                fontSize: 60,
                lineHeight: 1.55,
                color: isChorus ? PALETTE.goldSoft : PALETTE.ivory,
                textShadow: isChorus
                  ? `0 4px 26px rgba(232,186,103,${0.48 + voc * 0.25}), 0 2px 10px rgba(0,0,0,0.85)`
                  : `0 4px 20px rgba(196,138,48,${0.20 + voc * 0.22}), 0 3px 12px rgba(0,0,0,0.85)`,
                whiteSpace: "normal",
              }}
            >
              {activeCue.text}
            </div>
          </div>
        )}

        {/* Animated Harmonium + Tabla Duo during Instrumental Interludes & Outro */}
        <InstrumentShowcase
          currentTimeSec={currentTimeSec}
          opacity={instOpacity}
          scale={instScale}
          rms={rms}
          bass={bass}
          beat={beat}
          bars={bars}
          strikes={strikes}
        />

        {/* Subtle Upcoming Next-Line Preview (hidden during long instrumentals!) */}
        {activeCue && (
          <div
            style={{
              marginTop: 22,
              height: 54,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {showNextPreview && nextCue && (
              <div
                style={{
                  opacity: nextOpacity,
                  fontFamily: FONTS.lyric,
                  fontWeight: 400,
                  fontSize: 36,
                  lineHeight: 1.45,
                  color: PALETTE.muted,
                  textShadow: "0 2px 10px rgba(0,0,0,0.65)",
                  textAlign: "center",
                }}
              >
                {nextCue.text}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
