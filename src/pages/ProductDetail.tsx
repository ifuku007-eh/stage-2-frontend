import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS, formatRupiah } from '../lib/utils';
import { useCartStore } from '../store/cartStore';
import { Button } from '../components/ui/button';

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === Number(id));
  const addToCart = useCartStore(s => s.addToCart);
  const loading = useCartStore(s => s.loading);
  const cartItem = useCartStore(s => s.items.find(i => i.id === Number(id)));

  if (!product) {
    return (
      <div className="page not-found">
        <span className="empty-icon">😵</span>
        <h2>Produk tidak ditemukan</h2>
        <Button onClick={() => navigate('/products')}>← Kembali</Button>
      </div>
    );
  }

  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id);

  return (
    <div className="page detail-page">
      <Link to="/products" className="back-link">← Kembali ke Products</Link>

      <div className="detail-layout">
        {/* Visual */}
        <div className="detail-visual">
          <div className="detail-emoji-wrap">
            <span className="detail-emoji">{product.emoji}</span>
          </div>
          <div className="detail-badge-row">
            <span className="badge">{product.category}</span>
            <span className="badge" style={{ color: product.stock < 10 ? '#ff4757' : '#2ed573', borderColor: product.stock < 10 ? '#ff4757' : '#2ed573' }}>
              Stok: {product.stock}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="detail-info">
          <h1 className="detail-title">{product.name}</h1>

          <div className="detail-rating">
            <span className="stars">{'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}</span>
            <span className="rating-val">{product.rating} / 5.0</span>
          </div>

          <p className="detail-desc">{product.description}</p>

          <div className="detail-price">{formatRupiah(product.price)}</div>

          {cartItem && (
            <div className="in-cart-notice">
              ✓ Sudah di cart — qty: <strong>{cartItem.qty}</strong>
              <Link to="/cart" className="go-cart-link">Lihat Cart →</Link>
            </div>
          )}

          <div className="detail-actions">
            <Button
              size="lg"
              loading={loading[`add-${product.id}`]}
              onClick={() => addToCart(product)}
            >
              {cartItem ? '+ Tambah Lagi' : '+ Tambahkan ke Cart'}
            </Button>
            <Link to="/cart">
              <Button size="lg" variant="secondary">Lihat Cart</Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="related-section">
          <p className="section-tag">// produk serupa</p>
          <div className="related-grid">
            {related.map(p => (
              <Link to={`/products/${p.id}`} key={p.id} className="related-card">
                <span className="related-emoji">{p.emoji}</span>
                <div>
                  <div className="related-name">{p.name}</div>
                  <div className="related-price">{formatRupiah(p.price)}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
