import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import type { Product } from './types';

interface Props {
  product: Product | null;
  onClose: () => void;
}

const badgeColors: Record<string, string> = {
  ÉPICÉ: 'bg-red-500',
  VÉGÉ: 'bg-green-500',
  POPULAIRE: 'bg-amber-500',
  SPÉCIAL: 'bg-purple-500',
  SUPRÊME: 'bg-yellow-400 text-gray-900',
  NOUVEAU: 'bg-blue-500',
  PERSO: 'bg-cyan-500',
};

export function ProductModal({ product, onClose }: Props) {
  return (
    <AnimatePresence>
      {product && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 bg-black/60 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Sheet */}
          <motion.div
            key="sheet"
            className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl overflow-hidden"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
          >
            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-gray-200" />
            </div>

            {/* Image */}
            <div className="relative mx-4 rounded-2xl overflow-hidden h-52">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={e => {
                  (e.target as HTMLImageElement).src =
                    'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&h=400&fit=crop';
                }}
              />
              {product.badge && (
                <span className={`absolute top-3 left-3 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wide ${badgeColors[product.badge] ?? 'bg-gray-600'}`}>
                  {product.badge}
                </span>
              )}
              <button
                onClick={onClose}
                className="absolute top-3 right-3 bg-black/40 backdrop-blur-sm text-white rounded-full w-9 h-9 flex items-center justify-center active:bg-black/60 transition-colors"
              >
                <X className="w-4 h-4" strokeWidth={2.5} />
              </button>
            </div>

            {/* Content */}
            <div className="px-5 py-4 pb-safe-bottom">
              <h2 className="text-2xl font-black text-gray-900 mb-1">{product.name}</h2>

              {product.description && (
                <p className="text-gray-500 text-base leading-snug mb-4">{product.description}</p>
              )}

              {/* Price(s) */}
              {product.prices ? (
                <div className="flex gap-3 mb-4">
                  {Object.entries(product.prices).map(([size, price]) => (
                    <div key={size} className="flex-1 bg-red-50 rounded-2xl p-3 text-center">
                      <p className="text-gray-600 text-sm font-semibold">{size}</p>
                      <p className="text-red-600 font-black text-xl">{price}</p>
                    </div>
                  ))}
                </div>
              ) : product.price && (
                <div className="mb-4">
                  <span className="text-red-600 font-black text-3xl">{product.price}</span>
                </div>
              )}

              {/* Options info */}
              {product.options && product.options.length > 0 && (
                <div className="bg-gray-50 rounded-2xl p-3 mb-4 space-y-2">
                  <p className="font-bold text-gray-700 text-sm mb-1">Options disponibles</p>
                  {product.options.map(opt => (
                    <div key={opt.name} className="flex justify-between items-center">
                      <span className="text-gray-600 text-sm">{opt.name}</span>
                      <span className="font-black text-red-600 text-sm">+{opt.price}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Close button */}
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={onClose}
                className="w-full bg-red-600 text-white rounded-2xl py-4 font-black text-lg active:bg-red-700 transition-colors"
              >
                Fermer
              </motion.button>

              <div className="h-4" />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
