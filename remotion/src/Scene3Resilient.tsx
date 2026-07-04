import React from "react";
import { AbsoluteFill, useVideoConfig, spring } from "remotion";

export const Scene3Resilient: React.FC = () => {
  const { fps } = useVideoConfig();

  const pillar1Fade = spring({ fps, frame: 0, config: { damping: 200 } });
  const pillar2Fade = spring({ fps, frame: 15, config: { damping: 200 } });
  const pillar3Fade = spring({ fps, frame: 30, config: { damping: 200 } });
  const shieldScale = spring({ fps, frame: 60, config: { damping: 100, mass: 2 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a1a" }}>
      <h2
        style={{
          color: "#00d4aa",
          fontSize: 48,
          fontWeight: 900,
          textAlign: "center",
          marginTop: 80,
        }}
      >
        ✅ ACT 2: Resilient Architecture — Three Pillars
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 30,
          marginTop: 60,
        }}
      >
        {/* Pillar 1 */}
        <div
          style={{
            background: "rgba(0,212,170,0.1)",
            border: "2px solid #00d4aa",
            borderRadius: 12,
            padding: 20,
            width: 280,
            textAlign: "center",
            opacity: pillar1Fade,
          }}
        >
          <div style={{ fontSize: 40 }}>🏷️</div>
          <div style={{ color: "#00d4aa", fontWeight: 700, fontSize: 18, marginTop: 8 }}>
            Input Format Patterns
          </div>
          <div style={{ color: "#888", fontSize: 13, marginTop: 8 }}>
            CUST-XXXX vs ORD-XXXXX<br />
            Explicit regex patterns<br />
            No ambiguity
          </div>
        </div>

        {/* Pillar 2 */}
        <div
          style={{
            background: "rgba(0,212,170,0.1)",
            border: "2px solid #00d4aa",
            borderRadius: 12,
            padding: 20,
            width: 280,
            textAlign: "center",
            opacity: pillar2Fade,
          }}
        >
          <div style={{ fontSize: 40 }}>💡</div>
          <div style={{ color: "#00d4aa", fontWeight: 700, fontSize: 18, marginTop: 8 }}>
            Example Queries
          </div>
          <div style={{ color: "#888", fontSize: 13, marginTop: 8 }}>
            Positive &amp; Negative<br />
            "Use for X, NOT for Y"<br />
            Clear boundaries
          </div>
        </div>

        {/* Pillar 3 */}
        <div
          style={{
            background: "rgba(0,212,170,0.1)",
            border: "2px solid #00d4aa",
            borderRadius: 12,
            padding: 20,
            width: 280,
            textAlign: "center",
            opacity: pillar3Fade,
          }}
        >
          <div style={{ fontSize: 40 }}>🛡️</div>
          <div style={{ color: "#00d4aa", fontWeight: 700, fontSize: 18, marginTop: 8 }}>
            Edge Cases &amp; Boundaries
          </div>
          <div style={{ color: "#888", fontSize: 13, marginTop: 8 }}>
            Documented limits<br />
            Do NOT call when...<br />
            Semantic separation
          </div>
        </div>
      </div>

      {/* Shield */}
      <div
        style={{
          textAlign: "center",
          marginTop: 60,
          fontSize: 48,
          opacity: shieldScale,
          transform: `scale(${shieldScale})`,
        }}
      >
        🛡️
      </div>
      <div
        style={{
          color: "#00d4aa",
          fontSize: 24,
          fontWeight: 700,
          textAlign: "center",
          marginTop: 12,
          opacity: shieldScale,
        }}
      >
        Correct tool bound — destructive action blocked
      </div>
    </AbsoluteFill>
  );
};
