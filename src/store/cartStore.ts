import { create } from 'zustand';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  emoji: string;
  description: string;
  rating: number;
  stock: number;
}

export interface CartItem extends Product {
  qty: number;
}

interface LoadingMap {
  [key: string]: boolean;
}

interface CartStore {
  items: CartItem[];
  loading: LoadingMap;
  toasts: Toast[];

  addToCart: (product: Product) => Promise<void>;
  updateQuantity: (id: number, qty: number) => Promise<void>;
  removeItem: (id: number) => Promise<void>;
  clearCart: () => void;

  totalItems: () => number;
  totalPrice: () => number;

  addToast: (msg: string, type: Toast['type']) => void;
  removeToast: (id: number) => void;
}

export interface Toast {
  id: number;
  msg: string;
  type: 'success' | 'error' | 'info';
}

// ── Simulated API ──────────────────────────────────────────────────────────────
const fakeDelay = (ms: number) => new Promise(res => setTimeout(res, ms));

const fakeAPI = {
  addToCart: (item: Product) => fakeDelay(750).then(() => item),
  updateQty:  (id: number, qty: number) => fakeDelay(650).then(() => ({ id, qty })),
  remove:     (id: number) => fakeDelay(550).then(() => id),
};
// ──────────────────────────────────────────────────────────────────────────────

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  loading: {},
  toasts: [],

  totalItems: () => get().items.reduce((s, i) => s + i.qty, 0),
  totalPrice: () => get().items.reduce((s, i) => s + i.price * i.qty, 0),

  addToast: (msg, type) => {
    const id = Date.now();
    set(s => ({ toasts: [...s.toasts, { id, msg, type }] }));
    setTimeout(() => get().removeToast(id), 2800);
  },
  removeToast: (id) => set(s => ({ toasts: s.toasts.filter(t => t.id !== id) })),

  // ── ADD TO CART (Optimistic) ────────────────────────────────────────────────
  addToCart: async (product) => {
    const key = `add-${product.id}`;
    // Optimistic update
    set(s => {
      const exists = s.items.find(i => i.id === product.id);
      return {
        loading: { ...s.loading, [key]: true },
        items: exists
          ? s.items.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
          : [...s.items, { ...product, qty: 1 }],
      };
    });
    get().addToast(`${product.name} ditambahkan ✓`, 'success');

    try {
      await fakeAPI.addToCart(product);
    } catch {
      // Revert
      set(s => {
        const item = s.items.find(i => i.id === product.id);
        return {
          items: !item ? s.items
            : item.qty <= 1
              ? s.items.filter(i => i.id !== product.id)
              : s.items.map(i => i.id === product.id ? { ...i, qty: i.qty - 1 } : i),
        };
      });
      get().addToast(`Gagal menambahkan ${product.name}`, 'error');
    } finally {
      set(s => ({ loading: { ...s.loading, [key]: false } }));
    }
  },

  // ── UPDATE QUANTITY (Optimistic) ────────────────────────────────────────────
  updateQuantity: async (id, newQty) => {
    const key = `qty-${id}`;
    const prevQty = get().items.find(i => i.id === id)?.qty ?? 1;
    // Optimistic update
    set(s => ({
      loading: { ...s.loading, [key]: true },
      items: s.items.map(i => i.id === id ? { ...i, qty: newQty } : i),
    }));

    try {
      await fakeAPI.updateQty(id, newQty);
    } catch {
      // Revert
      set(s => ({ items: s.items.map(i => i.id === id ? { ...i, qty: prevQty } : i) }));
      get().addToast('Gagal update jumlah', 'error');
    } finally {
      set(s => ({ loading: { ...s.loading, [key]: false } }));
    }
  },

  // ── REMOVE ITEM (Optimistic) ────────────────────────────────────────────────
  removeItem: async (id) => {
    const key = `rm-${id}`;
    const item = get().items.find(i => i.id === id);
    if (!item) return;
    // Optimistic update
    set(s => ({
      loading: { ...s.loading, [key]: true },
      items: s.items.filter(i => i.id !== id),
    }));
    get().addToast(`${item.name} dihapus`, 'info');

    try {
      await fakeAPI.remove(id);
    } catch {
      // Revert
      set(s => ({ items: [...s.items, item] }));
      get().addToast('Gagal menghapus item', 'error');
    } finally {
      set(s => ({ loading: { ...s.loading, [key]: false } }));
    }
  },

  clearCart: () => {
    set({ items: [] });
    get().addToast('Cart dikosongkan', 'info');
  },
}));
