import { motion } from 'motion/react';
import { Pizza, Salad, Flame, Dessert, IceCream, Sandwich, ChefHat, Coffee } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Category {
  id: string;
  name: string;
  icon: LucideIcon;
  color: string;
}

const categories: Category[] = [
  { id: 'pizzas-tomate', name: 'Pizzas Sauce Tomate', icon: Pizza, color: 'from-red-500 to-red-600' },
  { id: 'pizzas-creme', name: 'Pizzas Crème Fraîche', icon: Pizza, color: 'from-orange-400 to-orange-500' },
  { id: 'pizzas-speciales', name: 'Pizzas Spéciales', icon: ChefHat, color: 'from-purple-500 to-purple-600' },
  { id: 'pizzas-supremes', name: 'Pizzas Suprêmes', icon: Flame, color: 'from-yellow-500 to-orange-500' },
  { id: 'salades', name: 'Salades', icon: Salad, color: 'from-green-500 to-green-600' },
  { id: 'tex-mex', name: 'Tex-Mex', icon: Flame, color: 'from-red-600 to-orange-600' },
  { id: 'paninis', name: 'Paninis', icon: Sandwich, color: 'from-amber-500 to-amber-600' },
  { id: 'desserts', name: 'Desserts', icon: Dessert, color: 'from-pink-500 to-pink-600' },
  { id: 'glaces', name: 'Glaces', icon: IceCream, color: 'from-blue-400 to-cyan-500' },
  { id: 'boissons', name: 'Boissons', icon: Coffee, color: 'from-blue-600 to-blue-700' },
];

interface Props {
  onSelectCategory: (id: string) => void;
}

export function CategoryGrid({ onSelectCategory }: Props) {
  return (
    <div className="min-h-full bg-gray-50 pb-6">
      {/* Header */}
      <div className="bg-red-600 px-4 pt-safe-top pb-5 pt-6 text-center">
        <img
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/user_69272524d1bd9a26ac9520f5/f4869308e_logorachid.png"
          alt="Pizza Presto"
          className="h-16 mx-auto mb-3 drop-shadow-lg"
        />
        <h1 className="text-white font-black text-xl tracking-tight">
          Que souhaitez-vous commander ?
        </h1>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-3 p-3">
        {categories.map((category, index) => {
          const Icon = category.icon;
          return (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.04 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => onSelectCategory(category.id)}
              className="relative overflow-hidden"
            >
              <div className={`bg-gradient-to-br ${category.color} rounded-2xl p-5 flex flex-col items-center justify-center text-white min-h-[130px] relative overflow-hidden`}>
                {/* Background circles */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

                <Icon className="w-12 h-12 mb-2 relative z-10" strokeWidth={1.5} />
                <p className="text-sm font-black text-center relative z-10 leading-tight">
                  {category.name}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
