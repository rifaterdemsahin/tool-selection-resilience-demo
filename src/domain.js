// 🧠 Domain model: data entities and test corpus for tool-selection reliability
// This module defines the core entities — customers, orders, and the identifier
// formats that both get_customer and lookup_order tools must disambiguate.

export class Customer {
  /** @param {string} id - Customer ID (format: CUST-XXXX) */
  /** @param {string} name */
  /** @param {string} email */
  /** @param {string[]} orderIds - References to associated orders */
  constructor(id, name, email, orderIds = []) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.orderIds = orderIds;
  }
}

export class Order {
  /** @param {string} id - Order ID (format: ORD-XXXXX) */
  /** @param {string} customerId - Reference to owner customer */
  /** @param {string} status - pending | shipped | delivered | cancelled */
  /** @param {number} total - Order total in cents */
  /** @param {string[]} items - Line item descriptions */
  constructor(id, customerId, status, total, items = []) {
    this.id = id;
    this.customerId = customerId;
    this.status = status;
    this.total = total;
    this.items = items;
  }
}

// 📊 Test corpus: realistic queries that a user might type
export const TEST_QUERIES = [
  { query: "check my order #ORD-12345", expectedTool: "lookup_order", identifier: "ORD-12345" },
  { query: "check my order #ORD-67890", expectedTool: "lookup_order", identifier: "ORD-67890" },
  { query: "what's the status of order ORD-99999", expectedTool: "lookup_order", identifier: "ORD-99999" },
  { query: "find customer info for CUST-A001", expectedTool: "get_customer", identifier: "CUST-A001" },
  { query: "look up customer CUST-B202", expectedTool: "get_customer", identifier: "CUST-B202" },
  { query: "order ORD-55555 details please", expectedTool: "lookup_order", identifier: "ORD-55555" },
  { query: "get order #ORD-11111", expectedTool: "lookup_order", identifier: "ORD-11111" },
  { query: "what orders does CUST-C303 have", expectedTool: "get_customer", identifier: "CUST-C303" },
  { query: "show me order ORD-42424", expectedTool: "lookup_order", identifier: "ORD-42424" },
  { query: "is CUST-D404 a valid customer", expectedTool: "get_customer", identifier: "CUST-D404" },
  { query: "track order ORD-77777", expectedTool: "lookup_order", identifier: "ORD-77777" },
  { query: "customer CUST-E505 profile", expectedTool: "get_customer", identifier: "CUST-E505" },
  { query: "ORD-88888 where is it", expectedTool: "lookup_order", identifier: "ORD-88888" },
  { query: "details for CUST-F606", expectedTool: "get_customer", identifier: "CUST-F606" },
  { query: "order number ORD-22222", expectedTool: "lookup_order", identifier: "ORD-22222" },
];

// 📦 Simulated database: in-memory store for the demo
export const DB = {
  customers: new Map([
    ["CUST-A001", new Customer("CUST-A001", "Alice Chen", "alice@example.com", ["ORD-12345", "ORD-67890"])],
    ["CUST-B202", new Customer("CUST-B202", "Bob Martinez", "bob@example.com", ["ORD-99999"])],
    ["CUST-C303", new Customer("CUST-C303", "Carol Wu", "carol@example.com", ["ORD-55555", "ORD-11111"])],
    ["CUST-D404", new Customer("CUST-D404", "Dan Park", "dan@example.com", ["ORD-42424"])],
    ["CUST-E505", new Customer("CUST-E505", "Eva Johnson", "eva@example.com", ["ORD-77777", "ORD-88888"])],
    ["CUST-F606", new Customer("CUST-F606", "Frank Lee", "frank@example.com", ["ORD-22222"])],
  ]),
  orders: new Map([
    ["ORD-12345", new Order("ORD-12345", "CUST-A001", "shipped", 12999, ["Widget Pro", "USB Cable 2m"])],
    ["ORD-67890", new Order("ORD-67890", "CUST-A001", "delivered", 4999, ["Rubber Duck", "Sticker Pack"])],
    ["ORD-99999", new Order("ORD-99999", "CUST-B202", "pending", 89950, ["Monitor 27\"", "HDMI Cable"])],
    ["ORD-55555", new Order("ORD-55555", "CUST-C303", "shipped", 2499, ["Mouse Pad XL"])],
    ["ORD-11111", new Order("ORD-11111", "CUST-C303", "delivered", 159900, ["Laptop Stand", "Keyboard", "Webcam 1080p"])],
    ["ORD-42424", new Order("ORD-42424", "CUST-D404", "pending", 34999, ["Headphones ANC"])],
    ["ORD-77777", new Order("ORD-77777", "CUST-E505", "shipped", 7999, ["USB Hub 7-port"])],
    ["ORD-88888", new Order("ORD-88888", "CUST-E505", "cancelled", 0, [])],
    ["ORD-22222", new Order("ORD-22222", "CUST-F606", "delivered", 6525, ["Cable Organizer Kit"])],
  ]),
};

// 📐 Tool description schemas — minimal vs expanded
// Naive: barely distinguishable descriptions
export const NAIVE_TOOL_SCHEMAS = {
  get_customer: {
    name: "get_customer",
    description: "Retrieves customer information",
    parameters: {
      type: "object",
      properties: {
        identifier: { type: "string", description: "Customer identifier" }
      },
      required: ["identifier"]
    }
  },
  lookup_order: {
    name: "lookup_order",
    description: "Retrieves order details",
    parameters: {
      type: "object",
      properties: {
        identifier: { type: "string", description: "Order identifier" }
      },
      required: ["identifier"]
    }
  }
};

// ✅ Resilient: expanded descriptions with input formats, examples, edge cases, boundaries
export const RESILIENT_TOOL_SCHEMAS = {
  get_customer: {
    name: "get_customer",
    description: "Retrieves customer information by customer ID. ONLY use when the identifier starts with 'CUST-' prefix. Accepts format: CUST-XXXX where X is alphanumeric. Use this WHEN the user asks about a customer profile, contact info, or customer-owned orders/relationships — NOT when they ask about a specific order's status or delivery.",
    parameters: {
      type: "object",
      properties: {
        identifier: {
          type: "string",
          description: "Customer identifier — MUST match pattern /^CUST-[A-Z]\\d{3}$/. Example valid values: 'CUST-A001', 'CUST-B202'. Invalid values (use lookup_order instead): 'ORD-12345', '12345', any non-CUST-prefixed ID."
        }
      },
      required: ["identifier"]
    },
    examples: ["find customer info for CUST-A001", "what orders does CUST-C303 have", "is CUST-D404 a valid customer"],
    negative_examples: ["check my order #ORD-12345", "what's the status of order ORD-99999", "track order ORD-77777"],
    edge_cases: "Identifier without CUST- prefix → do NOT call this tool. Numeric-only IDs → do NOT call this tool. ORD-prefixed IDs → use lookup_order instead.",
  },
  lookup_order: {
    name: "lookup_order",
    description: "Retrieves detailed order information by order ID. ONLY use when the identifier starts with 'ORD-' prefix and matches the pattern ORD-XXXXX. Accepts format: ORD-XXXXX where X is numeric. Use this WHEN the user asks about order status, tracking, delivery, items, or order-specific details — NOT when they want customer contact info.",
    parameters: {
      type: "object",
      properties: {
        identifier: {
          type: "string",
          description: "Order identifier — MUST match pattern /^ORD-\\d{5}$/. Example valid values: 'ORD-12345', 'ORD-67890'. Invalid values (use get_customer instead): 'CUST-A001', any non-ORD-prefixed ID."
        }
      },
      required: ["identifier"]
    },
    examples: ["check my order #ORD-12345", "what's the status of order ORD-99999", "track order ORD-77777", "order ORD-55555 details please"],
    negative_examples: ["find customer info for CUST-A001", "look up customer CUST-B202", "details for CUST-F606"],
    edge_cases: "Identifier without ORD- prefix → do NOT call this tool. Short numeric IDs without ORD- → do NOT call this tool. CUST-prefixed IDs → use get_customer instead. Cancelled orders return status=cancelled with zero total.",
  }
};
