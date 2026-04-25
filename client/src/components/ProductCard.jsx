import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiStar, FiShoppingCart } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const badgeColors = {
  'Best Seller':'badge-purple', Hot:'badge-pink', New:'badge-blue',
  Sale:'badge-pink', Premium:'badge-purple', Popular:'badge-blue',
};

function StarRating({ value }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(i => (
        <FiStar key={i}
          className={`w-3.5 h-3.5 ${i <= Math.round(value) ? 'text-yellow-500 fill-yellow-500' : 'text-foreground/20'}`}
        />
      ))}
    </div>
  );
}

export default function ProductCard({ product, index = 0 }) {
  const { addItem } = useCart();

  const handleAdd = (e) => { e.preventDefault(); addItem(product); };
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <motion.div
      initial={{ opacity:0, y:30 }}
      animate={{ opacity:1, y:0 }}
      transition={{ duration:0.4, delay: index * 0.05 }}
    >
      <Link to={`/product/${product.id}`} className="block group">
        <div className="card overflow-hidden">
          {/* Image */}
          <div className="relative overflow-hidden aspect-square bg-surface-2">
            <img
              src={product.image} alt={product.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            {product.badge && (
              <span className={`absolute top-3 left-3 badge ${badgeColors[product.badge] || 'badge-purple'}`}>
                {product.badge}
              </span>
            )}
            {discount > 0 && (
              <span className="absolute top-3 right-3 badge badge-pink">-{discount}%</span>
            )}
            <button
              id={`add-to-cart-${product.id}`}
              onClick={handleAdd}
              className="absolute bottom-3 left-1/2 -translate-x-1/2 btn-primary text-sm py-2 px-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 whitespace-nowrap"
            >
              <FiShoppingCart className="w-4 h-4" /> Add to Cart
            </button>
          </div>

          {/* Info */}
          <div className="p-4">
            <p className="text-xs text-muted mb-1">{product.category}</p>
            <h3 className="text-sm font-semibold text-foreground leading-snug mb-2 line-clamp-2 group-hover:text-purple-500 transition-colors duration-200">
              {product.title}
            </h3>
            <div className="flex items-center gap-2 mb-3">
              <StarRating value={product.rating} />
              <span className="text-xs text-muted">({product.reviews.toLocaleString()})</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold text-foreground">${product.price.toFixed(2)}</span>
              <span className="text-sm text-subtle line-through">${product.originalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
