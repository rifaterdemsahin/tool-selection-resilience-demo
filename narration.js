// 🔊 Narration Scripts — Web Speech API auto-narrated walkthrough
// Each entry: { text, selector, durationMs }
// Used by both index.html (GSAP sync) and Remotion compositions (audio track source)
// ⚡ Max 7 words per label — the visuals explain, audio labels

const narrationScripts = [
  {
    id: "intro",
    text: "Tool selection reliability. Claude AI Architect exam question.",
    selector: "#scene1-title",
    durationMs: 4000
  },
  {
    id: "challenge",
    text: "Agent calls wrong tool. Minimal descriptions cause confusion.",
    selector: "#scene1-challenge",
    durationMs: 4000
  },
  {
    id: "naive-approach",
    text: "Naive approach. Vague schemas. Wrong tool binding.",
    selector: "#scene2-naive",
    durationMs: 4000
  },
  {
    id: "naive-fail",
    text: "Lookup order requested. get customer called. Coordinator intervenes.",
    selector: "#scene2-fail",
    durationMs: 4000
  },
  {
    id: "resilient-pillars",
    text: "Resilient solution. Three pillars of semantic separation.",
    selector: "#scene3-resilient",
    durationMs: 4000
  },
  {
    id: "pillar1-formats",
    text: "Pillar one. Input format patterns. Explicit identifier constraints.",
    selector: "#scene3-pillar1",
    durationMs: 3000
  },
  {
    id: "pillar2-examples",
    text: "Pillar two. Example queries. Negative examples for boundaries.",
    selector: "#scene3-pillar2",
    durationMs: 3000
  },
  {
    id: "pillar3-edges",
    text: "Pillar three. Edge cases documented. No more ambiguity.",
    selector: "#scene3-pillar3",
    durationMs: 3000
  },
  {
    id: "metrics",
    text: "Metrics comparison. Token savings. Zero wrong tool calls.",
    selector: "#scene4-metrics",
    durationMs: 6000
  },
  {
    id: "domain",
    text: "Domain model. Customer and order entities with distinct identifiers.",
    selector: "#step1-domain",
    durationMs: 5000
  },
  {
    id: "cli",
    text: "Command line demo. Side by side comparison of both approaches.",
    selector: "#step2-cli",
    durationMs: 5000
  },
  {
    id: "outro",
    text: "Key takeaway. Expand descriptions for semantic separation.",
    selector: "#scene5-outro",
    durationMs: 4000
  }
];

export default narrationScripts;

// For browsers that load via <script type="module">:
if (typeof window !== "undefined") {
  window.__narrationScripts = narrationScripts;
}
