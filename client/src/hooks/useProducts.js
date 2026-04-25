import { useState, useEffect } from 'react';
import axios from 'axios';
import fallbackProducts from '../data/products';

export function useProducts(params = {}) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    const fetchProducts = async () => {
      // Artificial delay for skeleton UX
      await new Promise(r => setTimeout(r, 800));
      if (cancelled) return;

      try {
        const { data } = await axios.get('/api/products', { params });
        if (!cancelled) setProducts(data);
      } catch (err) {
        if (!cancelled) {
          // Fall back to static data if API isn't running
          let filtered = [...fallbackProducts];
          if (params.category && params.category !== 'All') {
            filtered = filtered.filter(p => p.category === params.category);
          }
          if (params.search) {
            const q = params.search.toLowerCase();
            filtered = filtered.filter(p =>
              p.title.toLowerCase().includes(q) ||
              p.category.toLowerCase().includes(q)
            );
          }
          setProducts(filtered);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchProducts();
    return () => { cancelled = true; };
  }, [params.category, params.search, params.minPrice, params.maxPrice]);

  return { products, loading, error };
}

export function useProduct(id) {
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setLoading(true);

    const fetchProduct = async () => {
      await new Promise(r => setTimeout(r, 600));
      if (cancelled) return;
      try {
        const { data } = await axios.get(`/api/products/${id}`);
        if (!cancelled) {
          setProduct(data);
          // Fetch related (same category)
          const { data: all } = await axios.get('/api/products', { params: { category: data.category } });
          setRelated(all.filter(p => p.id !== data.id).slice(0, 4));
        }
      } catch {
        const fallback = fallbackProducts.find(p => p.id === parseInt(id));
        if (!cancelled && fallback) {
          setProduct(fallback);
          setRelated(fallbackProducts.filter(p => p.category === fallback.category && p.id !== fallback.id).slice(0, 4));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchProduct();
    return () => { cancelled = true; };
  }, [id]);

  return { product, related, loading };
}
