import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts, type SortKey } from '../hooks/useProducts';
import { useCartStore } from '../store/cartStore';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { formatRupiah } from '../lib/utils';

export function Products() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState<SortKey>('name');

  const { products, loading: fetching, categories } = useProducts(search, category, sort);
  const addToCart = useCartStore(s => s.addToCart);
  const loading = useCartStore(s => s.loading);

  return (
    <div className="page products-page">
      <div className="page-header">
        <p className="section-tag">// semua produk</p>
        <h1 className="page-title">Products</h1>
      </div>

      {/* Toolbar */}
      <div className="products-toolbar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Cari produk..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="search-input"
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch('')}>×</button>
          )}
        </div>

        <div className="filter-group">
          {categories.map(cat => (
            <button
              key={cat}
              className={['filter-btn', category === cat ? 'active' : ''].join(' ')}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          className="sort-select"
          value={sort}
          onChange={e => setSort(e.target.value as SortKey)}
        >
          <option value="name">Sort: Nama</option>
          <option value="price-asc">Sort: Harga ↑</option>
          <option value="price-desc">Sort: Harga ↓</option>
          <option value="rating">Sort: Rating</option>
        </select>
      </div>

      {/* Results count */}
      <p className="results-count">
        {fetching ? 'Memuat...' : `${products.length} produk ditemukan`}
      </p>

      {/* Grid */}
      {fetching ? (
        <div className="products-grid">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="product-card skeleton" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">🔍</span>
          <p>Tidak ada produk yang cocok</p>
          <Button variant="ghost" onClick={() => { setSearch(''); setCategory('All'); }}>
            Reset Filter
          </Button>
        </div>
      ) : (
        <div className="products-grid">
          {products.map(p => (
            <Card key={p.id} className="product-card" hoverable>
              <Link to={`/products/${p.id}`} className="product-link">
                <span className="product-emoji">{p.emoji}</span>
                <div className="product-meta">
                  <span className="product-category">{p.category}</span>
                  <span className="product-stock" style={{ color: p.stock < 10 ? '#ff4757' : '#2ed573' }}>
                    Stok: {p.stock}
                  </span>
                </div>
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
      )}
    </div>
  );
}
