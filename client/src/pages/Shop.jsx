import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch, FiFilter, FiX } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import ProductSkeleton from '../components/ProductSkeleton';
import { useProducts } from '../hooks/useProducts';

const CATEGORIES = ['All','Electronics','Clothing','Accessories','Key Chains','Make Up','Books','Fashion','Home','Sports','Dog Foods'];
const SORT_OPTIONS = [
  { value:'default',    label:'Featured' },
  { value:'price-asc',  label:'Price: Low → High' },
  { value:'price-desc', label:'Price: High → Low' },
  { value:'rating',     label:'Top Rated' },
];

function sortProducts(products, sort) {
  const arr = [...products];
  if (sort === 'price-asc')  return arr.sort((a,b) => a.price - b.price);
  if (sort === 'price-desc') return arr.sort((a,b) => b.price - a.price);
  if (sort === 'rating')     return arr.sort((a,b) => b.rating - a.rating);
  return arr;
}

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch]       = useState('');
  const [sort, setSort]           = useState('default');
  const [maxPrice, setMaxPrice]   = useState(400);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const categoryParam = searchParams.get('category') || 'All';
  const { products, loading } = useProducts({ category: categoryParam === 'All' ? undefined : categoryParam, search });
  const sorted = sortProducts(products.filter(p => p.price <= maxPrice), sort);

  const setCategory = (cat) => {
    const params = new URLSearchParams(searchParams);
    if (cat === 'All') params.delete('category'); else params.set('category', cat);
    setSearchParams(params);
    setSidebarOpen(false);
  };

  return (
    <div className="page-wrapper max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="mb-8">
        <p className="text-sm text-purple-500 font-semibold uppercase tracking-widest mb-1">Discover</p>
        <h1 className="text-4xl font-black text-foreground">Shop</h1>
      </motion.div>

      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className={`
          fixed inset-y-0 left-0 z-40 w-72 pt-20 p-6 glass-strong border-r border-purple-500/10 overflow-y-auto
          transform transition-transform duration-300
          lg:relative lg:inset-auto lg:z-auto lg:w-56 lg:pt-0 lg:p-0 lg:border-none lg:flex-shrink-0 lg:translate-x-0
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden absolute top-20 right-4 p-2 rounded-lg glass text-foreground/50 hover:text-foreground">
            <FiX className="w-4 h-4" />
          </button>

          <div className="space-y-8">
            {/* Categories */}
            <div>
              <h3 className="text-xs font-semibold text-foreground/50 uppercase tracking-widest mb-3">Categories</h3>
              <div className="space-y-1 max-h-72 overflow-y-auto pr-1">
                {CATEGORIES.map(cat => (
                  <button key={cat} id={`filter-cat-${cat.toLowerCase().replace(' ','-')}`}
                    onClick={() => setCategory(cat)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                      categoryParam === cat
                        ? 'bg-purple-500/15 text-purple-500 border border-purple-500/30'
                        : 'text-foreground/60 hover:text-foreground hover:bg-foreground/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div>
              <h3 className="text-xs font-semibold text-foreground/50 uppercase tracking-widest mb-3">
                Max Price: ${maxPrice}
              </h3>
              <input id="price-max-filter" type="range" min={0} max={400} step={10} value={maxPrice}
                onChange={e => setMaxPrice(parseInt(e.target.value))}
                className="w-full accent-purple-500"
              />
              <div className="flex justify-between text-xs text-muted mt-1"><span>$0</span><span>$400</span></div>
            </div>

            {/* Sort */}
            <div>
              <h3 className="text-xs font-semibold text-foreground/50 uppercase tracking-widest mb-3">Sort by</h3>
              <div className="space-y-1">
                {SORT_OPTIONS.map(opt => (
                  <button key={opt.value} id={`sort-${opt.value}`} onClick={() => setSort(opt.value)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                      sort === opt.value
                        ? 'bg-purple-500/15 text-purple-500 border border-purple-500/30'
                        : 'text-foreground/60 hover:text-foreground hover:bg-foreground/5'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {sidebarOpen && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

        {/* Main */}
        <div className="flex-1 min-w-0">
          <div className="flex gap-3 mb-6">
            <div className="relative flex-1">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
              <input id="shop-search" type="text" placeholder="Search products…" value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none"
                style={{ background:'rgb(var(--color-surface))', border:'1px solid var(--glass-border)', color:'rgb(var(--color-foreground))' }}
              />
            </div>
            <button id="filter-toggle" onClick={() => setSidebarOpen(true)}
              className="lg:hidden btn-secondary px-4 py-2.5 text-sm gap-2"
            >
              <FiFilter className="w-4 h-4" /> Filters
            </button>
          </div>

          <p className="text-sm text-muted mb-5">
            {loading ? 'Loading…' : `${sorted.length} product${sorted.length !== 1 ? 's' : ''} found`}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {loading
              ? Array.from({length:6}).map((_,i)=><ProductSkeleton key={i}/>)
              : sorted.length > 0
                ? sorted.map((p,i)=><ProductCard key={p.id} product={p} index={i}/>)
                : (
                  <div className="col-span-full text-center py-20">
                    <p className="text-4xl mb-4">🌑</p>
                    <p className="text-foreground font-semibold mb-2">No products found</p>
                    <p className="text-muted text-sm">Try adjusting your filters or search</p>
                  </div>
                )
            }
          </div>
        </div>
      </div>
    </div>
  );
}
