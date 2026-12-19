# Company-style Git branch strategy

Long-lived branches:
- `main` — stable releases only
- `develop` — integration branch

Feature branches:
- `feature/frontend-dashboard`
- `feature/backend-foundation`
- `feature/database-schema`
- `feature/product-catalog`
- `feature/category-management`
- `feature/supplier-management`
- `feature/purchase-workflow`
- `feature/stock-movements`
- `feature/sales-workflow`
- `feature/reports-analytics`
- `feature/authentication`
- `feature/role-permissions`

Quality and delivery:
- `test/api-tests`
- `test/frontend-tests`
- `docs/project-documentation`
- `chore/ci-quality-baseline`
- `release/v0.1.0`

## Team workflow
1. Start from `develop`.
2. Create one focused feature branch.
3. Make small commits with meaningful messages.
4. Push the branch and open a Pull Request into `develop`.
5. Review and test before merging.
6. Merge `develop` into `main` only for a release.

Branch names in this starter are planning branches. They are not evidence that every feature is implemented yet.
