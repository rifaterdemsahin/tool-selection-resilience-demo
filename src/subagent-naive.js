// ❌ Subagent Naive — Anti-pattern implementation
// Uses minimal tool descriptions → poor tool selection → wrong tool calls → coordinator intervention

import { FatalError, TransientError, TOOL_REGISTRY } from "./infrastructure.js";
import { naiveToolRouter } from "./utils.js";
import { NAIVE_TOOL_SCHEMAS } from "./domain.js";

/**
 * Naive subagent that processes a query with minimal tool descriptions.
 * Due to vague descriptions ("Retrieves customer information" vs "Retrieves order details"),
 * the tool router frequently selects the wrong tool — especially for ORD-prefixed IDs
 * where the model defaults to get_customer.
 *
 * @param {string} query - Natural language user query
 * @returns {Promise<{success: boolean, toolCalled: string, result?: object, error?: string, coordinatorIntervened: boolean, attemptLog: object[]}>}
 */
export async function processNaive(query) {
  const attemptLog = [];
  let coordinatorIntervened = false;

  // Step 1: Extract identifier from query (simulated intent parsing)
  const identMatch = query.match(/(CUST-[A-Z]\d{3}|ORD-\d{5})/);
  if (!identMatch) {
    return {
      success: false,
      toolCalled: "none",
      error: `Cannot parse identifier from query: "${query}"`,
      coordinatorIntervened: true,
      attemptLog,
    };
  }

  const identifier = identMatch[0];

  // Step 2: Select tool using NAIVE schemas (minimal descriptions)
  // This is where the problem occurs: the model cannot distinguish
  // between "Retrieves customer information" and "Retrieves order details"
  // when both accept a generic "identifier" parameter.
  const selectedTool = naiveToolRouter(identifier);

  attemptLog.push({
    step: "tool_selection",
    schemas: NAIVE_TOOL_SCHEMAS,
    identifier,
    selectedTool,
    reasoning: `Naive router selected '${selectedTool}' based on minimal schema descriptions. Both tools accept 'identifier' string — no clear boundary.`,
  });

  // Step 3: Execute the selected tool
  try {
    const toolFn = TOOL_REGISTRY[selectedTool];
    if (!toolFn) {
      return {
        success: false,
        toolCalled: selectedTool,
        error: `Unknown tool: ${selectedTool}`,
        coordinatorIntervened: false,
        attemptLog,
      };
    }

    const result = await toolFn(identifier);

    attemptLog.push({
      step: "tool_execution",
      toolCalled: selectedTool,
      identifier,
      result: "success",
    });

    return {
      success: true,
      toolCalled: selectedTool,
      result: result.data,
      coordinatorIntervened,
      attemptLog,
    };
  } catch (error) {
    attemptLog.push({
      step: "tool_execution",
      toolCalled: selectedTool,
      identifier,
      error: error.message,
      errorType: error.name,
      recoverable: error.recoverable,
    });

    // ⚠️ Naive approach: throws everything up to coordinator
    // No local recovery, no retry, no fallback
    if (error instanceof TransientError) {
      // Even transient errors are escalated — coordinator needs to intervene
      coordinatorIntervened = true;
      return {
        success: false,
        toolCalled: selectedTool,
        error: error.message,
        coordinatorIntervened: true,
        attemptLog,
      };
    }

    if (error instanceof FatalError) {
      coordinatorIntervened = true;
      return {
        success: false,
        toolCalled: selectedTool,
        error: error.message,
        coordinatorIntervened: true,
        attemptLog,
      };
    }

    throw error; // Unknown error type — raw exception
  }
}
