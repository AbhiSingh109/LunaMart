import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingBag, FiArrowLeft, FiTrash2 } from 'react-icons/fi';
import { TbLock } from 'react-icons/tb';
import CartItem from '../components/CartItem';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, subtotal, tax, total, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="page-wrapper flex items-center justify-center pt-24">
        <motion.div initial={{ opacity:0,scale:0.9 }} animate={{ opacity:1,scale:1 }} className="text-center max-w-sm mx-auto px-4">
          <div className="w-24 h-24 rounded-full glass flex items-center justify-center mx-auto mb-6">
            <FiShoppingBag className="w-10 h-10 text-purple-500" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-3">Your cart is empty</h1>
          <p className="text-muted mb-8">Looks like you haven't added anything yet. Explore our cosmos of products!</p>
          <Link to="/shop" id="empty-cart-shop-btn" className="btn-primary">Start Shopping</Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="page-wrapper max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-muted hover:text-purple-500 transition-colors mb-3">
            <FiArrowLeft className="w-4 h-4" /> Continue Shopping
          </Link>
          <h1 className="text-4xl font-black text-foreground">
            Your Cart <span className="text-muted text-2xl font-normal">({items.length} item{items.length!==1?'s':''})</span>
          </h1>
        </div>
        <button id="clear-cart-btn" onClick={clearCart}
          className="flex items-center gap-2 text-sm text-foreground/40 hover:text-red-500 transition-colors duration-200"
        >
          <FiTrash2 className="w-4 h-4" /> Clear all
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence>
            {items.map(item => <CartItem key={item.id} item={item} />)}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} className="card p-6 sticky top-24">
            <h2 className="text-lg font-bold text-foreground mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6">
              {items.map(item => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-muted line-clamp-1 flex-1 mr-2">{item.title} × {item.quantity}</span>
                  <span className="text-foreground font-medium flex-shrink-0">${(item.price*item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-purple-500/10 pt-4 space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Subtotal</span>
                <span className="text-foreground">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Tax (8%)</span>
                <span className="text-foreground">${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Shipping</span>
                <span className="text-green-500 font-medium">FREE</span>
              </div>
            </div>

            <div className="flex justify-between items-center mb-6 p-4 rounded-xl"
              style={{ background:'rgba(168,85,247,0.08)', border:'1px solid rgba(168,85,247,0.2)' }}
            >
              <span className="font-bold text-foreground">Total</span>
              <span className="text-2xl font-black gradient-text">${total.toFixed(2)}</span>
            </div>

            <button id="checkout-btn" className="btn-primary w-full justify-center text-base py-4"
              onClick={() => alert('Checkout coming soon! 🚀')}
            >
              <TbLock className="w-5 h-5" /> Secure Checkout
            </button>

            <p className="text-center text-xs text-muted mt-4">
              🔒 256-bit SSL encryption · Free returns · Cosmic guarantee
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
