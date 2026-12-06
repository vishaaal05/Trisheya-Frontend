import axios from 'axios';
import {
  DeliverySpeed,
  Lookbook,
  Order,
  PaymentMethod,
  Product,
  ProductFilterParams,
  ShippingAddress,
  SizeOption,
  User,
} from '../types';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('trisheya_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export async function fetchProducts(params: ProductFilterParams = {}) {
  const { data } = await api.get<{
    success: boolean;
    products: Product[];
    meta: { total: number; page: number; limit: number; totalPages: number };
  }>('/products', { params });
  return data;
}

export async function fetchProductBySlug(slug: string) {
  const { data } = await api.get<{
    success: boolean;
    product: Product;
    related: Product[];
  }>(`/products/${slug}`);
  return data;
}

export async function fetchLookbooks() {
  const { data } = await api.get<{ success: boolean; lookbooks: Lookbook[] }>(
    '/products/lookbooks'
  );
  return data.lookbooks;
}

export async function checkPincode(pincode: string) {
  const { data } = await api.get<{
    success: boolean;
    pincode: string;
    serviceable: boolean;
    expressAvailable: boolean;
    estimatedDays: string;
    codAvailable: boolean;
  }>(`/products/serviceability/${pincode}`);
  return data;
}

export async function loginUserApi(payload: { email: string; password: string }) {
  const { data } = await api.post<{ success: boolean; token: string; user: User }>(
    '/auth/login',
    payload
  );
  return data;
}

export async function registerUserApi(payload: {
  name: string;
  email: string;
  password: string;
  phone?: string;
}) {
  const { data } = await api.post<{ success: boolean; token: string; user: User }>(
    '/auth/register',
    payload
  );
  return data;
}

export async function fetchMeApi() {
  const { data } = await api.get<{ success: boolean; user: User }>('/auth/me');
  return data.user;
}

export async function toggleWishlistApi(productId: string) {
  const { data } = await api.post<{ success: boolean; user: User }>('/auth/wishlist', {
    productId,
  });
  return data.user;
}

export async function validatePromoApi(code: string, subtotal: number) {
  const { data } = await api.post<{
    success: boolean;
    promo: { code: string; discountPercent: number; discount: number; label: string };
  }>('/orders/promo', { code, subtotal });
  return data.promo;
}

export async function createOrderApi(payload: {
  items: { productId: string; size: SizeOption; colorName: string; quantity: number }[];
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
  deliverySpeed: DeliverySpeed;
  promoCode?: string;
}) {
  const { data } = await api.post<{ success: boolean; order: Order }>('/orders', payload);
  return data.order;
}

export async function fetchMyOrdersApi() {
  const { data } = await api.get<{ success: boolean; orders: Order[] }>('/orders/my');
  return data.orders;
}

export async function trackOrderApi(orderNumber: string) {
  const { data } = await api.get<{ success: boolean; order: Order }>(
    `/orders/track/${encodeURIComponent(orderNumber)}`
  );
  return data.order;
}

export async function subscribeNewsletterApi(email: string) {
  const { data } = await api.post<{
    success: boolean;
    message: string;
    promoCode: string;
  }>('/newsletter/subscribe', { email });
  return data;
}
