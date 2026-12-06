import { api } from './client';
import {
  AdminProduct,
  AdminPromo,
  AdminStatsResponse,
  FitType,
  GenderCategory,
  Order,
  Product,
  ProductBadge,
  ProductCategory,
  SizeOption,
} from '../types';

export interface AdminProductPayload {
  name: string;
  slug?: string;
  subtitle: string;
  description: string;
  craftStory: string;
  gender: GenderCategory;
  category: ProductCategory;
  fit: FitType;
  fabric: string;
  gsm: number;
  price: number;
  compareAtPrice?: number | null;
  badge?: ProductBadge | null;
  isFeatured: boolean;
  isNewArrival: boolean;
  expressDelivery: boolean;
  careInstructions: string[];
  tags: string[];
  colors: { name: string; hex: string; images: string[] }[];
  variants: { size: SizeOption; stock: number }[];
}

export async function fetchAdminStats() {
  const { data } = await api.get<{ success: boolean } & AdminStatsResponse>('/admin/stats');
  return data;
}

export async function fetchAdminProducts() {
  const { data } = await api.get<{ success: boolean; products: AdminProduct[] }>(
    '/admin/products'
  );
  return data.products;
}

export async function createAdminProduct(payload: AdminProductPayload) {
  const { data } = await api.post<{ success: boolean; product: Product }>(
    '/admin/products',
    payload
  );
  return data.product;
}

export async function updateAdminProduct(
  id: string,
  payload: Partial<AdminProductPayload>
) {
  const { data } = await api.patch<{ success: boolean; product: Product }>(
    `/admin/products/${id}`,
    payload
  );
  return data.product;
}

export async function deleteAdminProduct(id: string) {
  const { data } = await api.delete<{ success: boolean; deletedId: string }>(
    `/admin/products/${id}`
  );
  return data;
}

export async function uploadAdminImage(filename: string, dataUrl: string) {
  const { data } = await api.post<{ success: boolean; url: string }>('/admin/upload', {
    filename,
    dataUrl,
  });
  return data.url;
}

export async function fetchAdminOrders() {
  const { data } = await api.get<{ success: boolean; orders: Order[] }>('/admin/orders');
  return data.orders;
}

export async function updateAdminOrderStatus(
  orderId: string,
  status: 'CONFIRMED' | 'CRAFTING' | 'DISPATCHED' | 'DELIVERED'
) {
  const { data } = await api.patch<{ success: boolean; order: Order }>(
    `/admin/orders/${orderId}/status`,
    { status }
  );
  return data.order;
}

export async function fetchAdminPromos() {
  const { data } = await api.get<{ success: boolean; promos: AdminPromo[] }>(
    '/admin/promos'
  );
  return data.promos;
}

export async function createAdminPromo(payload: {
  code: string;
  discountPercent: number;
  minOrder: number;
  label: string;
}) {
  const { data } = await api.post<{ success: boolean; promo: AdminPromo }>(
    '/admin/promos',
    payload
  );
  return data.promo;
}

export async function toggleAdminPromo(id: string) {
  const { data } = await api.patch<{ success: boolean; promo: AdminPromo }>(
    `/admin/promos/${id}/toggle`
  );
  return data.promo;
}
