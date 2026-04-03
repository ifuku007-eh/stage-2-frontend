import { Outlet, NavLink, Link } from "react-router-dom";
import { useCart } from "@/store/cartStore";
import { Button } from "@/components/ui/button";

export default function Layout() {
  const { totalItems } = useCart();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-blue-600 flex items-center gap-2">
            🛍️ TokoKita
          </Link>

          <nav className="flex items-center gap-1">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                  isActive
                    ? "text-blue-600 bg-blue-50"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/products"
              className={({ isActive }) =>
                `px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                  isActive
                    ? "text-blue-600 bg-blue-50"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                }`
              }
            >
              Produk
            </NavLink>
          </nav>

          <Button variant="outline" asChild>
            <Link to="/cart" className="flex items-center gap-2">
              🛒 Keranjang
              {totalItems > 0 && (
                <span className="bg-blue-600 text-white text-xs rounded-full px-1.5 py-0.5">
                  {totalItems}
                </span>
              )}
            </Link>
          </Button>
        </div>
      </header>

      {/* INI YANG PENTING — child route dirender di sini */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-gray-200 py-6 mt-10">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-400">
          © 2025 TokoKita — CP2 E-Commerce · React Router · Tailwind · ShadCN UI
        </div>
      </footer>
    </div>
  );
}