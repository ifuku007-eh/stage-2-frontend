import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useProducts } from "@/hooks/useProducts";

const categories = [
  { label: "Electronics", icon: "💻", value: "electronics" },
  { label: "Jewelery", icon: "💍", value: "jewelery" },
  { label: "Men's Clothing", icon: "👔", value: "men's clothing" },
  { label: "Women's Clothing", icon: "👗", value: "women's clothing" },
];

export default function Home() {
  const { products, loading } = useProducts();
  const featured = products.slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-10 mb-10 text-white">
        <p className="text-blue-200 text-sm font-medium mb-2 uppercase tracking-widest">
          Selamat Datang
        </p>
        <h1 className="text-4xl font-bold mb-3">
          Belanja Mudah,<br />Harga Terbaik 🛍️
        </h1>
        <p className="text-blue-100 mb-6 max-w-md">
          Temukan ribuan produk pilihan dari berbagai kategori dengan harga terjangkau.
        </p>
        <div className="flex gap-3">
          <Button asChild className="bg-white text-blue-600 hover:bg-blue-50">
            <Link to="/products">Lihat Semua Produk</Link>
          </Button>
          <Button asChild variant="outline" className="border-white text-blue-600 hover:bg-blue-50">
            <Link to="/cart">Keranjang Saya</Link>
          </Button>
        </div>
      </div>

      {/* Kategori */}
      <div className="mb-10">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Kategori</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.value}
              to={`/products?category=${encodeURIComponent(cat.value)}`}
            >
              <Card className="text-center py-5 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer">
                <CardContent className="pt-0 pb-0">
                  <div className="text-3xl mb-2">{cat.icon}</div>
                  <p className="text-sm font-medium text-gray-700">{cat.label}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Produk Unggulan */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Produk Unggulan</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link to="/products">Lihat Semua →</Link>
          </Button>
        </div>

        {loading && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-64 rounded-lg bg-gray-100 animate-pulse" />
            ))}
          </div>
        )}

        {!loading && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {featured.map((product) => (
              <Link key={product.id} to={`/products/${product.id}`}>
                <Card className="hover:shadow-md transition-all h-full">
                  <CardContent className="p-4">
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="w-full h-40 object-contain mb-3"
                    />
                    <p className="text-xs text-gray-400 capitalize mb-1">
                      {product.category}
                    </p>
                    <p className="text-sm font-medium text-gray-800 line-clamp-2 mb-2">
                      {product.title}
                    </p>
                    <p className="text-blue-600 font-bold">
                      ${product.price.toFixed(2)}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}