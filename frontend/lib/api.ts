
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  'http://localhost:4000/api';

// Category interface
export interface Category {
  id: string;
  name: string;
  createdAt?: string;
  updatedAt?: string;
  _count?: {
    products: number;
  };
}

// Product interface
export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string | null;
  quantity: number;
  reorderLevel: number;
  unitPrice: number;
  categoryId: string | null;
  category?: Category | null;
}

// Product list response
export interface ProductListResponse {
  data: Product[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// Product form payload
export interface ProductPayload {
  name: string;
  sku: string;
  description?: string;
  quantity: number;
  reorderLevel: number;
  unitPrice: number;
  categoryId?: string;
}

// Category form payload
export interface CategoryPayload {
  name: string;
}

// Generic API request
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      cache: 'no-store',
    },
  );

  if (!response.ok) {
    const error = await response.json().catch(() => null);

    throw new Error(
      Array.isArray(error?.message)
        ? error.message.join(', ')
        : error?.message ||
          `API request failed: ${response.status}`,
    );
  }

  return response.json();
}

// Get products with search, category and pagination
export async function getProducts(
  params: {
    search?: string;
    categoryId?: string;
    page?: number;
    limit?: number;
  } = {},
): Promise<ProductListResponse> {
  const query = new URLSearchParams();

  if (params.search) query.set('search', params.search);
  if (params.categoryId) query.set('categoryId', params.categoryId);

  query.set('page', String(params.page ?? 1));
  query.set('limit', String(params.limit ?? 10));

  return apiRequest<ProductListResponse>(
    `/products?${query.toString()}`,
  );
}

// Get categories
export async function getCategories(): Promise<Category[]> {
  return apiRequest<Category[]>('/categories');
}

// Create product
export async function createProduct(
  payload: ProductPayload,
): Promise<Product> {
  return apiRequest<Product>('/products', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

// Update product
export async function updateProduct(
  id: string,
  payload: Partial<ProductPayload>,
): Promise<Product> {
  return apiRequest<Product>(`/products/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

// Delete product
export async function deleteProduct(
  id: string,
): Promise<{ message: string }> {
  return apiRequest<{ message: string }>(
    `/products/${id}`,
    {
      method: 'DELETE',
    },
  );
}

// Create category
export async function createCategory(
  payload: CategoryPayload,
): Promise<Category> {
  return apiRequest<Category>('/categories', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

// Update category
export async function updateCategory(
  id: string,
  payload: Partial<CategoryPayload>,
): Promise<Category> {
  return apiRequest<Category>(`/categories/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

// Delete category
export async function deleteCategory(
  id: string,
): Promise<{ message: string }> {
  return apiRequest<{ message: string }>(
    `/categories/${id}`,
    {
      method: 'DELETE',
    },
  );
}

// Backend health
export async function getHealth() {
  return apiRequest<{
    status: string;
    service: string;
    database: string;
    timestamp: string;
  }>('/health');
}
