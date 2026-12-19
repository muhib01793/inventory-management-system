# Database entities

| Entity | Purpose |
|---|---|
| User | System users and account status |
| Category | Product grouping |
| Product | SKU, name, price and reorder threshold |
| Supplier | Vendor details |
| Purchase | Incoming stock document |
| PurchaseItem | Products and quantities received |
| Sale | Outgoing stock document |
| SaleItem | Products and quantities sold |
| StockMovement | Immutable record of stock changes |

The initial Prisma schema defines the core catalog entities. Extend it as workflows are implemented.
