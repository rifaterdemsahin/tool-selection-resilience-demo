// 🏗️ Infrastructure: simulated I/O, external services, typed error classes
// Provides the mock environment that both naive and resilient subagents call into.

// 📛 Typed Error Hierarchy — architectural seams for programmatic branching
export class ToolError extends Error {
  constructor(message, recoverable = false, context = {}) {
    super(message);
    this.name = "ToolError";
    this.recoverable = recoverable;
    this.context = context;
  }
}

export class TransientError extends ToolError {
  constructor(message, context = {}) {
    super(message, true, context);
    this.name = "TransientError";
  }
}

export class FatalError extends ToolError {
  constructor(message, context = {}) {
    super(message, false, context);
    this.name = "FatalError";
  }
}

// 🔍 Tool implementations — the actual backend functions
// These are what the agent is trying to select between.

/**
 * get_customer — retrieves customer info by CUST-prefixed ID
 * @param {string} identifier - Customer ID (format: CUST-XXXX)
 * @returns {Promise<{success: boolean, data?: object, error?: string}>}
 */
export async function getCustomer(identifier) {
  const { DB, Customer } = await import("./domain.js");

  // Validate input format — if ORD- prefix detected, this is clearly wrong
  if (identifier.startsWith("ORD-")) {
    throw new FatalError(
      `Wrong tool called: get_customer received order ID '${identifier}'. Use lookup_order for ORD-prefixed identifiers.`,
      { wrongId: identifier, expectedPrefix: "CUST-", actualPrefix: "ORD-" }
    );
  }

  // Simulate network delay (10-50ms)
  await new Promise(r => setTimeout(r, 10 + Math.random() * 40));

  // Simulate occasional transient failure
  if (Math.random() < 0.05) {
    throw new TransientError(
      `Temporary database timeout for customer ${identifier}`,
      { retryable: true, identifier }
    );
  }

  const customer = DB.customers.get(identifier);
  if (!customer) {
    throw new FatalError(
      `Customer not found: ${identifier}`,
      { identifier, recoverable: false }
    );
  }

  return {
    success: true,
    data: {
      type: "customer",
      id: customer.id,
      name: customer.name,
      email: customer.email,
      orderIds: customer.orderIds,
    }
  };
}

/**
 * lookup_order — retrieves order details by ORD-prefixed ID
 * @param {string} identifier - Order ID (format: ORD-XXXXX)
 * @returns {Promise<{success: boolean, data?: object, error?: string}>}
 */
export async function lookupOrder(identifier) {
  const { DB } = await import("./domain.js");

  // Validate input format
  if (identifier.startsWith("CUST-")) {
    throw new FatalError(
      `Wrong tool called: lookup_order received customer ID '${identifier}'. Use get_customer for CUST-prefixed identifiers.`,
      { wrongId: identifier, expectedPrefix: "ORD-", actualPrefix: "CUST-" }
    );
  }

  // Simulate network delay (15-60ms)
  await new Promise(r => setTimeout(r, 15 + Math.random() * 45));

  // Simulate occasional transient failure
  if (Math.random() < 0.05) {
    throw new TransientError(
      `Temporary database timeout for order ${identifier}`,
      { retryable: true, identifier }
    );
  }

  const order = DB.orders.get(identifier);
  if (!order) {
    throw new FatalError(
      `Order not found: ${identifier}`,
      { identifier, recoverable: false }
    );
  }

  return {
    success: true,
    data: {
      type: "order",
      id: order.id,
      customerId: order.customerId,
      status: order.status,
      total: order.total,
      items: order.items,
    }
  };
}

// 📦 Tool registry — maps tool names to implementations
export const TOOL_REGISTRY = {
  get_customer: getCustomer,
  lookup_order: lookupOrder,
};
