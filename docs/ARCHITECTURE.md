# Architecture

```text
Browser
  |
  v
Next.js frontend (port 3000)
  |
  | HTTP / JSON
  v
NestJS REST API (port 4000, /api)
  |
  v
Prisma ORM
  |
  v
PostgreSQL
```

## Main business areas
1. Catalog: products, categories, units.
2. Procurement: suppliers, purchase orders, goods receiving.
3. Inventory: stock levels, stock movements, adjustments.
4. Sales: customers, orders, dispatch.
5. Reporting: stock valuation, low-stock and movement reports.
6. Administration: users, roles, audit trail.

## Important inventory rule
Do not silently overwrite stock. Record every stock change as a movement with a reason and reference. A purchase receipt increases stock; a sale dispatch decreases stock; an adjustment records an authorized correction.
