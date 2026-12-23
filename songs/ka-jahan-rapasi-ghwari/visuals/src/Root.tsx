import React from "react";
import { Composition, Still } from "remotion";
import { MainVideo } from "./MainVideo";
import { YouTubeThumbnail } from "./Thumbnail";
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
      <Still
        id="YouTubeThumbnail"
        component={YouTubeThumbnail}
        width={1920}
        height={1080}
      />
    </>
  );
};
