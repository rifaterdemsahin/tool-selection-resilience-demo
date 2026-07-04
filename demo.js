#!/usr/bin/env node
// 🎬 demo.js — CLI runner executing both naive & resilient scenarios with comparative tables
// 🚀 Built by Auto-Detect (Executing AI Assistant Model) — DeepSeek V4 Flash

import { processNaive } from "./src/subagent-naive.js";
import { processResilient } from "./src/subagent-resilient.js";
import { runWorkload, compareMetrics, printTokenScoreboard } from "./src/coordinator.js";
import { TEST_QUERIES } from "./src/domain.js";
import { separator } from "./src/utils.js";

const args = process.argv.slice(2);
const runNaive = args.includes("--naive") || (!args.includes("--resilient"));
const runResilient = args.includes("--resilient") || (!args.includes("--naive"));

console.log("");
console.log("╔" + "═".repeat(79) + "╗");
console.log("║" + "  🤖 Auto-Detect (Executing AI Assistant Model) — DeepSeek V4 Flash".padEnd(79) + "║");
console.log("║" + "  🔍 TOOL SELECTION RESILIENCE DEMO".padEnd(79) + "║");
console.log("║" + "  Exam: Improving AI Agent Tool Selection Reliability".padEnd(79) + "║");
console.log("║" + "  Answer: Expand tool descriptions with input formats, examples, boundaries".padEnd(79) + "║");
console.log("╚" + "═".repeat(79) + "╝");

console.log("");
console.log("📋 TEST QUERIES (", TEST_QUERIES.length, "total)");
console.log(separator(80));

const orderQueries = TEST_QUERIES.filter(q => q.expectedTool === "lookup_order");
const custQueries = TEST_QUERIES.filter(q => q.expectedTool === "get_customer");
console.log(`   📦 Order queries (expect lookup_order): ${orderQueries.length}`);
console.log(`   👤 Customer queries (expect get_customer): ${custQueries.length}`);
console.log("");

if (runNaive) {
  console.log("🔴 " + "═".repeat(77) + " 🔴");
  console.log("🔴  ACT 1: NAIVE APPROACH — Minimal Tool Descriptions");
  console.log("🔴  Problem: Both tools say 'Retrieves ... information' → model can't distinguish");
  console.log("🔴 " + "═".repeat(77) + " 🔴");
  console.log("");

  const naiveMetrics = await runWorkload(processNaive, TEST_QUERIES, "naive");

  for (const r of naiveMetrics.results) {
    const icon = r.success && r.toolCalled === r.query.expectedTool ? "✅" : r.success ? "⚠️" : "❌";
    const toolInfo = r.toolCalled === r.query.expectedTool
      ? `correct=${r.toolCalled}`
      : `WRONG=${r.toolCalled} (expected ${r.query.expectedTool})`;
    console.log(`${icon} "${r.query.query}" → ${toolInfo} | coordinator=${r.coordinatorIntervened}`);
  }

  console.log("");
  console.log(`📊 NAIVE AGGREGATE: ${naiveMetrics.correctToolCalls}/${naiveMetrics.totalQueries} correct tools | ${naiveMetrics.coordinatorInterventions} coordinator interventions | ${naiveMetrics.successRate} success rate`);
  console.log("");

  if (runResilient) {
    console.log("");
    console.log("🟢 " + "═".repeat(77) + " 🟢");
    console.log("🟢  ACT 2: RESILIENT APPROACH — Expanded Tool Descriptions");
    console.log("🟢  Solution: Input format patterns, examples, edge cases, boundaries");
    console.log("🟢 " + "═".repeat(77) + " 🟢");
    console.log("");

    const resilientMetrics = await runWorkload(processResilient, TEST_QUERIES, "resilient");

    for (const r of resilientMetrics.results) {
      const icon = r.success && r.toolCalled === r.query.expectedTool ? "✅" : r.success ? "⚠️" : "❌";
      const toolInfo = r.toolCalled === r.query.expectedTool
        ? `correct=${r.toolCalled}`
        : `WRONG=${r.toolCalled} (expected ${r.query.expectedTool})`;
      const retryInfo = (r.retries || 0) > 0 ? ` | retries=${r.retries}` : "";
      console.log(`${icon} "${r.query.query}" → ${toolInfo} | coordinator=${r.coordinatorIntervened}${retryInfo}`);
    }

    console.log("");
    console.log(`📊 RESILIENT AGGREGATE: ${resilientMetrics.correctToolCalls}/${resilientMetrics.totalQueries} correct tools | ${resilientMetrics.coordinatorInterventions} coordinator interventions | ${resilientMetrics.successRate} success rate`);

    console.log("");
    console.log(compareMetrics(naiveMetrics, resilientMetrics));
    console.log(printTokenScoreboard(naiveMetrics, resilientMetrics));

    // Per-query detailed comparison
    console.log("");
    console.log("╔" + "═".repeat(79) + "╗");
    console.log("║" + "  📋 PER-QUERY COMPARISON DETAIL".padEnd(79) + "║");
    console.log("╠" + "═".repeat(30) + "╦" + "═".repeat(12) + "╦" + "═".repeat(12) + "╦" + "═".repeat(11) + "╦" + "═".repeat(11) + "╣");
    console.log("║ " + "Query ID".padEnd(28) + "║ " + "Naive Tool".padEnd(10) + "║ " + "Resil Tool".padEnd(10) + "║ " + "Naive OK?".padEnd(9) + "║ " + "Resil OK?".padEnd(9) + "║");
    console.log("╠" + "═".repeat(30) + "╬" + "═".repeat(12) + "╬" + "═".repeat(12) + "╬" + "═".repeat(11) + "╬" + "═".repeat(11) + "╣");

    for (let i = 0; i < TEST_QUERIES.length; i++) {
      const q = TEST_QUERIES[i];
      const nr = naiveMetrics.results[i];
      const rr = resilientMetrics.results[i];
      const nOk = nr.toolCalled === q.expectedTool ? "✅" : "❌";
      const rOk = rr.toolCalled === q.expectedTool ? "✅" : "❌";
      const nTool = nr.toolCalled ? nr.toolCalled.substring(0, 10) : "N/A";
      const rTool = rr.toolCalled ? rr.toolCalled.substring(0, 10) : "N/A";
      console.log(`║ ${q.identifier.padEnd(28)} ║ ${nTool.padEnd(10)} ║ ${rTool.padEnd(10)} ║   ${nOk}      ║   ${rOk}      ║`);
    }

    console.log("╚" + "═".repeat(30) + "╩" + "═".repeat(12) + "╩" + "═".repeat(12) + "╩" + "═".repeat(11) + "╩" + "═".repeat(11) + "╝");
  }
} else if (runResilient) {
  const resilientMetrics = await runWorkload(processResilient, TEST_QUERIES, "resilient");
  for (const r of resilientMetrics.results) {
    const icon = r.success && r.toolCalled === r.query.expectedTool ? "✅" : r.success ? "⚠️" : "❌";
    const toolInfo = r.toolCalled === r.query.expectedTool
      ? `correct=${r.toolCalled}`
      : `WRONG=${r.toolCalled} (expected ${r.query.expectedTool})`;
    console.log(`${icon} "${r.query.query}" → ${toolInfo} | coordinator=${r.coordinatorIntervened}`);
  }
}

console.log("");
console.log("🤖 Generated by: Auto-Detect (Executing AI Assistant Model) — DeepSeek V4 Flash");
console.log("📎 https://github.com/rifaterdemsahin/tool-selection-resilience-demo");
console.log("");
