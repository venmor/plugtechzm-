# API Contract Draft

This draft documents the future versioned REST API that should replace static catalog data.

## Base URL

```text
https://plugtechzm.app/api/v1
```

## Resources

| Resource | Methods | Purpose |
| --- | --- | --- |
| `/products` | `GET`, `POST` | List and create products. |
| `/products/{id}` | `GET`, `PATCH`, `DELETE` | Retrieve, update, or archive a product. |
| `/conditions` | `GET`, `POST`, `PATCH` | Manage customer-visible condition labels. |
| `/branches` | `GET`, `POST`, `PATCH` | Manage branches and fulfilment locations. |
| `/inventory` | `GET`, `POST` | Query stock, receive deliveries, transfer stock, reserve stock, and adjust counts. |
| `/orders` | `GET`, `POST`, `PATCH` | Create and manage customer orders. |
| `/layby` | `GET`, `POST`, `PATCH` | Manage deposit schedules, reminders, balances, and collection states. |
| `/customers` | `GET`, `POST`, `PATCH` | Manage customer profiles, support history, saved devices, and notification preferences. |
| `/auth/session` | `POST`, `DELETE` | Create and revoke authenticated sessions. |
| `/reports` | `GET` | Export sales, inventory, finance, branch, and layby reports. |

## Product Shape

```json
{
  "id": "iphone-14-pro-256-uk-a",
  "name": "iPhone 14 Pro 256GB",
  "brand": "Apple",
  "categoryId": "phones",
  "conditionId": "uk-used-a",
  "price": 16950,
  "currency": "ZMW",
  "sku": "PTZM-PHN-APL-14P-256-UA",
  "availability": "Available",
  "stock": [
    { "branchId": "lusaka", "quantity": 3 },
    { "branchId": "warehouse", "quantity": 5 }
  ],
  "layby": {
    "available": true,
    "depositRate": 0.35,
    "months": 3
  }
}
```

## Security Requirements

- All admin endpoints require authenticated staff sessions.
- All writes require RBAC permission checks.
- Inventory adjustments, payment changes, and layby status changes must create audit-log entries.
- Public catalog endpoints must be rate limited and cacheable.
- Customer profile endpoints must be scoped to the authenticated customer or permitted staff role.
