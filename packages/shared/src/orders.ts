export const orderStatuses = [
  "Draft",
  "WhatsApp Inquiry",
  "Confirmed",
  "Reserved",
  "Partially Paid",
  "Paid",
  "Ready for Pickup",
  "Out for Delivery",
  "Collected",
  "Cancelled",
] as const;

export const sampleOrderQueue = [
  {
    reference: "PTZM-WA-10291",
    customer: "WhatsApp customer",
    channel: "WhatsApp",
    status: "WhatsApp Inquiry",
    total: 16950,
    owner: "Sales team",
  },
  {
    reference: "PTZM-LBY-10288",
    customer: "Layby customer",
    channel: "Layby",
    status: "Partially Paid",
    total: 11200,
    owner: "Operations",
  },
  {
    reference: "PTZM-ORD-10283",
    customer: "Branch pickup",
    channel: "Pickup",
    status: "Ready for Pickup",
    total: 6450,
    owner: "Lusaka Flagship",
  },
] as const;

export const sampleAuditEvents = [
  {
    action: "inventory.adjusted",
    actor: "Inventory Manager",
    entity: "iPhone 14 Pro 256GB",
    createdAt: "2026-08-03T08:00:00.000Z",
  },
  {
    action: "layby.payment.recorded",
    actor: "Operations Manager",
    entity: "PTZM-LBY-10288",
    createdAt: "2026-08-03T07:35:00.000Z",
  },
  {
    action: "condition.updated",
    actor: "Super Admin",
    entity: "UK Used Grade A",
    createdAt: "2026-08-02T16:20:00.000Z",
  },
] as const;
