import React from "react";
import { Img, staticFile } from "remotion";
import { FONTS } from "../loadFonts";
import { PALETTE } from "../types";

// Completely static top-right white-backed logo badge
export const LogoBadge: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        top: 38,
        right: 52,
        zIndex: 20,
      }}
    >
      <div
        style={{
          backgroundColor: PALETTE.white,
          borderRadius: 16,
          padding: "11px 18px",
          boxShadow:
            "0 12px 34px rgba(0,0,0,0.42), 0 0 0 1.5px rgba(196,138,48,0.45), 0 0 22px rgba(196,138,48,0.14)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Img
          src={staticFile("images/logo.png")}
          style={{
            width: 196,
            height: "auto",
            display: "block",
            objectFit: "contain",
          }}
        />
      </div>
    </div>
  );
};

// Completely static singer portrait & artist credit pill (zero motion, zero breathing, zero glow pulse)
export const SingerPortrait: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        right: 36,
        bottom: 0,
        width: 720,
        height: 820,
        pointerEvents: "none",
        zIndex: 12,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
      }}
    >
      {/* Static soft golden rim halo behind left shoulder (pure gold-transparent gradient, zero ring edge) */}
      <div
        style={{
          position: "absolute",
          left: 40,
          bottom: 90,
          width: 620,
          height: 660,
          background:
            "radial-gradient(closest-side at 42% 48%, rgba(232,186,103,0.26) 0%, rgba(196,138,48,0.10) 44%, rgba(196,138,48,0) 100%)",
        }}
      />

      {/* Completely static portrait cutout (natural gaze pointing LEFT toward title & lyrics) */}
      <div
        style={{
          position: "relative",
          width: 680,
          height: 680,
          marginBottom: -12,
        }}
      >
        <Img
          src={staticFile("images/singer.png")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "contain",
            objectPosition: "50% 100%",
            filter:
              "drop-shadow(-12px 4px 24px rgba(196,138,48,0.14)) drop-shadow(0 18px 40px rgba(0,0,0,0.58)) brightness(0.96) contrast(1.04)",
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%)",
          }}
        />
      </div>

      {/* Static Artist Credit Pill directly beneath the singer */}
      <div
        dir="rtl"
        style={{
          position: "absolute",
          bottom: 58,
          right: 72,
          left: 72,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONTS.credit,
            fontWeight: 700,
            fontSize: 30,
            lineHeight: 1.3,
            color: PALETTE.ivory,
            background:
              "linear-gradient(90deg, rgba(6,22,38,0.84) 0%, rgba(10,30,52,0.92) 50%, rgba(6,22,38,0.84) 100%)",
            padding: "10px 30px 12px 30px",
            borderRadius: 999,
            border: "1px solid rgba(196,138,48,0.55)",
            boxShadow:
              "0 10px 26px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,232,184,0.18)",
            textShadow: "0 2px 10px rgba(0,0,0,0.65)",
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ color: PALETTE.goldBright }}>سندرغاړی:</span>{" "}
          <span>حکیم جان فریادي</span>
        </div>
      </div>
    </div>
  );
};
