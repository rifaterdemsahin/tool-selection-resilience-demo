import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { Scene1Title } from "./Scene1Title";
import { Scene2Naive } from "./Scene2Naive";
import { Scene3Resilient } from "./Scene3Resilient";
import { Scene4Metrics } from "./Scene4Metrics";
import { Scene5Outro } from "./Scene5Outro";

const FPS = 30;

export const FullVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a1a" }}>
      <Sequence from={0} durationInFrames={120}>
        <Scene1Title />
      </Sequence>
      <Sequence from={120} durationInFrames={240}>
        <Scene2Naive />
      </Sequence>
      <Sequence from={360} durationInFrames={300}>
        <Scene3Resilient />
      </Sequence>
      <Sequence from={660} durationInFrames={180}>
        <Scene4Metrics />
      </Sequence>
      <Sequence from={840} durationInFrames={120}>
        <Scene5Outro />
      </Sequence>
      {/* Crossfade overlays */}
      <Sequence from={110}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, transparent, #0a0a1a)",
          }}
        />
      </Sequence>
      <Sequence from={350}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, transparent, #0a0a1a)",
          }}
        />
      </Sequence>
      <Sequence from={650}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, transparent, #0a0a1a)",
          }}
        />
      </Sequence>
      <Sequence from={830}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to bottom, transparent, #0a0a1a)",
          }}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
