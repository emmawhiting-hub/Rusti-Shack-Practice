"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../context/CartContext";

export default function CheckoutClient() {
  const { items, total } = useCart();
  const router = useRouter();
  const [placed, setPlaced] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPlaced(true);
  }

  if (placed) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
        style={{ background: "#e0f2fe" }}>
        <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-sky-800 mb-2">Order Placed!</h2>
          <p className="text-sky-600 mb-6">
            Thanks for shopping at Rusti Shack. Your gear is on its way to the beach!
          </p>
          <button
            onClick={() => router.push("/")}
            className="bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-8 rounded-xl transition-colors"
          >
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#e0f2fe" }}>
      {/* Header */}
      <header className="bg-sky-700 text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => router.push("/")}
            className="text-sky-200 hover:text-white transition-colors text-sm"
          >
            ← Back to shop
          </button>
          <div className="flex items-center gap-3">
            <span className="text-2xl">🌊</span>
            <h1 className="text-xl font-bold">Rusti Shack — Checkout</h1>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left: Forms */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Shipping */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-lg font-bold text-sky-800 mb-4">📦 Shipping Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-semibold text-sky-700 uppercase tracking-wider mb-1">First Name</label>
                <input type="text" required placeholder="Emma" className={inputClass} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-semibold text-sky-700 uppercase tracking-wider mb-1">Last Name</label>
                <input type="text" required placeholder="Smith" className={inputClass} />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-sky-700 uppercase tracking-wider mb-1">Email</label>
                <input type="email" required placeholder="you@email.com" className={inputClass} />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-sky-700 uppercase tracking-wider mb-1">Address</label>
                <input type="text" required placeholder="123 Ocean Ave" className={inputClass} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-semibold text-sky-700 uppercase tracking-wider mb-1">City</label>
                <input type="text" required placeholder="Miami" className={inputClass} />
              </div>
              <div className="col-span-1">
                <label className="block text-xs font-semibold text-sky-700 uppercase tracking-wider mb-1">State</label>
                <input type="text" required placeholder="FL" maxLength={2} className={inputClass} />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs font-semibold text-sky-700 uppercase tracking-wider mb-1">ZIP Code</label>
                <input type="text" required placeholder="33101" maxLength={10} className={inputClass} />
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-lg font-bold text-sky-800 mb-4">💳 Payment Details</h2>
            <p className="text-xs text-sky-400 mb-4 italic">This is a mockup — no real payment is processed.</p>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-sky-700 uppercase tracking-wider mb-1">Name on Card</label>
                <input type="text" required placeholder="Emma Smith" className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-sky-700 uppercase tracking-wider mb-1">Card Number</label>
                <input type="text" required placeholder="1234 5678 9012 3456" maxLength={19} className={inputClass} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-sky-700 uppercase tracking-wider mb-1">Expiry</label>
                  <input type="text" required placeholder="MM/YY" maxLength={5} className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-sky-700 uppercase tracking-wider mb-1">CVV</label>
                  <input type="text" required placeholder="123" maxLength={4} className={inputClass} />
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-4 rounded-xl text-lg transition-colors shadow-md"
          >
            Place Order — ${total.toFixed(2)}
          </button>
        </form>

        {/* Right: Order summary */}
        <div className="bg-white rounded-2xl shadow-md p-6 lg:sticky lg:top-6">
          <h2 className="text-lg font-bold text-sky-800 mb-4">🛒 Order Summary</h2>

          {items.length === 0 ? (
            <p className="text-sky-400 text-sm">Your cart is empty.</p>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id + (item.size ?? "")}
                  className="flex items-center gap-3 border-b border-sky-50 pb-3 last:border-0 last:pb-0"
                >
                  <span className="text-2xl">{item.emoji}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-sky-900 text-sm">
                      {item.name}
                      {item.size && <span className="text-sky-400 font-normal ml-1">({item.size})</span>}
                    </p>
                    <p className="text-sky-500 text-xs">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-bold text-sky-800 text-sm">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}

              <div className="pt-3 border-t border-sky-100 space-y-1">
                <div className="flex justify-between text-sm text-sky-600">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-sky-600">
                  <span>Shipping</span>
                  <span className="text-emerald-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between text-base font-bold text-sky-900 pt-2 border-t border-sky-100">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

const inputClass =
  "w-full border border-sky-200 rounded-lg px-3 py-2 text-sky-900 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400 placeholder:text-sky-300";
