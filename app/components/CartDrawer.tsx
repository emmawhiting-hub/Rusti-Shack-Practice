"use client";

import { useRouter } from "next/navigation";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
  const { items, removeItem, updateQty, total, isOpen, setIsOpen } = useCart();
  const router = useRouter();

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 flex flex-col transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-sky-100">
          <h2 className="text-xl font-bold text-sky-800">🛒 Your Cart</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-sky-400 hover:text-sky-700 text-2xl font-bold leading-none"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <p className="text-center text-sky-400 mt-8 text-sm">
              Your cart is empty 🐠
            </p>
          ) : (
            items.map((item) => {
              const key = item.id + (item.size ?? "");
              return (
                <div
                  key={key}
                  className="flex items-center gap-3 bg-sky-50 rounded-xl p-3"
                >
                  <span className="text-3xl">{item.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sky-900 text-sm truncate">
                      {item.name}
                      {item.size && (
                        <span className="ml-1 text-sky-500 font-normal">
                          ({item.size})
                        </span>
                      )}
                    </p>
                    <p className="text-sky-600 text-xs">
                      ${item.price.toFixed(2)} each
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <button
                        onClick={() => updateQty(item.id, item.size, -1)}
                        className="w-6 h-6 rounded-full bg-sky-200 text-sky-700 text-sm font-bold hover:bg-sky-300 flex items-center justify-center"
                      >
                        −
                      </button>
                      <span className="text-sm font-medium text-sky-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, item.size, 1)}
                        className="w-6 h-6 rounded-full bg-sky-200 text-sky-700 text-sm font-bold hover:bg-sky-300 flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sky-800 text-sm">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeItem(item.id, item.size)}
                      className="text-rose-400 hover:text-rose-600 text-xs mt-1"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-sky-100 p-5">
            <div className="flex justify-between items-center mb-4">
              <span className="font-semibold text-sky-700">Total</span>
              <span className="text-xl font-bold text-sky-900">
                ${total.toFixed(2)}
              </span>
            </div>
            <button
              onClick={() => { setIsOpen(false); router.push("/checkout"); }}
              className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 rounded-xl transition-colors"
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
