import React from "react";
import { Composition } from "remotion";
import { Scene1Title } from "./Scene1Title";
import { Scene2Naive } from "./Scene2Naive";
import { Scene3Resilient } from "./Scene3Resilient";
import { Scene4Metrics } from "./Scene4Metrics";
import { Scene5Outro } from "./Scene5Outro";
import { FullVideo } from "./FullVideo";

const FPS = 30;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="scene1-title"
        component={Scene1Title}
        durationInFrames={120}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="scene2-naive"
        component={Scene2Naive}
        durationInFrames={240}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="scene3-resilient"
        component={Scene3Resilient}
        durationInFrames={300}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="scene4-metrics"
        component={Scene4Metrics}
        durationInFrames={180}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="scene5-outro"
        component={Scene5Outro}
        durationInFrames={120}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="full-video"
        component={FullVideo}
        durationInFrames={1260}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
