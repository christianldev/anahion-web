"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export type CartItem = { id: string; name: string; price: number; image: string; quantity: number; options?: string };
type Store = { items: CartItem[]; add: (item: Omit<CartItem, "quantity">) => void; remove: (id: string) => void; total: number; count: number };
const CartContext = createContext<Store | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const value = useMemo<Store>(() => ({ items, add: (item) => setItems(current => { const found = current.find(entry => entry.id === item.id); return found ? current.map(entry => entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry) : [...current, { ...item, quantity: 1 }]; }), remove: (id) => setItems(current => current.filter(item => item.id !== id)), total: items.reduce((sum, item) => sum + item.price * item.quantity, 0), count: items.reduce((sum, item) => sum + item.quantity, 0) }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() { const cart = useContext(CartContext); if (!cart) throw new Error("useCart requiere CartProvider"); return cart; }
