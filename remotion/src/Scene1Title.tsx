import React from "react";
import { AbsoluteFill, Img, useVideoConfig, spring } from "remotion";

export const Scene1Title: React.FC = () => {
  const { fps } = useVideoConfig();

  const fadeIn = spring({ fps, frame: 0, config: { damping: 200 } });
  const slideTitle = spring({ fps, frame: 15, config: { damping: 200, mass: 0.5 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a1a" }}>
      <h1
        style={{
          color: "#00d4aa",
          fontSize: 72,
          fontWeight: 900,
          textAlign: "center",
          marginTop: 200,
          opacity: fadeIn,
        }}
      >
        🔍 Tool Selection Reliability
      </h1>
      <p
        style={{
          color: "#e94560",
          fontSize: 32,
          textAlign: "center",
          marginTop: 40,
          opacity: slideTitle,
        }}
      >
        get_customer vs lookup_order — Why the wrong tool is called
      </p>
    </AbsoluteFill>
  );
};
