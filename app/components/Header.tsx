"use client";

import { useCart } from "../context/CartContext";

export default function Header() {
  const { count, setIsOpen } = useCart();

  return (
    <header className="sticky top-0 z-30 bg-sky-700/95 backdrop-blur text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl">🌊</span>
          <div>
            <h1 className="text-2xl font-bold tracking-tight leading-none">
              Rusti Shack
            </h1>
            <p className="text-sky-200 text-xs tracking-widest uppercase">
              Ocean Gear
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(true)}
          className="relative flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors px-4 py-2 rounded-full"
        >
          <span className="text-xl">🛒</span>
          <span className="font-medium">Cart</span>
          {count > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-sky-900 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {count}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
