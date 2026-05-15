import { Link } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { PRODUCTS } from '../lib/utils';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { formatRupiah } from '../lib/utils';

export function Home() {
  const addToCart = useCartStore(s => s.addToCart);
  const loading = useCartStore(s => s.loading);
  const featured = PRODUCTS.slice(0, 4);

  return (
    <div className="page home-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">// checkpoint 2 — cart management</span>
          <h1 className="hero-title">
            Next-level<br />
            <span className="accent">Shopping</span>
            <br />Experience
          </h1>
          <p className="hero-desc">
            React Context API · Optimistic UI · Real-time Cart · CRUD Operations
          </p>
          <div className="hero-actions">
            <Link to="/products">
              <Button size="lg">Lihat Semua Produk →</Button>
            </Link>
            <Link to="/cart">
              <Button size="lg" variant="ghost">Buka Cart</Button>
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-blob" />
          <div className="hero-emoji-grid">
            {PRODUCTS.map((p, i) => (
              <span key={p.id} className="hero-emoji" style={{ animationDelay: `${i * 0.15}s` }}>
                {p.emoji}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <p className="section-tag">// fitur utama</p>
        <div className="features-grid">
          {[
            { icon: '⚡', title: 'Optimistic Update', desc: 'UI update instan sebelum API selesai, rollback otomatis jika gagal.' },
            { icon: '🔄', title: 'Loading States', desc: 'Setiap operasi CRUD punya spinner dan loading indicator tersendiri.' },
            { icon: '🌐', title: 'Global State', desc: 'Zustand mengelola cart state secara global di semua halaman.' },
            { icon: '🛡️', title: 'Error Handling', desc: 'Revert otomatis dan toast notification jika API call gagal.' },
          ].map(f => (
            <Card key={f.title} className="feature-card">
              <span className="feature-icon">{f.icon}</span>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-section">
        <div className="section-header">
          <p className="section-tag">// produk unggulan</p>
          <Link to="/products" className="see-all-link">Lihat semua →</Link>
        </div>
        <div className="products-grid">
          {featured.map(p => (
            <Card key={p.id} className="product-card" hoverable>
              <Link to={`/products/${p.id}`} className="product-link">
                <span className="product-emoji">{p.emoji}</span>
                <div className="product-category">{p.category}</div>
                <h3 className="product-name">{p.name}</h3>
                <div className="product-rating">
                  {'★'.repeat(Math.round(p.rating))}{'☆'.repeat(5 - Math.round(p.rating))}
                  <span>{p.rating}</span>
                </div>
              </Link>
              <div className="product-footer">
                <span className="product-price">{formatRupiah(p.price)}</span>
                <Button
                  size="sm"
                  loading={loading[`add-${p.id}`]}
                  onClick={() => addToCart(p)}
                >
                  + Cart
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
