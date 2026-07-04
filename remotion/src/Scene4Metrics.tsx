import React from "react";
import { AbsoluteFill, useVideoConfig, spring, interpolate } from "remotion";

export const Scene4Metrics: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();

  const fadeIn = spring({ fps, frame: 0, config: { damping: 200 } });
  const countWrong = interpolate(
    spring({ fps, frame: 20, from: 0, to: 1, config: { damping: 100 } }),
    [0, 1],
    [0, 0]
  );
  const countCorrect = interpolate(
    spring({ fps, frame: 30, from: 0, to: 1, config: { damping: 100 } }),
    [0, 1],
    [0, 100]
  );
  const countTokens = interpolate(
    spring({ fps, frame: 40, from: 0, to: 1, config: { damping: 100 } }),
    [0, 1],
    [0, 500]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a1a" }}>
      <h2
        style={{
          color: "#00d4aa",
          fontSize: 48,
          fontWeight: 900,
          textAlign: "center",
          marginTop: 80,
          opacity: fadeIn,
        }}
      >
        📊 ACT 3: Metrics Comparison
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 30,
          maxWidth: 800,
          margin: "60px auto",
        }}
      >
        <div
          style={{
            background: "rgba(233,69,96,0.1)",
            border: "1px solid #e94560",
            borderRadius: 12,
            padding: 20,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 64, fontWeight: 900, color: "#e94560" }}>
            ❌ {Math.round(countWrong)}
          </div>
          <div style={{ color: "#888", fontSize: 16 }}>Wrong Tool Calls</div>
        </div>

        <div
          style={{
            background: "rgba(0,212,170,0.1)",
            border: "1px solid #00d4aa",
            borderRadius: 12,
            padding: 20,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 64, fontWeight: 900, color: "#00d4aa" }}>
            ✅ {Math.round(countCorrect)}%
          </div>
          <div style={{ color: "#888", fontSize: 16 }}>Correct Tool Rate</div>
        </div>

        <div
          style={{
            background: "rgba(0,212,170,0.1)",
            border: "1px solid #00d4aa",
            borderRadius: 12,
            padding: 20,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 64, fontWeight: 900, color: "#00d4aa" }}>
            📉 {Math.round(countTokens)}
          </div>
          <div style={{ color: "#888", fontSize: 16 }}>Input Tokens Saved</div>
        </div>

        <div
          style={{
            background: "rgba(168,85,247,0.1)",
            border: "1px solid #a855f7",
            borderRadius: 12,
            padding: 20,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 64, fontWeight: 900, color: "#a855f7" }}>
            🛡️ 100%
          </div>
          <div style={{ color: "#888", fontSize: 16 }}>Actions Blocked</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
