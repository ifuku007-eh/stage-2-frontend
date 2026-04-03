import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/store/cartStore";

export default function Cart() {
  const { items, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-6xl mb-4">🛒</p>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Keranjang Kosong</h2>
        <p className="text-gray-500 mb-6">Belum ada produk di keranjangmu.</p>
        <Button asChild>
          <Link to="/products">Mulai Belanja</Link>
        </Button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Keranjang ({totalItems} item)</h1>
        <Button variant="ghost" size="sm" onClick={clearCart} className="text-red-500 hover:text-red-600">
          Kosongkan
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {items.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-4 flex gap-4">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-20 h-20 object-contain flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-400 capitalize">{item.category}</p>
                  <p className="text-sm font-medium text-gray-800 line-clamp-2 mb-2">{item.title}</p>
                  <p className="text-blue-600 font-bold mb-3">${item.price.toFixed(2)}</p>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-7 w-7 text-sm"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</Button>
                    <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                    <Button variant="outline" size="icon" className="h-7 w-7 text-sm"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</Button>
                    <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-600 ml-2"
                      onClick={() => removeFromCart(item.id)}>Hapus</Button>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div>
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <h2 className="font-semibold text-gray-800 mb-4">Ringkasan Pesanan</h2>
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({totalItems} item)</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Ongkos Kirim</span>
                  <span className="text-green-600">Gratis</span>
                </div>
                <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-gray-900">
                  <span>Total</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>
              <Button className="w-full mb-2">Checkout</Button>
              <Button variant="outline" className="w-full" asChild>
                <Link to="/products">← Lanjut Belanja</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}