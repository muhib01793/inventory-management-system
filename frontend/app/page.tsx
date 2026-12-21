
import {
  getProducts,
  getCategories,
  getHealth,
} from '../lib/api';

export default async function Dashboard() {
  // Fetch data from backend APIs
  const [productsResult, categoriesResult, healthResult] =
    await Promise.allSettled([
      getProducts(),
      getCategories(),
      getHealth(),
    ]);

  // Handle API responses
  const products =
    productsResult.status === 'fulfilled'
      ? productsResult.value.data
      : [];

  const totalProducts =
    productsResult.status === 'fulfilled'
      ? productsResult.value.pagination.total
      : 0;

  const categories =
    categoriesResult.status === 'fulfilled'
      ? categoriesResult.value
      : [];

  const health =
    healthResult.status === 'fulfilled'
      ? healthResult.value
      : null;

  // Calculate inventory statistics
  const totalStock = products.reduce(
    (total, product) => total + product.quantity,
    0,
  );

  const lowStockItems = products.filter(
    (product) => product.quantity <= product.reorderLevel,
  ).length;

  const stats = [
    {
      label: 'Total Products',
      value: totalProducts,
      note: 'Products in catalog',
    },
    {
      label: 'Stock Units',
      value: totalStock,
      note: 'Units in loaded products',
    },
    {
      label: 'Low Stock Items',
      value: lowStockItems,
      note: 'Need reorder review',
    },
    {
      label: 'Categories',
      value: categories.length,
      note: 'Registered categories',
    },
  ];

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">
          IMS<span>.</span>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <a className="active" href="/">
          Dashboard
        </a>

        <a href="#products">Products</a>
        <a href="#categories">Categories</a>
        <a href="#suppliers">Suppliers</a>
        <a href="#purchases">Purchases</a>
        <a href="#sales">Sales</a>
        <a href="#reports">Reports</a>

        <div className="sidebar-foot">
          Inventory Suite
          <br />
          <small>Starter edition - v0.1.0</small>
        </div>
      </aside>

      <section className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">OVERVIEW</p>
            <h1>Dashboard</h1>
          </div>

          <div className="user">Admin</div>
        </header>

        <div className="welcome">
          <div>
            <p className="eyebrow light">
              INVENTORY CONTROL CENTER
            </p>

            <h2>Good day. Welcome back.</h2>

            <p>
              Monitor your products, stock and operations
              from one place.
            </p>
          </div>

          <div className="welcome-icon">IMS</div>
        </div>

        <div className="section-heading">
          <div>
            <h2>Business Overview</h2>
            <p>Live inventory information from your database.</p>
          </div>

          <span className="pill">LIVE DATA</span>
        </div>

        <div className="stats">
          {stats.map((item) => (
            <article className="stat" key={item.label}>
              <p>{item.label}</p>
              <strong>{item.value}</strong>
              <small>{item.note}</small>
            </article>
          ))}
        </div>

        <div className="lower-grid">
          <article className="panel" id="products">
            <div className="panel-head">
              <h3>Recent Products</h3>
              <span>{products.length} loaded</span>
            </div>

            {products.length > 0 ? (
              <div style={{ overflowX: 'auto' }}>
                <table
                  style={{
                    width: '100%',
                    borderCollapse: 'collapse',
                    marginTop: '18px',
                    fontSize: '12px',
                    textAlign: 'left',
                  }}
                >
                  <thead>
                    <tr>
                      <th style={{ padding: '10px 5px' }}>Product</th>
                      <th style={{ padding: '10px 5px' }}>SKU</th>
                      <th style={{ padding: '10px 5px' }}>Stock</th>
                    </tr>
                  </thead>

                  <tbody>
                    {products.slice(0, 5).map((product) => (
                      <tr key={product.id}>
                        <td style={{ padding: '10px 5px' }}>
                          {product.name}
                        </td>
                        <td style={{ padding: '10px 5px' }}>
                          {product.sku}
                        </td>
                        <td style={{ padding: '10px 5px' }}>
                          {product.quantity}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="muted">
                No products available or the API could not be reached.
              </p>
            )}
          </article>

          <article className="panel" id="categories">
            <div className="panel-head">
              <h3>System Status</h3>

              <span
                className={
                  health?.database === 'connected'
                    ? 'status'
                    : ''
                }
              >
                {health?.database === 'connected'
                  ? 'Connected'
                  : 'Unavailable'}
              </span>
            </div>

            <p className="muted">
              Backend: {health?.service || 'Not connected'}
            </p>

            <p className="muted">
              Database: {health?.database || 'Unknown'}
            </p>

            <p className="muted">
              Registered categories: {categories.length}
            </p>
          </article>
        </div>

        <footer>
          Inventory Management System
          <span>Built for structured business operations</span>
        </footer>
      </section>
    </main>
  );
}
