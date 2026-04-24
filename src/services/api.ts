/**
 * Servicio API para comunicación con el backend
 * Maneja autenticación, productos, pedidos y usuarios
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

// Helper para obtener el token
function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('auth_token');
}

// Helper para headers con autenticación
function getAuthHeaders(): HeadersInit {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
}

// Helper para manejar respuestas
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Error desconocido' }));
    throw new Error(error.error || `Error ${response.status}`);
  }
  return response.json();
}

// ==================== AUTENTICACIÓN ====================

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  phone?: string;
  businessName?: string;
  userType?: 'RETAIL' | 'WHOLESALE';
}

export interface AuthResponse {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    phone?: string;
    businessName?: string;
  };
  token: string;
}

export const authAPI = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await handleResponse<AuthResponse>(response);
    
    // Guardar token
    if (result.token) {
      localStorage.setItem('auth_token', result.token);
    }
    
    return result;
  },

  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await handleResponse<AuthResponse>(response);
    
    // Guardar token
    if (result.token) {
      localStorage.setItem('auth_token', result.token);
    }
    
    return result;
  },

  logout: () => {
    localStorage.removeItem('auth_token');
  },
};

// ==================== PRODUCTOS ====================

export interface Product {
  id: string;
  name: string;
  description?: string;
  retailPrice: number;
  wholesalePrice: number;
  category: string;
  stock: number;
  images?: string[];
  image?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateProductRequest {
  name: string;
  description?: string;
  retailPrice: number;
  wholesalePrice: number;
  category: string;
  stock: number;
  images?: string[];
}

export const productsAPI = {
  getAll: async (category?: string): Promise<Product[]> => {
    const url = category 
      ? `${API_BASE_URL}/api/products?category=${encodeURIComponent(category)}`
      : `${API_BASE_URL}/api/products`;
    
    const response = await fetch(url);
    const data = await handleResponse<{ products: Product[] }>(response);
    return data.products;
  },

  getById: async (id: string): Promise<Product> => {
    const response = await fetch(`${API_BASE_URL}/api/products/${id}`);
    const data = await handleResponse<{ product: Product }>(response);
    return data.product;
  },

  create: async (product: CreateProductRequest): Promise<Product> => {
    const response = await fetch(`${API_BASE_URL}/api/products`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(product),
    });
    const data = await handleResponse<{ product: Product }>(response);
    return data.product;
  },

  update: async (id: string, updates: Partial<CreateProductRequest>): Promise<Product> => {
    const response = await fetch(`${API_BASE_URL}/api/products/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(updates),
    });
    const data = await handleResponse<{ product: Product }>(response);
    return data.product;
  },

  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/api/products/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });
    await handleResponse<{ message: string }>(response);
  },
};

// ==================== PEDIDOS ====================

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  total: number;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderRequest {
  items: OrderItem[];
  total: number;
}

export const ordersAPI = {
  getAll: async (): Promise<Order[]> => {
    const response = await fetch(`${API_BASE_URL}/api/orders`, {
      headers: getAuthHeaders(),
    });
    const data = await handleResponse<{ orders: Order[] }>(response);
    return data.orders;
  },

  create: async (order: CreateOrderRequest): Promise<Order> => {
    const response = await fetch(`${API_BASE_URL}/api/orders`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(order),
    });
    const data = await handleResponse<{ order: Order }>(response);
    return data.order;
  },
};

// ==================== UTILIDADES ====================

export const api = {
  auth: authAPI,
  products: productsAPI,
  orders: ordersAPI,
};

export default api;
