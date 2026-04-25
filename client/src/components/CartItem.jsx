import { motion } from 'framer-motion';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

export default function CartItem({ item }) {
  const { updateQty, removeItem } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:20 }}
      transition={{ duration:0.25 }}
      className="card p-4 flex gap-4 items-start"
    >
      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-surface-2">
        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted mb-0.5">{item.category}</p>
        <h3 className="text-sm font-semibold text-foreground line-clamp-2 mb-2">{item.title}</h3>
        <p className="text-sm font-bold text-purple-500">${item.price.toFixed(2)}</p>
      </div>

      <div className="flex flex-col items-end gap-3 flex-shrink-0">
        <button
          id={`remove-item-${item.id}`}
          onClick={() => removeItem(item.id)}
          className="p-1.5 rounded-lg text-foreground/30 hover:text-red-500 hover:bg-red-500/10 transition-all duration-200"
        >
          <FiTrash2 className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2">
          <button
            id={`decrement-${item.id}`}
            onClick={() => item.quantity === 1 ? removeItem(item.id) : updateQty(item.id, item.quantity - 1)}
            className="w-7 h-7 flex items-center justify-center rounded-lg glass hover:border-purple-500/40 text-foreground/70 hover:text-foreground transition-all duration-200"
          >
            <FiMinus className="w-3 h-3" />
          </button>
          <span className="w-6 text-center text-sm font-semibold text-foreground">{item.quantity}</span>
          <button
            id={`increment-${item.id}`}
            onClick={() => updateQty(item.id, item.quantity + 1)}
            className="w-7 h-7 flex items-center justify-center rounded-lg glass hover:border-purple-500/40 text-foreground/70 hover:text-foreground transition-all duration-200"
          >
            <FiPlus className="w-3 h-3" />
          </button>
        </div>

        <p className="text-sm font-bold text-foreground">${(item.price * item.quantity).toFixed(2)}</p>
      </div>
    </motion.div>
  );
}
