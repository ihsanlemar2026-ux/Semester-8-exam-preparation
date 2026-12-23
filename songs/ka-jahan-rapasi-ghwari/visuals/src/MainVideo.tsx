import React from "react";
import { AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ensureFontsLoaded } from "./loadFonts";
import { Atmosphere } from "./components/Atmosphere";
import { ForegroundFX } from "./components/ForegroundFX";
import { LogoBadge, SingerPortrait } from "./components/SingerPortrait";
import { LyricStage } from "./components/LyricStage";
import { AudioVisualizer } from "./components/AudioVisualizer";
import envelopeData from "./data/audioEnvelope.json";
import lyricsData from "./data/lyrics.json";
import { AudioEnvelope, LyricCue } from "./types";

const envelope = envelopeData as AudioEnvelope;
const cues = lyricsData.cues as LyricCue[];

export const MainVideo: React.FC = () => {
  ensureFontsLoaded();

  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const currentTimeSec = frame / fps;

  // Clamp frame index safely into precomputed 30fps envelope
  const idx = Math.min(envelope.totalFrames - 1, Math.max(0, frame));
  const rms = (envelope.rms[idx] ?? 0) / 100;
  const bass = (envelope.bass[idx] ?? 0) / 100;
  const voc = (envelope.voc[idx] ?? 0) / 100;
  const beat = (envelope.beat[idx] ?? 0) / 100;
  const bars = envelope.bars[idx] ?? Array(envelope.nBars).fill(0);
  const peaks = envelope.peaks[idx] ?? Array(envelope.nBars).fill(0);

  const activeCue = cues.find((c) => currentTimeSec >= c.start && currentTimeSec < c.end);
  const isChorus = activeCue?.role === "chorus";

  // Smooth 2.2s end fade matching audio master
  const fadeOut = interpolate(
    frame,
    [durationInFrames - Math.round(fps * 2.2), durationInFrames - 1],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#04111E" }}>
      <Audio src={staticFile("audio/song.mp3")} />

      <AbsoluteFill style={{ opacity: fadeOut }}>
        {/* Layers 1–6: Twilight sky, mountain backdrop, light rays, stars, dust & ambient halos */}
        <Atmosphere rms={rms} bass={bass} beat={beat} voc={voc} isChorus={isChorus} />

        {/* Layer 7: Completely STATIC right-side singer portrait + artist credit pill */}
        <SingerPortrait />

        {/* Layer 8: Left-side ornate title, RTL synced lyrics / animated instruments & modern spectrum */}
        <LyricStage
          cues={cues}
          currentTimeSec={currentTimeSec}
          voc={voc}
          rms={rms}
          bass={bass}
          beat={beat}
          bars={bars}
          strikes={envelope.strikes}
        />
        <AudioVisualizer
          bars={bars}
          peaks={peaks}
          currentTimeSec={currentTimeSec}
          durationSec={envelope.durationSec}
        />

        {/* Layer 9: Completely STATIC top-right crisp white logo badge */}
        <LogoBadge />

        {/* Layer 10: Foreground out-of-focus dust, vignette & pre-baked fine film grain */}
        <ForegroundFX rms={rms} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
