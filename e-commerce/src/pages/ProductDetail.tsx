import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useProduct } from "@/hooks/useProducts";
import { useCart } from "@/store/cartStore";

export default function ProductDetail() {
  const { productId } = useParams();
  const { product, loading, error } = useProduct(Number(productId));
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <div className="grid sm:grid-cols-2 gap-8">
        <div className="h-96 bg-gray-100 rounded-xl animate-pulse" />
        <div className="space-y-4">
          <div className="h-8 bg-gray-100 rounded animate-pulse w-3/4" />
          <div className="h-4 bg-gray-100 rounded animate-pulse w-1/4" />
          <div className="h-24 bg-gray-100 rounded animate-pulse" />
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">😕</p>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Produk tidak ditemukan</h2>
        <p className="text-gray-500 mb-6">
          Produk dengan ID{" "}
          <span className="font-mono bg-gray-100 px-1 rounded">{productId}</span> tidak tersedia.
        </p>
        <Button asChild>
          <Link to="/products">← Kembali ke Produk</Link>
        </Button>
      </div>
    );
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
        <Link to="/" className="hover:text-gray-600">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-gray-600">Produk</Link>
        <span>/</span>
        <span className="text-gray-600 truncate max-w-xs">{product.title}</span>
      </div>

      <div className="grid sm:grid-cols-2 gap-8">
        {/* Gambar */}
        <Card>
          <CardContent className="p-8 flex items-center justify-center">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="max-h-80 object-contain"
            />
          </CardContent>
        </Card>

        {/* Info */}
        <div>
          <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded capitalize">
            {product.category}
          </span>
          <h1 className="text-2xl font-bold text-gray-900 mt-2 mb-1">{product.title}</h1>
          <p className="text-sm text-gray-400 mb-3">{product.brand}</p>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < Math.round(product.rating) ? "opacity-100" : "opacity-30"}>
                  ★
                </span>
              ))}
            </div>
            <span className="text-sm text-gray-500">
              {product.rating} · Stok: {product.stock}
            </span>
          </div>

          {/* Harga */}
          <p className="text-3xl font-bold text-blue-600 mb-4">${product.price.toFixed(2)}</p>

          {/* Deskripsi */}
          <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

          {/* Tombol */}
          <div className="flex gap-3">
            <Button className="flex-1" onClick={handleAddToCart}
              variant={added ? "secondary" : "default"}>
              {added ? "✓ Ditambahkan ke Keranjang" : "🛒 Tambah ke Keranjang"}
            </Button>
            <Button variant="outline" asChild>
              <Link to="/cart">Lihat Keranjang</Link>
            </Button>
          </div>

          {/* Info dynamic route */}
          <Card className="mt-6 border-orange-200 bg-orange-50">
            <CardContent className="pt-4 pb-4">
              <p className="text-sm text-orange-600">
                🔍 Dynamic Route — URL Parameter:{" "}
                <span className="font-mono font-bold">productId = {productId}</span>
              </p>
              <p className="text-xs text-orange-400 mt-1">
                Dibaca dengan <span className="font-mono">useParams()</span>, di-fetch dari{" "}
                <span className="font-mono">dummyjson.com/products/{productId}</span>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}