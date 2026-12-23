import React from "react";
import { Composition } from "remotion";
import { MainVideo } from "./MainVideo";
import envelopeData from "./data/audioEnvelope.json";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="KaJahanRapasiGhwari"
        component={MainVideo}
        durationInFrames={envelopeData.totalFrames}
        fps={envelopeData.fps}
        width={1920}
        height={1080}
      />
    </>
  );
};
