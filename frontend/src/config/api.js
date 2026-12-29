// Konfigurasi Base URL API Backend NestJS
export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001'
).replace(/\/+$/, '');

export const PRODUCTS_ENDPOINT = `${API_BASE_URL}/products`;
export const AUTH_ENDPOINT = `${API_BASE_URL}/auth`;
export const AI_PRODUCT_DRAFT_ENDPOINT = `${API_BASE_URL}/ai/product-draft`;
