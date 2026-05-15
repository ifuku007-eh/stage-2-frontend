import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '../../store/cartStore';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const totalItems = useCartStore(s => s.totalItems());
  const toasts = useCartStore(s => s.toasts);
  const removeToast = useCartStore(s => s.removeToast);
  const { pathname } = useLocation();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/products', label: 'Products' },
    { to: '/cart', label: 'Cart' },
  ];

  return (
    <div className="layout">
      <nav className="navbar">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🛍️</span>
          <span className="brand-text">ShopNext</span>
        </Link>

        <div className="navbar-links">
          {navLinks.map(l => (
            <Link
              key={l.to}
              to={l.to}
              className={['nav-link', pathname === l.to ? 'active' : ''].join(' ')}
            >
              {l.label === 'Cart' ? (
                <span className="cart-link">
                  Cart
                  {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
                </span>
              ) : l.label}
            </Link>
          ))}
        </div>
      </nav>

      <main className="main-content">{children}</main>

      <footer className="footer">
        <p>ShopNext © 2025 — Built with React + Vite + Zustand</p>
      </footer>

      {/* Toast Notifications */}
      <div className="toast-container">
        {toasts.map(t => (
          <div
            key={t.id}
            className={`toast toast--${t.type}`}
            onClick={() => removeToast(t.id)}
          >
            <span className="toast-icon">
              {t.type === 'success' ? '✓' : t.type === 'error' ? '✕' : 'ℹ'}
            </span>
            {t.msg}
          </div>
        ))}
      </div>
    </div>
  );
}
