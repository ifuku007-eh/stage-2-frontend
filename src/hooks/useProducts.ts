import { useState, useEffect, useMemo } from 'react';
import { PRODUCTS } from '../lib/utils';
import type { Product } from '../store/cartStore';

export type SortKey = 'name' | 'price-asc' | 'price-desc' | 'rating';

export function useProducts(searchQuery: string = '', category: string = 'All', sort: SortKey = 'name') {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);

  // Simulate initial fetch
  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      setProducts(PRODUCTS);
      setLoading(false);
    }, 600);
    return () => clearTimeout(t);
  }, []);

  const categories = useMemo(() => ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))], []);

  const filtered = useMemo(() => {
    let list = products.filter(p => {
      const q = searchQuery.toLowerCase();
      const matchSearch = p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      const matchCat = category === 'All' || p.category === category;
      return matchSearch && matchCat;
    });

    switch (sort) {
      case 'price-asc':  list = [...list].sort((a, b) => a.price - b.price); break;
      case 'price-desc': list = [...list].sort((a, b) => b.price - a.price); break;
      case 'rating':     list = [...list].sort((a, b) => b.rating - a.rating); break;
      default:           list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [products, searchQuery, category, sort]);

  return { products: filtered, loading, categories };
}
