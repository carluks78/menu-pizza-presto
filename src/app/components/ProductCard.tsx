import { motion } from 'motion/react';
import type { Product } from './types';

interface Props {
  product: Product;
  onSelect: (product: Product) => void;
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

export function ProductCard({ product, onSelect }: Props) {
  const displayPrice = product.price
    ?? (product.prices ? `dès ${Object.values(product.prices)[0]}` : '');

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      className="bg-white rounded-2xl shadow-sm overflow-hidden text-left w-full active:shadow-md transition-shadow"
      onClick={() => onSelect(product)}
    >
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-36 object-cover"
          onError={e => {
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&h=400&fit=crop';
          }}
        />
        {product.badge && (
          <span className={`absolute top-2 right-2 text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-wide ${badgeColors[product.badge] ?? 'bg-gray-600'}`}>
            {product.badge}
          </span>
        )}
      </div>

      <div className="p-3">
        <p className="font-black text-gray-900 text-sm leading-tight mb-1 line-clamp-2">
          {product.name}
        </p>
        {product.description && (
          <p className="text-gray-400 text-xs leading-snug line-clamp-2 mb-2">
            {product.description}
          </p>
        )}
        <p className="font-black text-red-600 text-base">{displayPrice}</p>
      </div>
    </motion.button>
  );
}
