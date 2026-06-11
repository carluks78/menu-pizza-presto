import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Trash2, Plus, Minus, ChevronRight } from 'lucide-react';
import type { CartItem } from './types';

interface Props {
  cart: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

export function OrderSummary({ cart, onUpdateQty, onRemove, onCheckout }: Props) {
  const total = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="bg-red-600 px-6 py-5 text-white">
        <div className="flex items-center gap-3">
          <ShoppingCart className="w-6 h-6" />
          <h2 className="text-xl font-black">Ma commande</h2>
          {itemCount > 0 && (
            <span className="ml-auto bg-white text-red-600 font-black text-sm rounded-full w-7 h-7 flex items-center justify-center">
              {itemCount}
            </span>
          )}
        </div>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <AnimatePresence initial={false}>
          {cart.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-full py-16 text-gray-400"
            >
              <ShoppingCart className="w-16 h-16 mb-4 opacity-30" />
              <p className="font-semibold text-lg">Votre panier est vide</p>
              <p className="text-sm mt-1">Ajoutez des articles pour commencer</p>
            </motion.div>
          ) : (
            cart.map(item => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30, height: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="bg-gray-50 rounded-2xl p-3 flex gap-3"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                  onError={e => {
                    (e.target as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&h=400&fit=crop';
                  }}
                />
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-900 text-sm leading-tight truncate">
                    {item.product.name}
                  </p>
                  {item.selectedSize && (
                    <p className="text-xs text-gray-500">{item.selectedSize}</p>
                  )}
                  {item.selectedOptions.length > 0 && (
                    <p className="text-xs text-gray-500 truncate">
                      + {item.selectedOptions.join(', ')}
                    </p>
                  )}
                  <p className="font-black text-red-600 text-sm mt-1">
                    {(item.unitPrice * item.quantity).toFixed(2).replace('.', ',')}€
                  </p>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <button
                    onClick={() => onUpdateQty(item.id, 1)}
                    className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition-colors"
                  >
                    <Plus className="w-3 h-3" strokeWidth={3} />
                  </button>
                  <span className="font-black text-sm text-gray-800">{item.quantity}</span>
                  <button
                    onClick={() => item.quantity > 1 ? onUpdateQty(item.id, -1) : onRemove(item.id)}
                    className="w-7 h-7 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center hover:bg-gray-300 transition-colors"
                  >
                    {item.quantity > 1
                      ? <Minus className="w-3 h-3" strokeWidth={3} />
                      : <Trash2 className="w-3 h-3" strokeWidth={2.5} />
                    }
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      {cart.length > 0 && (
        <div className="p-4 border-t border-gray-100 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-gray-600 font-semibold">Total</span>
            <span className="text-2xl font-black text-gray-900">
              {total.toFixed(2).replace('.', ',')}€
            </span>
          </div>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={onCheckout}
            className="w-full bg-red-600 hover:bg-red-700 text-white rounded-2xl py-4 flex items-center justify-center gap-2 shadow-lg transition-colors"
          >
            <span className="font-black text-lg">Passer commande</span>
            <ChevronRight className="w-5 h-5" strokeWidth={3} />
          </motion.button>
        </div>
      )}
    </div>
  );
}
