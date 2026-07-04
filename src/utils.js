// 🔧 Utilities: helpers for sleep, formatting, latency simulation, identifier detection

/**
 * Sleep for a given number of milliseconds
 * @param {number} ms
 * @returns {Promise<void>}
 */
export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Format cents to dollars
 * @param {number} cents
 * @returns {string}
 */
export function formatCurrency(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

/**
 * Pad a string to a given width for table alignment
 * @param {string} str
 * @param {number} width
 * @returns {string}
 */
export function padRight(str, width) {
  return str + " ".repeat(Math.max(0, width - str.length));
}

/**
 * Pad a number to a given width for table alignment
 * @param {number} num
 * @param {number} width
 * @returns {string}
 */
export function padLeft(num, width) {
  return String(num).padStart(width);
}

/**
 * Simple identifier-based tool router (used by naive subagent — minimal logic)
 * Naively checks first few characters to guess the tool.
 * @param {string} identifier
 * @returns {"get_customer" | "lookup_order"}
 */
export function naiveToolRouter(identifier) {
  // This simulates a model making a poor choice due to vague tool descriptions.
  // Since both descriptions say "Retrieves ... information" and accept "identifier",
  // the model has no clear signal to distinguish. A common failure mode: it sees
  // a short alphanumeric ID and defaults to get_customer because "customer" comes
  // first alphabetically or matches training-data frequency patterns.
  //
  // Our naive router replicates this: ambiguous IDs default to get_customer.
  if (identifier.startsWith("ORD-")) return "lookup_order";
  if (identifier.startsWith("CUST-")) return "get_customer";
  // 🔥 Ambiguous case: no clear prefix → model guesses wrong
  return Math.random() < 0.7 ? "get_customer" : "lookup_order";
}

/**
 * Resilient tool router — uses explicit pattern matching from expanded schemas
 * @param {string} identifier
 * @returns {"get_customer" | "lookup_order" | null}
 */
export function resilientToolRouter(identifier) {
  if (/^ORD-\d{5}$/.test(identifier)) return "lookup_order";
  if (/^CUST-[A-Z]\d{3}$/.test(identifier)) return "get_customer";
  return null; // Cannot determine — escalate to coordinator
}

/**
 * Create a horizontal separator line for CLI output
 * @param {number} width
 * @returns {string}
 */
export function separator(width = 80) {
  return "─".repeat(width);
}

/**
 * Format a percentage with fixed decimals
 * @param {number} value
 * @param {number} total
 * @returns {string}
 */
export function pct(value, total) {
  if (total === 0) return "N/A";
  return `${((value / total) * 100).toFixed(1)}%`;
}

/**
 * Detect identifier type from user query string
 * @param {string} query
 * @returns {{tool: string, identifier: string} | null}
 */
export function extractIdentifier(query) {
  const ordMatch = query.match(/ORD-\d{5}/);
  if (ordMatch) return { tool: "lookup_order", identifier: ordMatch[0] };

  const custMatch = query.match(/CUST-[A-Z]\d{3}/);
  if (custMatch) return { tool: "get_customer", identifier: custMatch[0] };

  // Try to detect just the numeric part
  const numMatch = query.match(/#?(\d{5})/);
  if (numMatch) return { tool: "ambiguous", identifier: numMatch[1] };

  return null;
}
