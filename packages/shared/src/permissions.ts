import type { RoleDefinition } from "./types";

export const roles: RoleDefinition[] = [
  {
    role: "Super Admin",
    permissions: ["manage_settings", "manage_roles", "view_audit_logs", "override_inventory", "publish_cms"],
  },
  {
    role: "Business Owner",
    permissions: ["view_reports", "manage_settings", "manage_roles", "view_audit_logs", "export_csv"],
  },
  {
    role: "Operations Manager",
    permissions: ["manage_orders", "transfer_stock", "view_reports", "approve_layby"],
  },
  {
    role: "Inventory Manager",
    permissions: ["manage_products", "adjust_stock", "receive_supplier_delivery", "track_serials"],
  },
  {
    role: "Sales Representative",
    permissions: ["create_order", "reserve_layby", "message_customer"],
  },
  {
    role: "Auditor",
    permissions: ["view_reports", "view_audit_logs", "export_csv"],
  },
];

export const allPermissions = [...new Set(roles.flatMap((role) => role.permissions))].sort();
