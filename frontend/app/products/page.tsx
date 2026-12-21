
'use client';

import { useEffect, useState } from 'react';
import {
  getProducts,
  getCategories,
  createProduct,
  updateProduct,
  deleteProduct,
  type Product,
  type Category,
  type ProductPayload,
} from '../../lib/api';

const emptyForm: ProductPayload = {
  name: '',
  sku: '',
  description: '',
  quantity: 0,
  reorderLevel: 5,
  unitPrice: 0,
  categoryId: '',
};

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<ProductPayload>(emptyForm);

  async function loadProducts() {
    setLoading(true);
    setError('');

    try {
      const result = await getProducts({
        search,
        categoryId,
        page,
        limit: 10,
      });

      setProducts(result.data);
      setTotal(result.pagination.total);
      setTotalPages(Math.max(1, result.pagination.totalPages));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load products.',
      );
    } finally {
      setLoading(false);
    }
  }

  async function loadCategories() {
    try {
      const result = await getCategories();
      setCategories(result);
    } catch {
      setError('Unable to load categories.');
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadProducts();
  }, [search, categoryId, page]);

  function openCreateModal() {
    setEditingId(null);
    setForm(emptyForm);
    setError('');
    setSuccess('');
    setModalOpen(true);
  }

  function openEditModal(product: Product) {
    setEditingId(product.id);
    setForm({
      name: product.name,
      sku: product.sku,
      description: product.description || '',
      quantity: product.quantity,
      reorderLevel: product.reorderLevel,
      unitPrice: Number(product.unitPrice),
      categoryId: product.categoryId || '',
    });
    setError('');
    setSuccess('');
    setModalOpen(true);
  }

  function updateField(
    field: keyof ProductPayload,
    value: string,
  ) {
    setForm((previous) => ({
      ...previous,
      [field]:
        field === 'quantity' ||
        field === 'reorderLevel' ||
        field === 'unitPrice'
          ? Number(value)
          : value,
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const payload: ProductPayload = {
        ...form,
        categoryId: form.categoryId || undefined,
        description: form.description || undefined,
      };

      if (editingId) {
        await updateProduct(editingId, payload);
        setSuccess('Product updated successfully.');
      } else {
        await createProduct(payload);
        setSuccess('Product created successfully.');
      }

      setModalOpen(false);
      setForm(emptyForm);
      setEditingId(null);

      const result = await getProducts({
        search,
        categoryId,
        page,
        limit: 10,
      });

      setProducts(result.data);
      setTotal(result.pagination.total);
      setTotalPages(Math.max(1, result.pagination.totalPages));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to save product.',
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(product: Product) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`,
    );

    if (!confirmed) return;

    setError('');
    setSuccess('');

    try {
      await deleteProduct(product.id);
      setSuccess('Product deleted successfully.');

      const nextPage =
        products.length === 1 && page > 1 ? page - 1 : page;

      setPage(nextPage);

      const result = await getProducts({
        search,
        categoryId,
        page: nextPage,
        limit: 10,
      });

      setProducts(result.data);
      setTotal(result.pagination.total);
      setTotalPages(Math.max(1, result.pagination.totalPages));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to delete product.',
      );
    }
  }

  function stockStatus(product: Product) {
    if (product.quantity === 0) {
      return { label: 'Out of stock', className: 'stock-out' };
    }

    if (product.quantity <= product.reorderLevel) {
      return { label: 'Low stock', className: 'stock-low' };
    }

    return { label: 'In stock', className: 'stock-good' };
  }

  return (
    <main className="products-page">
      <aside className="sidebar">
        <div className="brand">IMS<span>.</span></div>
        <p className="nav-label">WORKSPACE</p>
        <a href="/">Dashboard</a>
        <a className="active" href="/products">Products</a>
        <a href="/#categories">Categories</a>
        <a href="/#suppliers">Suppliers</a>
        <a href="/#purchases">Purchases</a>
        <a href="/#sales">Sales</a>
        <a href="/#reports">Reports</a>
        <div className="sidebar-foot">
          Inventory Suite
          <br />
          <small>Professional Edition</small>
        </div>
      </aside>

      <section className="products-content">
        <header className="products-topbar">
          <div>
            <p className="eyebrow">INVENTORY / CATALOG</p>
            <h1>Product Management</h1>
            <p className="page-description">
              Manage your products, pricing and stock availability.
            </p>
          </div>
          <div className="user">Admin</div>
        </header>

        <section className="product-summary">
          <div>
            <span>Total Products</span>
            <strong>{total}</strong>
            <small>Products matching current filters</small>
          </div>
          <div>
            <span>Loaded Products</span>
            <strong>{products.length}</strong>
            <small>Currently displayed on this page</small>
          </div>
          <div>
            <span>Low Stock</span>
            <strong>
              {products.filter(
                (item) =>
                  item.quantity > 0 &&
                  item.quantity <= item.reorderLevel,
              ).length}
            </strong>
            <small>On this page</small>
          </div>
          <div>
            <span>Out of Stock</span>
            <strong>
              {products.filter((item) => item.quantity === 0).length}
            </strong>
            <small>On this page</small>
          </div>
        </section>

        <section className="product-panel">
          <div className="product-toolbar">
            <div>
              <h2>Product Catalogue</h2>
              <p>Search and manage your inventory records.</p>
            </div>
            <button className="primary-button" onClick={openCreateModal}>
              + Add Product
            </button>
          </div>

          <div className="product-filters">
            <input
              type="search"
              placeholder="Search by product name or SKU..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
            />

            <select
              value={categoryId}
              onChange={(event) => {
                setCategoryId(event.target.value);
                setPage(1);
              }}
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {error && <div className="notice error-notice">{error}</div>}
          {success && <div className="notice success-notice">{success}</div>}

          <div className="table-wrapper">
            <table className="products-table">
              <thead>
                <tr>
                  <th>PRODUCT</th>
                  <th>SKU</th>
                  <th>CATEGORY</th>
                  <th>UNIT PRICE</th>
                  <th>QUANTITY</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={7} className="empty-state">
                      Loading products...
                    </td>
                  </tr>
                ) : products.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="empty-state">
                      No products found. Add your first product.
                    </td>
                  </tr>
                ) : (
                  products.map((product) => {
                    const status = stockStatus(product);

                    return (
                      <tr key={product.id}>
                        <td>
                          <strong>{product.name}</strong>
                          <small className="product-description">
                            {product.description || 'No description'}
                          </small>
                        </td>
                        <td className="sku-cell">{product.sku}</td>
                        <td>{product.category?.name || 'Uncategorized'}</td>
                        <td>
                          Rs. {Number(product.unitPrice).toLocaleString()}
                        </td>
                        <td>
                          <strong>{product.quantity}</strong>
                          <small className="product-description">
                            Reorder at {product.reorderLevel}
                          </small>
                        </td>
                        <td>
                          <span className={`stock-badge ${status.className}`}>
                            {status.label}
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="edit-button"
                              onClick={() => openEditModal(product)}
                            >
                              Edit
                            </button>
                            <button
                              className="delete-button"
                              onClick={() => handleDelete(product)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <span>
              Showing {products.length} of {total} products
            </span>
            <div>
              <button
                disabled={page <= 1 || loading}
                onClick={() => setPage((current) => current - 1)}
              >
                Previous
              </button>
              <strong>Page {page} of {totalPages}</strong>
              <button
                disabled={page >= totalPages || loading}
                onClick={() => setPage((current) => current + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </section>

        <footer className="products-footer">
          Inventory Management System
          <span>Product operations and catalogue management</span>
        </footer>
      </section>

      {modalOpen && (
        <div
          className="modal-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setModalOpen(false);
            }
          }}
        >
          <section className="product-modal">
            <div className="modal-heading">
              <div>
                <p className="eyebrow">PRODUCT CATALOGUE</p>
                <h2>{editingId ? 'Edit Product' : 'Add New Product'}</h2>
                <p>Enter the product information below.</p>
              </div>
              <button
                className="close-button"
                onClick={() => setModalOpen(false)}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <label>
                  Product Name *
                  <input
                    required
                    minLength={2}
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    placeholder="e.g. Wireless Headphones"
                  />
                </label>

                <label>
                  SKU *
                  <input
                    required
                    minLength={2}
                    value={form.sku}
                    onChange={(event) => updateField('sku', event.target.value)}
                    placeholder="e.g. INV-HEADPHONE-002"
                  />
                </label>

                <label className="full-field">
                  Description
                  <textarea
                    rows={3}
                    value={form.description || ''}
                    onChange={(event) =>
                      updateField('description', event.target.value)
                    }
                    placeholder="Enter product details..."
                  />
                </label>

                <label>
                  Category
                  <select
                    value={form.categoryId || ''}
                    onChange={(event) =>
                      updateField('categoryId', event.target.value)
                    }
                  >
                    <option value="">No category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Unit Price (Rs.) *
                  <input
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={form.unitPrice}
                    onChange={(event) =>
                      updateField('unitPrice', event.target.value)
                    }
                  />
                </label>

                <label>
                  Opening Quantity *
                  <input
                    type="number"
                    required
                    min="0"
                    step="1"
                    value={form.quantity}
                    onChange={(event) =>
                      updateField('quantity', event.target.value)
                    }
                  />
                </label>

                <label>
                  Reorder Level *
                  <input
                    type="number"
                    required
                    min="0"
                    step="1"
                    value={form.reorderLevel}
                    onChange={(event) =>
                      updateField('reorderLevel', event.target.value)
                    }
                  />
                </label>
              </div>

              {error && <div className="notice error-notice">{error}</div>}

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving
                    ? 'Saving...'
                    : editingId
                      ? 'Save Changes'
                      : 'Create Product'}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}
