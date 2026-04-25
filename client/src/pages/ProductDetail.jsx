import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingCart, FiMinus, FiPlus, FiStar, FiArrowLeft, FiPackage } from 'react-icons/fi';
import { TbCheck } from 'react-icons/tb';
import ProductCard from '../components/ProductCard';
import { useProduct } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';

function StarRating({ value, count }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {[1,2,3,4,5].map(i => (
          <FiStar key={i} className={`w-4 h-4 ${i <= Math.round(value) ? 'text-yellow-500 fill-yellow-500' : 'text-foreground/20'}`} />
        ))}
      </div>
      <span className="text-sm font-semibold text-yellow-500">{value}</span>
      <span className="text-sm text-muted">({count?.toLocaleString()} reviews)</span>
    </div>
  );
}

export default function ProductDetail() {
  const { id } = useParams();
  const { product, related, loading } = useProduct(id);
  const { addItem } = useCart();
  const [qty, setQty]     = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const discount = product
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0;

  if (loading) {
    return (
      <div className="page-wrapper max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="aspect-square skeleton rounded-2xl" />
          <div className="space-y-4 pt-4">
            {[24,32,20,80,48].map((w,i) => (
              <div key={i} className={`skeleton h-${i===2?6:4} w-${w===80?'full':`${w}`} rounded-xl`} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="page-wrapper flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">🌑</p>
          <h2 className="text-2xl font-bold text-foreground mb-2">Product not found</h2>
          <Link to="/shop" className="btn-primary mt-4 inline-flex">Back to Shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-wrapper max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
      <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-muted hover:text-purple-500 transition-colors mb-8">
        <FiArrowLeft className="w-4 h-4" /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
        {/* Image */}
        <motion.div initial={{ opacity:0, x:-30 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.5 }}
          className="relative group"
        >
          <div className="aspect-square rounded-3xl overflow-hidden neon-border bg-surface">
            <img src={product.image} alt={product.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          {product.badge && <span className="absolute top-5 left-5 badge badge-purple text-sm px-3 py-1">{product.badge}</span>}
          {discount > 0 && <span className="absolute top-5 right-5 badge badge-pink text-sm px-3 py-1">-{discount}% OFF</span>}
        </motion.div>

        {/* Info */}
        <motion.div initial={{ opacity:0, x:30 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.5 }}
          className="flex flex-col gap-5 pt-2"
        >
          <div>
            <span className="text-sm text-purple-500 font-semibold">{product.category}</span>
            <h1 className="text-3xl sm:text-4xl font-black text-foreground mt-1 leading-tight">{product.title}</h1>
          </div>

          <StarRating value={product.rating} count={product.reviews} />

          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-black gradient-text">${product.price.toFixed(2)}</span>
            <span className="text-xl text-subtle line-through">${product.originalPrice.toFixed(2)}</span>
          </div>

          <p className="text-muted leading-relaxed">{product.description}</p>

          <div className="flex items-center gap-2">
            <FiPackage className={`w-4 h-4 ${product.stock < 20 ? 'text-red-500' : 'text-green-500'}`} />
            <span className={`text-sm font-medium ${product.stock < 20 ? 'text-red-500' : 'text-green-500'}`}>
              {product.stock < 20 ? `Only ${product.stock} left!` : 'In Stock'}
            </span>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted font-medium">Qty</span>
            <div className="flex items-center gap-2">
              <button id="detail-decrement" onClick={() => setQty(q => Math.max(1,q-1))}
                className="w-9 h-9 flex items-center justify-center rounded-xl glass hover:border-purple-500/40 text-foreground/70 hover:text-foreground transition-all duration-200"
              ><FiMinus className="w-4 h-4" /></button>
              <span className="w-8 text-center text-lg font-bold text-foreground">{qty}</span>
              <button id="detail-increment" onClick={() => setQty(q => Math.min(product.stock,q+1))}
                className="w-9 h-9 flex items-center justify-center rounded-xl glass hover:border-purple-500/40 text-foreground/70 hover:text-foreground transition-all duration-200"
              ><FiPlus className="w-4 h-4" /></button>
            </div>
          </div>

          {/* Add to cart */}
          <AnimatePresence mode="wait">
            {added ? (
              <motion.button key="added"
                initial={{ scale:0.9,opacity:0 }} animate={{ scale:1,opacity:1 }} exit={{ scale:0.9,opacity:0 }}
                className="btn-primary text-base py-4 px-8 w-full justify-center"
                style={{ background:'linear-gradient(135deg,#22c55e,#16a34a)' }}
              >
                <TbCheck className="w-5 h-5" /> Added to Cart!
              </motion.button>
            ) : (
              <motion.button key="add"
                initial={{ scale:0.9,opacity:0 }} animate={{ scale:1,opacity:1 }} exit={{ scale:0.9,opacity:0 }}
                id="detail-add-to-cart" onClick={handleAdd}
                className="btn-primary text-base py-4 px-8 w-full justify-center"
              >
                <FiShoppingCart className="w-5 h-5" /> Add to Cart — ${(product.price * qty).toFixed(2)}
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {related.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold text-foreground mb-8">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p,i)=><ProductCard key={p.id} product={p} index={i}/>)}
          </div>
        </section>
      )}
    </div>
  );
}
