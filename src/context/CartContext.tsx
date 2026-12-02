import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getProductById } from '../data/products';
import { getEffectivePrice } from '../data/christmas';
import { CartItem, Product, ProductShade } from '../types';

interface DetailedCartItem extends CartItem {
  product: Product;
  shade: ProductShade;
  /** Preço unitário efetivo (com promoções aplicadas) */
  unitPrice: number;
  subtotal: number;
}

interface CartContextValue {
  items: CartItem[];
  detailedItems: DetailedCartItem[];
  totalCount: number;
  subtotal: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (productId: string, shadeId: string, quantity?: number) => void;
  removeItem: (productId: string, shadeId: string) => void;
  updateQuantity: (productId: string, shadeId: string, quantity: number) => void;
  clearCart: () => void;
}

const STORAGE_KEY = 'fadi_cart_v1';

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignora falhas de armazenamento em modo privado restrito
    }
  }, [items]);

  const addItem = (productId: string, shadeId: string, quantity = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.productId === productId && i.shadeId === shadeId);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { productId, shadeId, quantity }];
    });
    setIsDrawerOpen(true);
  };

  const removeItem = (productId: string, shadeId: string) => {
    setItems((prev) => prev.filter((i) => !(i.productId === productId && i.shadeId === shadeId)));
  };

  const updateQuantity = (productId: string, shadeId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(productId, shadeId);
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.productId === productId && i.shadeId === shadeId ? { ...i, quantity } : i
      )
    );
  };

  const clearCart = () => setItems([]);

  const detailedItems = useMemo<DetailedCartItem[]>(() => {
    return items
      .map((item) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        const shade =
          product.shades.find((s) => s.id === item.shadeId) || product.shades[0];
        const unitPrice = getEffectivePrice(product);
        return {
          ...item,
          product,
          shade,
          unitPrice,
          subtotal: unitPrice * item.quantity,
        };
      })
      .filter((x): x is DetailedCartItem => x !== null);
  }, [items]);

  const totalCount = useMemo(
    () => detailedItems.reduce((acc, item) => acc + item.quantity, 0),
    [detailedItems]
  );

  const subtotal = useMemo(
    () => detailedItems.reduce((acc, item) => acc + item.subtotal, 0),
    [detailedItems]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        detailedItems,
        totalCount,
        subtotal,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart deve ser utilizado dentro de CartProvider');
  return ctx;
}
