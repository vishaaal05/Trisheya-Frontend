import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { CartItem, Product, SizeOption } from '../types';

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (
    product: Product,
    size: SizeOption,
    colorName?: string,
    quantity?: number,
    openBag?: boolean
  ) => void;
  updateQuantity: (productId: string, size: SizeOption, colorName: string, delta: number) => void;
  removeItem: (productId: string, size: SizeOption, colorName: string) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  freeShippingProgress: number;
  amountToFreeShipping: number;
  toastMessage: string | null;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);
const CART_STORAGE_KEY = 'trisheya_bag_v1';
const FREE_SHIPPING_THRESHOLD = 1999;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const addToCart = (
    product: Product,
    size: SizeOption,
    colorName?: string,
    quantity = 1,
    openBag = true
  ) => {
    const selectedColor =
      product.colors.find((c) => c.name === colorName) || product.colors[0];

    setItems((prev) => {
      const idx = prev.findIndex(
        (i) =>
          i.product.id === product.id &&
          i.size === size &&
          i.colorName === selectedColor.name
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: Math.min(10, updated[idx].quantity + quantity),
        };
        return updated;
      }
      return [
        ...prev,
        {
          product,
          size,
          colorName: selectedColor.name,
          image: selectedColor.images[0],
          quantity,
        },
      ];
    });

    showToast(`Added ${product.name} (${size}) to bag`);
    if (openBag) {
      setIsDrawerOpen(true);
    }
  };

  const updateQuantity = (
    productId: string,
    size: SizeOption,
    colorName: string,
    delta: number
  ) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (
            item.product.id === productId &&
            item.size === size &&
            item.colorName === colorName
          ) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: Math.min(10, nextQty) } : null;
          }
          return item;
        })
        .filter((x): x is CartItem => x !== null)
    );
  };

  const removeItem = (productId: string, size: SizeOption, colorName: string) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.size === size &&
            item.colorName === colorName
          )
      )
    );
  };

  const clearCart = () => setItems([]);

  const { itemCount, subtotal, freeShippingProgress, amountToFreeShipping } = useMemo(() => {
    const count = items.reduce((sum, i) => sum + i.quantity, 0);
    const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
    const progress = Math.min(100, Math.round((total / FREE_SHIPPING_THRESHOLD) * 100));
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - total);
    return {
      itemCount: count,
      subtotal: total,
      freeShippingProgress: progress,
      amountToFreeShipping: remaining,
    };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        itemCount,
        subtotal,
        freeShippingProgress,
        amountToFreeShipping,
        toastMessage,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside CartProvider');
  return ctx;
}
