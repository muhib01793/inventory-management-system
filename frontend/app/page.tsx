const stats = [
  { label: 'Total products', value: '0', note: 'Products in catalog' },
  { label: 'Stock units', value: '0', note: 'Units currently recorded' },
  { label: 'Low stock items', value: '0', note: 'Need reorder review' },
  { label: 'Suppliers', value: '0', note: 'Registered suppliers' },
];

export default function Dashboard() {
  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">IMS<span>.</span></div>
        <p className="nav-label">WORKSPACE</p>
        <a className="active" href="/">▦ &nbsp; Dashboard</a>
        <a href="#products">▣ &nbsp; Products</a>
        <a href="#categories">◫ &nbsp; Categories</a>
        <a href="#suppliers">♧ &nbsp; Suppliers</a>
        <a href="#purchases">↙ &nbsp; Purchases</a>
        <a href="#sales">↗ &nbsp; Sales</a>
        <a href="#reports">▤ &nbsp; Reports</a>
        <div className="sidebar-foot">Inventory Suite<br/><small>Starter edition · v0.1.0</small></div>
      </aside>
      <section className="content">
        <header className="topbar"><div><p className="eyebrow">OVERVIEW</p><h1>Dashboard</h1></div><div className="user">Admin</div></header>
        <div className="welcome"><div><p className="eyebrow light">INVENTORY CONTROL CENTER</p><h2>Good day. Welcome back.</h2><p>Monitor your products, stock and operations from one place.</p></div><div className="welcome-icon">▦</div></div>
        <div className="section-heading"><div><h2>Business overview</h2><p>Live metrics will appear here as modules are connected.</p></div><span className="pill">DEMO DATA</span></div>
        <div className="stats">{stats.map((item) => <article className="stat" key={item.label}><p>{item.label}</p><strong>{item.value}</strong><small>{item.note}</small></article>)}</div>
        <div className="lower-grid">
          <article className="panel"><div className="panel-head"><h3>Getting started</h3><span>01 / 04</span></div><ol><li>Configure your PostgreSQL database</li><li>Run the backend API</li><li>Connect product and stock modules</li><li>Invite authorized team members</li></ol></article>
          <article className="panel"><div className="panel-head"><h3>System status</h3><span className="status">● Starter</span></div><p className="muted">Your dashboard shell is ready. Product data and operational workflows are the next development milestones.</p><a className="doc-link" href="https://nextjs.org/docs">Next.js documentation ↗</a></article>
        </div>
        <footer>Inventory Management System <span>Built for structured business operations</span></footer>
      </section>
    </main>
  );
}
