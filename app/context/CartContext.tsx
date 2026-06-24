"use client";

import { createContext, useContext, useState, ReactNode } from "react";

export type Size = "S" | "M" | "L";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  size?: Size;
  quantity: number;
  emoji: string;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string, size?: Size) => void;
  updateQty: (id: string, size: Size | undefined, delta: number) => void;
  total: number;
  count: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  function addItem(newItem: Omit<CartItem, "quantity">) {
    setItems((prev) => {
      const key = newItem.id + (newItem.size ?? "");
      const existing = prev.find(
        (i) => i.id + (i.size ?? "") === key
      );
      if (existing) {
        return prev.map((i) =>
          i.id + (i.size ?? "") === key
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...newItem, quantity: 1 }];
    });
    setIsOpen(true);
  }

  function removeItem(id: string, size?: Size) {
    setItems((prev) =>
      prev.filter((i) => !(i.id === id && i.size === size))
    );
  }

  function updateQty(id: string, size: Size | undefined, delta: number) {
    setItems((prev) =>
      prev
        .map((i) =>
          i.id === id && i.size === size
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  }

  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const count = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQty, total, count, isOpen, setIsOpen }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
