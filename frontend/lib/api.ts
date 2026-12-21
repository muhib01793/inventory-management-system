
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  'http://localhost:4000/api';

// Generic API request function
async function apiRequest<T>(endpoint: string): Promise<T> {
  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      cache: 'no-store',
    },
  );

  if (!response.ok) {
    throw new Error(
      `API request failed: ${response.status}`,
    );
  }

  return response.json();
}

// Product interface
export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string | null;
  quantity: number;
  reorderLevel: number;
  unitPrice: string | number;
  categoryId: string | null;
}

// Product pagination interface
export interface ProductListResponse {
  data: Product[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

// Category interface
export interface Category {
  id: string;
  name: string;
  _count?: {
    products: number;
  };
}

// Get all products
export async function getProducts(): Promise<ProductListResponse> {
  return apiRequest<ProductListResponse>('/products');
}

// Get all categories
export async function getCategories(): Promise<Category[]> {
  return apiRequest<Category[]>('/categories');
}

// Get backend health status
export async function getHealth() {
  return apiRequest<{
    status: string;
    service: string;
    database: string;
    timestamp: string;
  }>('/health');
}
