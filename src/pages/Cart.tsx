import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { formatRupiah } from '../lib/utils';

export function Cart() {
  const items = useCartStore(s => s.items);
  const loading = useCartStore(s => s.loading);
  const updateQuantity = useCartStore(s => s.updateQuantity);
  const removeItem = useCartStore(s => s.removeItem);
  const clearCart = useCartStore(s => s.clearCart);
  const totalPrice = useCartStore(s => s.totalPrice());
  const totalItems = useCartStore(s => s.totalItems());

  if (items.length === 0) {
    return (
      <div className="page cart-page">
        <div className="page-header">
          <p className="section-tag">// keranjang belanja</p>
          <h1 className="page-title">Cart</h1>
        </div>
        <div className="empty-state">
          <span className="empty-icon">🛒</span>
          <p>Cart kamu masih kosong</p>
          <Link to="/products">
            <Button>Mulai Belanja →</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page cart-page">
      <div className="page-header">
        <p className="section-tag">// keranjang belanja</p>
        <h1 className="page-title">Cart <span className="cart-count-title">{totalItems} item</span></h1>
      </div>

      <div className="cart-layout">
        {/* Items List */}
        <div className="cart-items-section">
          <div className="cart-items-header">
            <span>Produk</span>
            <span>Qty</span>
            <span>Subtotal</span>
            <span></span>
          </div>

          {items.map(item => {
            const qtyLoading = loading[`qty-${item.id}`];
            const rmLoading  = loading[`rm-${item.id}`];
            const busy = qtyLoading || rmLoading;

            return (
              <Card
                key={item.id}
                className={[
                  'cart-item-row',
                  rmLoading  ? 'removing' : '',
                  qtyLoading ? 'updating' : '',
                ].join(' ')}
              >
                {/* Product info */}
                <div className="cart-item-product">
                  <span className="cart-item-emoji">{item.emoji}</span>
                  <div>
                    <Link to={`/products/${item.id}`} className="cart-item-name">{item.name}</Link>
                    <div className="cart-item-unit">{formatRupiah(item.price)} / pcs</div>
                  </div>
                </div>

                {/* Quantity controls */}
                <div className="qty-controls">
                  <button
                    className="qty-btn"
                    disabled={busy}
                    onClick={() => item.qty > 1
                      ? updateQuantity(item.id, item.qty - 1)
                      : removeItem(item.id)
                    }
                  >−</button>
                  <span className="qty-val">
                    {qtyLoading ? <span className="mini-spinner" /> : item.qty}
                  </span>
                  <button
                    className="qty-btn"
                    disabled={busy}
                    onClick={() => updateQuantity(item.id, item.qty + 1)}
                  >+</button>
                </div>

                {/* Subtotal */}
                <div className="cart-item-subtotal">
                  {formatRupiah(item.price * item.qty)}
                </div>

                {/* Remove */}
                <button
                  className="cart-item-remove"
                  disabled={busy}
                  onClick={() => removeItem(item.id)}
                  title="Hapus item"
                >
                  {rmLoading ? <span className="mini-spinner" /> : '×'}
                </button>

                {/* Loading bar */}
                {busy && <div className="item-progress-bar" />}
              </Card>
            );
          })}

          {/* Clear Cart */}
          <div className="cart-actions-bottom">
            <Link to="/products">
              <Button variant="ghost">← Lanjut Belanja</Button>
            </Link>
            <Button variant="danger" onClick={clearCart}>
              🗑 Kosongkan Cart
            </Button>
          </div>
        </div>

        {/* Order Summary */}
        <aside className="order-summary">
          <Card className="summary-card">
            <h2 className="summary-title">Ringkasan Pesanan</h2>

            <div className="summary-lines">
              {items.map(item => (
                <div key={item.id} className="summary-line">
                  <span className="summary-line-name">
                    {item.emoji} {item.name} ×{item.qty}
                  </span>
                  <span>{formatRupiah(item.price * item.qty)}</span>
                </div>
              ))}
            </div>

            <div className="summary-divider" />

            <div className="summary-total">
              <span>Total</span>
              <span className="total-value">{formatRupiah(totalPrice)}</span>
            </div>

            <div className="summary-meta">
              <div className="summary-meta-row">
                <span>Ongkir</span><span className="accent-text">Gratis</span>
              </div>
              <div className="summary-meta-row">
                <span>Item</span><span>{totalItems} pcs</span>
              </div>
            </div>

            <Button size="lg" className="checkout-btn">
              Checkout →
            </Button>
          </Card>
        </aside>
      </div>
    </div>
  );
}
