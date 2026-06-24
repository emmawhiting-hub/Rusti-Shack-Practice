"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart, Size } from "../context/CartContext";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  image: string;
  hasSizes: boolean;
}

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState(false);

  const sizes: Size[] = ["S", "M", "L"];

  function handleAdd() {
    if (product.hasSizes && !selectedSize) {
      setError(true);
      setTimeout(() => setError(false), 1500);
      return;
    }
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      size: selectedSize ?? undefined,
      emoji: product.emoji,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow overflow-hidden flex flex-col">
      <div className="relative h-52 bg-sky-50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="text-lg font-bold text-sky-900 leading-tight">
            {product.name}
          </h3>
          <span className="text-sky-600 font-bold text-lg whitespace-nowrap">
            ${product.price.toFixed(2)}
          </span>
        </div>
        <p className="text-sky-600 text-sm mb-4 flex-1">{product.description}</p>

        {product.hasSizes && (
          <div className="mb-4">
            <p className="text-xs font-semibold text-sky-700 uppercase tracking-wider mb-2">
              Select Size
            </p>
            <div className="flex gap-2">
              {sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className={`w-10 h-10 rounded-lg border-2 font-bold text-sm transition-all ${
                    selectedSize === s
                      ? "border-sky-600 bg-sky-600 text-white"
                      : "border-sky-200 text-sky-600 hover:border-sky-400"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            {error && (
              <p className="text-rose-500 text-xs mt-1 animate-pulse">
                Please select a size first
              </p>
            )}
          </div>
        )}

        <button
          onClick={handleAdd}
          className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
            added
              ? "bg-emerald-500 text-white"
              : "bg-sky-600 hover:bg-sky-700 text-white"
          }`}
        >
          {added ? "✓ Added to Cart!" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
