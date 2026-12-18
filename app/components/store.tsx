"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type CartItem = {
  id: string;
  name: string;
  price: number | null;
  image: string;
  quantity: number;
  options?: string;
};
type Store = {
  items: CartItem[];
  add: (item: Omit<CartItem, "quantity"> & { quantity?: number }) => void;
  remove: (id: string) => void;
  total: number | null;
  count: number;
};
const CartContext = createContext<Store | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("anahion-cart");
      if (saved) setItems(JSON.parse(saved) as CartItem[]);
    } catch {
      // El carrito funciona también si el navegador bloquea el almacenamiento local.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem("anahion-cart", JSON.stringify(items));
    } catch {
      // La compra sigue disponible aunque no se pueda guardar el carrito.
    }
  }, [items, loaded]);

  const value = useMemo<Store>(() => ({
    items,
    add: (item) => setItems((current) => {
      const found = current.find((entry) => entry.id === item.id);
      return found
        ? current.map((entry) =>
            entry.id === item.id
              ? { ...entry, quantity: entry.quantity + (item.quantity ?? 1) }
              : entry,
          )
        : [...current, { ...item, quantity: item.quantity ?? 1 }];
    }),
    remove: (id) => setItems((current) => current.filter((item) => item.id !== id)),
    total: items.every((item) => item.price !== null)
      ? items.reduce((sum, item) => sum + (item.price ?? 0) * item.quantity, 0)
      : null,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
  }), [items]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() { const cart = useContext(CartContext); if (!cart) throw new Error("useCart requiere CartProvider"); return cart; }
