import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiZap } from 'react-icons/fi';
import { TbStars } from 'react-icons/tb';
import ParticleBackground from '../components/ParticleBackground';
import ProductCard from '../components/ProductCard';
import ProductSkeleton from '../components/ProductSkeleton';
import { useProducts } from '../hooks/useProducts';

const categories = [
  { name:'Electronics', emoji:'⚡', to:'/shop?category=Electronics' },
  { name:'Clothing',    emoji:'👗', to:'/shop?category=Clothing' },
  { name:'Accessories', emoji:'💎', to:'/shop?category=Accessories' },
  { name:'Key Chains',  emoji:'🔑', to:'/shop?category=Key Chains' },
  { name:'Make Up',     emoji:'💄', to:'/shop?category=Make Up' },
  { name:'Books',       emoji:'📚', to:'/shop?category=Books' },
  { name:'Fashion',     emoji:'✨', to:'/shop?category=Fashion' },
  { name:'Home',        emoji:'🌙', to:'/shop?category=Home' },
  { name:'Sports',      emoji:'🚀', to:'/shop?category=Sports' },
  { name:'Dog Foods',   emoji:'🐾', to:'/shop?category=Dog Foods' },
];

const stats = [
  { value:'30+', label:'Products' },
  { value:'98%', label:'Satisfaction' },
  { value:'50+', label:'Brands' },
  { value:'24/7', label:'Support' },
];

export default function Home() {
  const { products, loading } = useProducts({});
  const featured = products.slice(0, 4);

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <ParticleBackground />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg/10 to-bg pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <motion.div initial={{ opacity:0, y:40 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7 }} className="max-w-3xl">
            <motion.span
              initial={{ opacity:0, scale:0.8 }} animate={{ opacity:1, scale:1 }} transition={{ delay:0.2 }}
              className="inline-flex items-center gap-2 badge badge-purple mb-6 text-sm px-3 py-1"
            >
              <TbStars className="w-4 h-4" />
              Explore the cosmos of premium products
            </motion.span>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-none mb-6 tracking-tight">
              Shop the{' '}
              <span className="gradient-text">Cosmos</span>
              <br />
              <span className="text-foreground/90">with LunaMart</span>
            </h1>

            <p className="text-lg text-muted leading-relaxed mb-10 max-w-xl">
              Premium products curated for the modern explorer — electronics, fashion, beauty, books and more. Your universe of choice awaits.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/shop" id="hero-shop-btn" className="btn-primary text-base px-8 py-4">
                Start Exploring <FiArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/shop?category=Electronics" id="hero-electronics-btn" className="btn-secondary text-base px-8 py-4">
                <FiZap className="w-5 h-5" /> Top Electronics
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.5, duration:0.5 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {stats.map(s => (
              <div key={s.label} className="glass rounded-2xl p-5 text-center">
                <p className="text-3xl font-black gradient-text">{s.value}</p>
                <p className="text-sm text-muted mt-1">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <p className="text-sm text-purple-500 font-semibold uppercase tracking-widest mb-2">Browse by</p>
            <h2 className="text-3xl font-bold text-foreground">Categories</h2>
          </div>
          <Link to="/shop" className="text-sm text-purple-500 hover:text-purple-400 flex items-center gap-1 transition-colors">
            View all <FiArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity:0, scale:0.9 }} whileInView={{ opacity:1, scale:1 }} viewport={{ once:true }}
              transition={{ delay: i * 0.06 }}
            >
              <Link
                to={cat.to}
                id={`category-${cat.name.toLowerCase().replace(' ','-')}`}
                className="group flex flex-col items-center justify-center gap-3 p-6 rounded-2xl card hover:border-purple-500/40 hover:shadow-neon hover:-translate-y-1 transition-all duration-300"
              >
                <span className="text-3xl">{cat.emoji}</span>
                <span className="text-xs font-semibold text-foreground/70 group-hover:text-purple-500 transition-colors text-center">{cat.name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <motion.div
          initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <p className="text-sm text-purple-500 font-semibold uppercase tracking-widest mb-2">Handpicked</p>
            <h2 className="text-3xl font-bold text-foreground">Featured Products</h2>
          </div>
          <Link to="/shop" className="text-sm text-purple-500 hover:text-purple-400 flex items-center gap-1 transition-colors">
            See all <FiArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading
            ? Array.from({length:4}).map((_,i)=><ProductSkeleton key={i}/>)
            : featured.map((p,i)=><ProductCard key={p.id} product={p} index={i}/>)
          }
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <motion.div
          initial={{ opacity:0, scale:0.97 }} whileInView={{ opacity:1, scale:1 }} viewport={{ once:true }}
          className="relative rounded-3xl overflow-hidden p-12 text-center neon-border"
          style={{ background:'linear-gradient(135deg,rgba(168,85,247,0.08),rgba(124,58,237,0.08),rgba(236,72,153,0.05))' }}
        >
          <h2 className="text-4xl font-black gradient-text mb-4">Ready to Launch?</h2>
          <p className="text-muted mb-8 max-w-md mx-auto">Explore our full catalogue and find something out of this world.</p>
          <Link to="/shop" id="cta-shop-btn" className="btn-primary text-base px-10 py-4 inline-flex">
            Shop Now <FiArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
