export type GenderCategory = 'men' | 'women' | 'unisex';

export type ProductCategory =
  | 'oversized-tees'
  | 'embroidered-shirts'
  | 'co-ords'
  | 'layers'
  | 'bottoms';

export type FitType = 'Oversized' | 'Relaxed' | 'Tailored' | 'Boxy';
export type ProductBadge = 'BESTSELLER' | 'NEW DROP' | 'LIMITED BATCH' | 'ATELIER';
export type SizeOption = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL';

export interface ProductColorVariant {
  name: string;
  hex: string;
  images: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  craftStory: string;
  gender: GenderCategory;
  category: ProductCategory;
  fit: FitType;
  fabric: string;
  gsm: number;
  price: number;
  compareAtPrice?: number;
  badge?: ProductBadge;
  isFeatured: boolean;
  isNewArrival: boolean;
  expressDelivery: boolean;
  sizes: SizeOption[];
  stockBySize: Partial<Record<SizeOption, number>>;
  colors: ProductColorVariant[];
  careInstructions: string[];
  tags: string[];
  rating: number;
  reviewCount: number;
  createdAt: string;
}

export interface LookbookResolvedItem {
  role: string;
  product: Product;
}

export interface Lookbook {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  occasion: string;
  coverImage: string;
  resolvedItems: LookbookResolvedItem[];
}

export interface CartItem {
  product: Product;
  size: SizeOption;
  colorName: string;
  image: string;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role?: 'CUSTOMER' | 'ADMIN';
  wishlist: string[];
  createdAt: string;
}

export interface AdminStatsResponse {
  metrics: {
    totalRevenue: number;
    totalOrders: number;
    totalProducts: number;
    totalCustomers: number;
    totalSubscribers: number;
  };
  lowStockVariants: {
    productId: string;
    productName: string;
    slug: string;
    size: SizeOption;
    stock: number;
  }[];
  recentOrders: Order[];
}

export interface AdminProduct extends Product {
  totalStock: number;
  ordersCount: number;
}

export interface AdminPromo {
  id: string;
  code: string;
  discountPercent: number;
  minOrder: number;
  label: string;
  isActive: boolean;
}

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
}

export type PaymentMethod = 'UPI' | 'CARD' | 'COD';
export type DeliverySpeed = 'EXPRESS' | 'STANDARD';

export interface OrderItem {
  productId: string;
  name: string;
  slug: string;
  image: string;
  size: SizeOption;
  colorName: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: PaymentMethod;
  deliverySpeed: DeliverySpeed;
  promoCode?: string;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  status: string;
  estimatedDelivery: string;
  createdAt: string;
}

export interface ProductFilterParams {
  gender?: string;
  category?: string;
  fit?: string;
  size?: string;
  color?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  featured?: boolean;
  newArrival?: boolean;
  express?: boolean;
  sort?: 'featured' | 'newest' | 'price-asc' | 'price-desc';
  page?: number;
  limit?: number;
}
