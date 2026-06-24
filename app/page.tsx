import Header from "./components/Header";
import CartDrawer from "./components/CartDrawer";
import ProductCard from "./components/ProductCard";

const products = [
  {
    id: "mask",
    name: "Snorkel Mask",
    description:
      "Crystal-clear tempered glass lens with a watertight silicone seal. See every coral and tropical fish in vivid detail.",
    price: 34.99,
    emoji: "🤿",
    image:
      "https://images.unsplash.com/photo-1524070600608-41d598325be8?fm=jpg&q=80&w=600&auto=format&fit=crop",
    hasSizes: true,
  },
  {
    id: "flippers",
    name: "Flippers",
    description:
      "Lightweight, flexible fins designed for efficient propulsion. Perfect for snorkeling, swimming, or just messing around in the waves.",
    price: 29.99,
    emoji: "🏊",
    image:
      "https://images.unsplash.com/photo-1515459386663-33a27194bc2a?fm=jpg&q=80&w=600&auto=format&fit=crop",
    hasSizes: true,
  },
  {
    id: "sunscreen",
    name: "Reef-Safe Sunscreen",
    description:
      "SPF 50+ mineral sunscreen that's gentle on your skin and safe for coral reefs. Water-resistant for up to 80 minutes.",
    price: 14.99,
    emoji: "☀️",
    image:
      "https://images.unsplash.com/photo-1698906821280-34072d3ac1be?fm=jpg&q=80&w=600&auto=format&fit=crop",
    hasSizes: false,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <CartDrawer />

      {/* Hero */}
      <section
        className="relative text-white py-24 px-6 text-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, #0369a1 0%, #0ea5e9 50%, #38bdf8 100%)",
        }}
      >
        <div className="absolute bottom-0 left-0 right-0 h-16 opacity-20">
          <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="w-full h-full">
            <path
              d="M0,30 C300,60 600,0 900,30 C1050,45 1150,20 1200,30 L1200,60 L0,60 Z"
              fill="white"
            />
          </svg>
        </div>
        <div className="relative max-w-2xl mx-auto">
          <p className="text-sky-200 text-sm uppercase tracking-widest mb-3">
            🌴 Dive into summer
          </p>
          <h2 className="text-5xl font-extrabold mb-4 leading-tight">
            Gear Up for<br />the Ocean
          </h2>
          <p className="text-sky-100 text-lg">
            Everything you need for a perfect day underwater — snorkel masks,
            flippers, and reef-safe sunscreen.
          </p>
        </div>
      </section>

      {/* Products */}
      <main className="flex-1 max-w-6xl mx-auto px-6 py-16 w-full">
        <h2 className="text-2xl font-bold text-sky-800 mb-8 text-center">
          Our Products
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-sky-800 text-sky-200 text-center py-6 text-sm">
        <p>🌊 Rusti Shack Ocean Gear — Making waves since 2024</p>
      </footer>
    </div>
  );
}
