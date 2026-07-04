// ✅ Subagent Resilient — The Answer implementation
// Uses expanded tool descriptions with input formats, examples, edge cases,
// and boundaries → correct tool selection → local recovery → fewer coordinator interventions

import { FatalError, TransientError, TOOL_REGISTRY } from "./infrastructure.js";
import { resilientToolRouter, sleep } from "./utils.js";
import { RESILIENT_TOOL_SCHEMAS } from "./domain.js";

const MAX_RETRIES = 3;
const RETRY_DELAY_MS = 100;

/**
 * Resilient subagent that processes a query with expanded tool descriptions.
 * The expanded schemas explicitly document:
 *   - Input format patterns (CUST-XXXX vs ORD-XXXXX)
 *   - Example queries showing WHEN to use each tool
 *   - Negative examples showing when NOT to use each tool
 *   - Edge cases and boundary conditions
 * This provides the semantic separation needed for accurate tool binding.
 *
 * @param {string} query - Natural language user query
 * @returns {Promise<{success: boolean, toolCalled: string, result?: object, error?: string, coordinatorIntervened: boolean, retries: number, attemptLog: object[]}>}
 */
export async function processResilient(query) {
  const attemptLog = [];
  let coordinatorIntervened = false;
  let retries = 0;

  // Step 1: Extract identifier from query using regex patterns
  const identMatch = query.match(/(CUST-[A-Z]\d{3}|ORD-\d{5})/);
  if (!identMatch) {
    return {
      success: false,
      toolCalled: "none",
      error: `Cannot parse identifier from query: "${query}"`,
      coordinatorIntervened: true,
      retries: 0,
      attemptLog,
    };
  }

  const identifier = identMatch[0];

  // Step 2: Select tool using RESILIENT schemas (expanded descriptions)
  // The expanded schemas provide clear boundaries:
  //   - get_customer: ONLY for CUST-XXXX pattern
  //   - lookup_order: ONLY for ORD-XXXXX pattern
  //   - Examples and negative examples create semantic separation
  const selectedTool = resilientToolRouter(identifier);

  attemptLog.push({
    step: "tool_selection",
    schemas: RESILIENT_TOOL_SCHEMAS,
    identifier,
    selectedTool,
    reasoning: selectedTool
      ? `Resilient router matched identifier '${identifier}' to pattern for '${selectedTool}'. Expanded schema descriptions provided clear input format boundaries.`
      : `Resilient router could NOT determine tool for identifier '${identifier}' — pattern mismatch, escalating to coordinator.`,
  });

  // Step 3: If unable to determine tool, escalate immediately with context
  if (!selectedTool) {
    coordinatorIntervened = true;
    return {
      success: false,
      toolCalled: "unknown",
      error: `Ambiguous identifier '${identifier}' — does not match CUST- or ORD- pattern`,
      coordinatorIntervened: true,
      retries: 0,
      attemptLog,
    };
  }

  // Step 4: Execute tool with local retry logic for transient errors
  // 🔄 This is the key architectural difference:
  //    Transient errors are handled LOCALLY — coordinator never sees them
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const toolFn = TOOL_REGISTRY[selectedTool];
      if (!toolFn) {
        return {
          success: false,
          toolCalled: selectedTool,
          error: `Unknown tool: ${selectedTool}`,
          coordinatorIntervened: false,
          retries: 0,
          attemptLog,
        };
      }

      const result = await toolFn(identifier);

      attemptLog.push({
        step: "tool_execution",
        toolCalled: selectedTool,
        identifier,
        attempt: attempt + 1,
        result: "success",
      });

      return {
        success: true,
        toolCalled: selectedTool,
        result: result.data,
        coordinatorIntervened: false,
        retries: attempt,
        attemptLog,
      };
    } catch (error) {
      attemptLog.push({
        step: "tool_execution",
        toolCalled: selectedTool,
        identifier,
        attempt: attempt + 1,
        error: error.message,
        errorType: error.name,
        recoverable: error.recoverable,
      });

      if (error instanceof TransientError && attempt < MAX_RETRIES) {
        // 🔄 Local recovery: retry with exponential backoff
        retries++;
        await sleep(RETRY_DELAY_MS * Math.pow(2, attempt));
        continue; // Retry — coordinator is NOT involved
      }

      if (error instanceof FatalError) {
        // ❌ Fatal errors escalated with structured context
        coordinatorIntervened = true;
        return {
          success: false,
          toolCalled: selectedTool,
          error: error.message,
          coordinatorIntervened: true,
          retries,
          attemptLog,
          errorContext: error.context,
        };
      }

      // Unknown error — escalate as fallback
      coordinatorIntervened = true;
      return {
        success: false,
        toolCalled: selectedTool,
        error: error.message,
        coordinatorIntervened: true,
        retries,
        attemptLog,
      };
    }
  }

  // Exhausted all retries
  coordinatorIntervened = true;
  return {
    success: false,
    toolCalled: selectedTool,
    error: `Exhausted ${MAX_RETRIES + 1} attempts for ${identifier}`,
    coordinatorIntervened: true,
    retries,
    attemptLog,
  };
}
