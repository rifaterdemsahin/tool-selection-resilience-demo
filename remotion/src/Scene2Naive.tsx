import React from "react";
import { AbsoluteFill, useVideoConfig, spring, interpolate } from "remotion";

export const Scene2Naive: React.FC = () => {
  const { fps, durationInFrames } = useVideoConfig();

  const fadeIn = spring({ fps, frame: 0, config: { damping: 200 } });
  const warningScale = spring({ fps, frame: 60, config: { damping: 50, mass: 2 } });
  const warningOpacity = interpolate(
    spring({ fps, frame: 60, from: 0, to: 1, config: { damping: 100 } }),
    [0, 1],
    [0, 1]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a1a" }}>
      <h2
        style={{
          color: "#e94560",
          fontSize: 48,
          fontWeight: 900,
          textAlign: "center",
          marginTop: 120,
          opacity: fadeIn,
        }}
      >
        ❌ ACT 1: The Naive Approach
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 40,
          marginTop: 80,
        }}
      >
        <div
          style={{
            background: "rgba(233,69,96,0.15)",
            border: "2px solid #e94560",
            borderRadius: 12,
            padding: 24,
            width: 340,
            opacity: fadeIn,
          }}
        >
          <div style={{ fontSize: 40, textAlign: "center" }}>📝</div>
          <div style={{ color: "#e94560", fontWeight: 700, fontSize: 20, textAlign: "center" }}>
            get_customer
          </div>
          <div style={{ color: "#888", fontSize: 14, textAlign: "center", marginTop: 8 }}>
            "Retrieves customer information"<br />
            <span style={{ fontSize: 12 }}>identifier: string</span>
          </div>
        </div>

        <div
          style={{
            background: "rgba(233,69,96,0.15)",
            border: "2px solid #e94560",
            borderRadius: 12,
            padding: 24,
            width: 340,
            opacity: fadeIn,
          }}
        >
          <div style={{ fontSize: 40, textAlign: "center" }}>📦</div>
          <div style={{ color: "#e94560", fontWeight: 700, fontSize: 20, textAlign: "center" }}>
            lookup_order
          </div>
          <div style={{ color: "#888", fontSize: 14, textAlign: "center", marginTop: 8 }}>
            "Retrieves order details"<br />
            <span style={{ fontSize: 12 }}>identifier: string</span>
          </div>
        </div>
      </div>

      <div
        style={{
          color: "#e94560",
          fontSize: 24,
          fontWeight: 700,
          textAlign: "center",
          marginTop: 60,
          opacity: fadeIn,
        }}
      >
        ⚠️ Both accept "identifier" — model cannot distinguish
      </div>

      {/* Warning overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(233,69,96,0.2)",
          border: `3px solid #e94560`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: warningOpacity,
          transform: `scale(${warningScale})`,
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 900, color: "#e94560" }}>
          ❌ WRONG TOOL
        </div>
      </div>
    </AbsoluteFill>
  );
};
