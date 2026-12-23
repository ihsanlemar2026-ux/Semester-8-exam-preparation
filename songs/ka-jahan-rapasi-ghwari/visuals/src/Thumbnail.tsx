import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { ensureFontsLoaded, FONTS } from "./loadFonts";
import { PALETTE } from "./types";

// 1920x1080 YouTube Thumbnail master (scaled to 1280x720 JPG for upload)
// Combines the cinematic AI-generated base artwork with exact Bahij Pashto RTL typography
// and the standardized white-background logo badge (shared/branding/logo-badge.png).
export const YouTubeThumbnail: React.FC = () => {
  ensureFontsLoaded();

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.navyDeep, overflow: "hidden" }}>
      {/* Cinematic 16:9 base artwork (Hakim Jan Faryadi + Harmonium/Tabla + Twilight Mountains) */}
      <Img
        src={staticFile("images/thumbnail_bg.jpg")}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          filter: "contrast(1.06) saturate(1.08)",
        }}
      />

      {/* Subtle left-side dark gradient scrim so oversized gold Pashto title pops at tiny mobile sizes */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(95deg, rgba(3,12,24,0.74) 0%, rgba(4,16,30,0.48) 42%, rgba(4,16,30,0.08) 64%, rgba(3,11,20,0.20) 100%)",
        }}
      />

      {/* Gentle bottom-left & top-left cinematic vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse 90% 88% at 50% 48%, rgba(0,0,0,0) 52%, rgba(2,8,16,0.48) 100%)",
        }}
      />

      {/* Warm subtle golden glow directly behind the Pashto hero title */}
      <div
        style={{
          position: "absolute",
          left: 20,
          top: 170,
          width: 1060,
          height: 500,
          background:
            "radial-gradient(closest-side, rgba(232,186,103,0.20) 0%, rgba(196,138,48,0.08) 48%, rgba(196,138,48,0) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Standardized White-Background Logo Badge (exact 232x158 px standard) */}
      <div
        style={{
          position: "absolute",
          top: 44,
          left: 58,
          width: 232,
          height: 158,
          borderRadius: 16,
          boxShadow:
            "0 14px 36px rgba(0,0,0,0.52), 0 0 24px rgba(196,138,48,0.18)",
          zIndex: 20,
        }}
      >
        <Img
          src={staticFile("images/logo.png")}
          style={{
            width: 232,
            height: 158,
            display: "block",
            borderRadius: 16,
          }}
        />
      </div>

      {/* Left Focal Typography Block (balanced, centered, ultra-legible at YouTube mobile size) */}
      <div
        dir="rtl"
        style={{
          position: "absolute",
          left: 40,
          top: 256,
          width: 970,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          zIndex: 15,
        }}
      >
        {/* Massive Hero Title Line 1 */}
        <div
          style={{
            fontFamily: FONTS.title,
            fontWeight: 700,
            fontSize: 124,
            lineHeight: 1.24,
            background:
              "linear-gradient(180deg, #FFF8E6 0%, #F0C46B 56%, #C48A30 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter:
              "drop-shadow(0 8px 26px rgba(0,0,0,0.88)) drop-shadow(0 0 28px rgba(232,186,103,0.34))",
            padding: "4px 10px",
            whiteSpace: "nowrap",
          }}
        >
          که جهان راپسې
        </div>

        {/* Massive Hero Title Line 2 */}
        <div
          style={{
            fontFamily: FONTS.title,
            fontWeight: 700,
            fontSize: 128,
            lineHeight: 1.22,
            marginTop: -8,
            display: "flex",
            alignItems: "baseline",
            justifyContent: "center",
            gap: 28,
            whiteSpace: "nowrap",
          }}
        >
          <span
            style={{
              background:
                "linear-gradient(180deg, #FFF8E6 0%, #F0C46B 56%, #C48A30 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter:
                "drop-shadow(0 8px 26px rgba(0,0,0,0.88)) drop-shadow(0 0 28px rgba(232,186,103,0.34))",
              padding: "2px 8px",
            }}
          >
            غواړې
          </span>
          <span
            style={{
              fontFamily: FONTS.lyric,
              fontSize: 74,
              color: PALETTE.ivory,
              textShadow:
                "0 6px 24px rgba(0,0,0,0.92), 0 0 18px rgba(196,138,48,0.28)",
            }}
          >
            زه به نه وم
          </span>
        </div>

        {/* Centered Antique-Gold Diamond Divider */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            marginTop: 18,
            marginBottom: 22,
          }}
        >
          <div
            style={{
              width: 240,
              height: 2.5,
              background:
                "linear-gradient(270deg, rgba(232,186,103,0.95) 0%, rgba(232,186,103,0) 100%)",
            }}
          />
          <div
            style={{
              width: 14,
              height: 14,
              transform: "rotate(45deg)",
              backgroundColor: PALETTE.goldBright,
              boxShadow: "0 0 16px rgba(232,186,103,0.95)",
            }}
          />
          <div
            style={{
              width: 240,
              height: 2.5,
              background:
                "linear-gradient(90deg, rgba(232,186,103,0.95) 0%, rgba(232,186,103,0) 100%)",
            }}
          />
        </div>

        {/* Artist Name Tag */}
        <div
          style={{
            fontFamily: FONTS.credit,
            fontWeight: 700,
            fontSize: 42,
            lineHeight: 1.25,
            color: PALETTE.ivory,
            background:
              "linear-gradient(90deg, rgba(6,22,38,0.88) 0%, rgba(12,34,58,0.94) 50%, rgba(6,22,38,0.88) 100%)",
            padding: "12px 36px 14px 36px",
            borderRadius: 999,
            border: "1.5px solid rgba(196,138,48,0.75)",
            boxShadow:
              "0 12px 28px rgba(0,0,0,0.58), inset 0 1px 0 rgba(255,232,184,0.22)",
            textShadow: "0 2px 10px rgba(0,0,0,0.75)",
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ color: PALETTE.goldBright }}>سندرغاړی:</span>{" "}
          <span>حکیم جان فریادي</span>
        </div>
      </div>

      {/* Subtle pre-baked film grain for luxury cohesion */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          opacity: 0.04,
          backgroundImage: `url(${staticFile("images/grain.png")})`,
          backgroundRepeat: "repeat",
        }}
      />
    </AbsoluteFill>
  );
};
