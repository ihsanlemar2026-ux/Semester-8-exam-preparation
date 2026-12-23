import React from "react";
import { formatTime, PALETTE } from "../types";

interface AudioVisualizerProps {
  bars: number[];
  peaks: number[];
  currentTimeSec: number;
  durationSec: number;
}

// Modern Option 1: Dual-Mirror Symmetrical 48-Band Spectrum with Floating Peak-Hold Caps
export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  bars,
  peaks,
  currentTimeSec,
  durationSec,
}) => {
  const pct = Math.min(100, Math.max(0, (currentTimeSec / Math.max(0.01, durationSec)) * 100));

  // Build symmetrical center-weighted display: left side (high->low) + right side (low->high)
  // Takes 24 paired bands from our 48-band FFT (averaging adjacent pairs for silky balance) -> 48 visual bars!
  const half = 24;
  const pairedVals: number[] = [];
  const pairedPeaks: number[] = [];
  for (let i = 0; i < half; i++) {
    const a = i * 2;
    const b = Math.min(bars.length - 1, a + 1);
    pairedVals.push(((bars[a] ?? 0) + (bars[b] ?? 0)) * 0.5 / 100);
    pairedPeaks.push(Math.max(peaks[a] ?? 0, peaks[b] ?? 0) / 100);
  }

  // Left half reversed (high -> low), right half forward (low -> high)
  const displayVals = [...pairedVals.slice().reverse(), ...pairedVals];
  const displayPeaks = [...pairedPeaks.slice().reverse(), ...pairedPeaks];

  const maxUp = 58;
  const maxDown = 26;

  return (
    <div
      style={{
        position: "absolute",
        left: 92,
        bottom: 54,
        width: 1080,
        zIndex: 16,
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      {/* Dual-Mirror Symmetrical Modern Spectrum */}
      <div
        style={{
          position: "relative",
          height: maxUp + maxDown + 18,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Whisper-thin glowing center baseline */}
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 24,
            top: maxUp + 9,
            height: 1.5,
            background:
              "linear-gradient(90deg, rgba(232,186,103,0) 0%, rgba(232,186,103,0.45) 18%, rgba(255,235,190,0.88) 50%, rgba(232,186,103,0.45) 82%, rgba(232,186,103,0) 100%)",
            boxShadow: "0 0 14px rgba(232,186,103,0.42)",
          }}
        />

        {/* 48 sleek mirrored bars + floating gravity-decay peak caps */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 7,
            height: "100%",
          }}
        >
          {displayVals.map((val, i) => {
            const pk = Math.max(val, displayPeaks[i] ?? 0);
            const distCenter = Math.abs(i - (displayVals.length - 1) / 2) / ((displayVals.length - 1) / 2);
            // Smooth sculptural taper at outer edges
            const edgeFade = Math.max(0.18, 1 - Math.pow(distCenter, 1.8) * 0.78);
            const archBoost = 0.68 + (1 - distCenter * 0.45) * 0.42;

            const upH = Math.max(3, Math.round(val * maxUp * archBoost));
            const downH = Math.max(2, Math.round(val * maxDown * archBoost));
            const peakY = Math.max(upH + 3, Math.round(pk * maxUp * archBoost) + 4);

            return (
              <div
                key={i}
                style={{
                  position: "relative",
                  width: 5,
                  height: maxUp + maxDown + 18,
                  opacity: edgeFade,
                }}
              >
                {/* Floating Luminous Peak-Hold Cap */}
                <div
                  style={{
                    position: "absolute",
                    bottom: maxDown + 9 + peakY,
                    left: 0,
                    width: 5,
                    height: 3.5,
                    borderRadius: 999,
                    backgroundColor: "#FFF6DF",
                    opacity: pk > 0.08 ? 0.92 : 0.25,
                    boxShadow: pk > 0.3 ? "0 0 8px rgba(255,236,188,0.85)" : "none",
                  }}
                />

                {/* Upper Primary Bar (Antique Gold -> Bright Ivory Tip) */}
                <div
                  style={{
                    position: "absolute",
                    bottom: maxDown + 9,
                    left: 0,
                    width: 5,
                    height: upH,
                    borderRadius: "4px 4px 1px 1px",
                    background:
                      val > 0.55
                        ? "linear-gradient(180deg, #FFFFFF 0%, #FFE6AD 28%, #E8BA67 65%, #C48A30 100%)"
                        : "linear-gradient(180deg, #FFE6AD 0%, #E8BA67 52%, #B57B24 100%)",
                    boxShadow: val > 0.38 ? `0 0 10px rgba(232,186,103,${val * 0.55})` : "none",
                  }}
                />

                {/* Lower Translucent Mirror Reflection */}
                <div
                  style={{
                    position: "absolute",
                    top: maxUp + 10,
                    left: 0,
                    width: 5,
                    height: downH,
                    borderRadius: "1px 1px 4px 4px",
                    background:
                      "linear-gradient(180deg, rgba(232,186,103,0.48) 0%, rgba(196,138,48,0.12) 78%, rgba(196,138,48,0) 100%)",
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Whisper-thin playback progress bar + timestamps */}
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <span
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontVariantNumeric: "tabular-nums",
            fontSize: 20,
            color: "rgba(247,242,231,0.78)",
            minWidth: 58,
            textAlign: "left",
          }}
        >
          {formatTime(currentTimeSec)}
        </span>

        <div
          style={{
            position: "relative",
            flex: 1,
            height: 3.5,
            borderRadius: 999,
            backgroundColor: "rgba(247,242,231,0.16)",
          }}
        >
          <div
            style={{
              width: `${pct}%`,
              height: "100%",
              borderRadius: 999,
              background: `linear-gradient(90deg, ${PALETTE.gold} 0%, ${PALETTE.goldBright} 100%)`,
              boxShadow: "0 0 10px rgba(232,186,103,0.65)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: `${pct}%`,
              top: "50%",
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: PALETTE.goldSoft,
              transform: "translate(-50%, -50%)",
              boxShadow: "0 0 12px rgba(255,230,173,0.95)",
            }}
          />
        </div>

        <span
          style={{
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontVariantNumeric: "tabular-nums",
            fontSize: 20,
            color: "rgba(247,242,231,0.58)",
            minWidth: 58,
            textAlign: "right",
          }}
        >
          {formatTime(durationSec)}
        </span>
      </div>
    </div>
  );
};
