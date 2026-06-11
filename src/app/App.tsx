import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { SplashScreen } from './components/SplashScreen';
import { CategoryGrid } from './components/CategoryGrid';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import type { Product } from './components/types';

// ── menu data ──────────────────────────────────────────────────────────────
const menuData: Record<string, { title: string; products: Product[] }> = {
  'pizzas-tomate': {
    title: 'Pizzas Base Sauce Tomate',
    products: [
      { name: 'Margherita', description: 'Sauce tomate, mozzarella', price: '13,50€', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&h=400&fit=crop' },
      { name: 'Reine', description: 'Sauce tomate, jambon, champignons, mozzarella', price: '12,50€', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=400&fit=crop' },
      { name: 'Orientale', description: 'Sauce tomate, mozzarella, merguez, poivrons, oignons rouges', price: '12,50€', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=400&fit=crop' },
      { name: 'Chicken Barbecue', description: 'Sauce tomate, mozzarella, émincé de poulet, sauce barbecue, oignons rouges', price: '12,50€', image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=500&h=400&fit=crop' },
      { name: '4 Fromages', description: 'Sauce tomate, mozzarella, oignons rouges, bleu, chèvre, raclette', price: '12,50€', image: 'https://images.unsplash.com/photo-1458642849426-cfb724f15ef7?w=500&h=400&fit=crop' },
      { name: 'Vulcano', description: 'Sauce tomate, mozzarella, chorizo, merguez', price: '13,50€', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e28b770c3630c6eff1b77/7722349f9_vulcano.png', badge: 'ÉPICÉ' },
      { name: 'Mexicaine', description: 'Sauce tomate, mozzarella, bœuf haché, merguez, oignons rouges, piments rouges', price: '13,50€', image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=500&h=400&fit=crop', badge: 'ÉPICÉ' },
      { name: 'Torino', description: 'Sauce tomate, mozzarella, œuf, bœuf haché, poivrons, oignons', price: '13,50€', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=400&fit=crop' },
      { name: 'Américaine', description: 'Sauce tomate, mozzarella, bœuf haché, cornichons pickles, oignons rouges, sauce barbecue', price: '13,50€', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e28b770c3630c6eff1b77/21f3c19d4_americaine.png' },
      { name: 'Napolitaine', description: 'Sauce tomate, mozzarella, anchois, câpres, olives, emmental', price: '13,50€', image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=500&h=400&fit=crop' },
      { name: 'Calzone', description: 'Sauce tomate, jambon, lardons, mozzarella, œuf (soufflée)', price: '13,50€', image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&h=400&fit=crop' },
      { name: 'Borsalino', description: 'Sauce tomate, jambon, mozzarella, champignons, œuf, fromage ail et fines herbes', price: '13,50€', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e28b770c3630c6eff1b77/80c00c730_borsalino.png' },
      { name: 'Saint Marin', description: 'Sauce tomate, jambon, lardons, mozzarella, champignons, œuf, crème fraîche', price: '13,50€', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=400&fit=crop' },
      { name: 'Forestière', description: "Sauce tomate, champignons, cœurs d'artichauts, basilic, mozzarella, tomates fraîches, poivrons, huile d'olive", price: '14,50€', image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=500&h=400&fit=crop', badge: 'VÉGÉ' },
    ],
  },
  'pizzas-creme': {
    title: 'Pizzas Base Crème Fraîche',
    products: [
      { name: 'Savoyarde', description: 'Base crème fraîche, mozzarella, thon, œuf', price: '12,50€', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=400&fit=crop' },
      { name: 'Campagnarde', description: 'Base crème fraîche, pomme de terre, lardons, mozzarella, oignons rouges', price: '12,50€', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e28b770c3630c6eff1b77/a50c829be_campagnarde.png' },
      { name: 'Chèvre Miel', description: 'Base crème fraîche, mozzarella, chèvre, miel, œuf', price: '13,50€', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e28b770c3630c6eff1b77/f35ceb59d_chevremiel.png', badge: 'POPULAIRE' },
      { name: 'Saumon', description: 'Base crème fraîche, mozzarella, saumon fumé, aneth', price: '13,50€', image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&h=400&fit=crop' },
      { name: 'Indiana', description: 'Base crème fraîche, pomme de terre, mozzarella, poulet blanc, camembert, sauce cœur de Lyon', price: '14,50€', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=400&fit=crop' },
      { name: 'Nordique', description: 'Base crème fraîche, mozzarella, saumon, roquette, fromage ail et fines herbes', price: '14,50€', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=400&fit=crop' },
      { name: 'Sucré Salé', description: 'Base crème fraîche, ananas, poulet, chèvre, mozzarella', price: '14,50€', image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=500&h=400&fit=crop' },
    ],
  },
  'pizzas-speciales': {
    title: 'Pizzas Spéciales',
    products: [
      { name: 'Curry', description: 'Sauce curry, mozzarella, poulet mariné, chorizo, oignons rouges, poivrons', price: '14,50€', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&h=400&fit=crop', badge: 'SPÉCIAL' },
      { name: "O'Cheddar", description: 'Base cheddar, fromage ail, mozzarella, pomme de terre, poulet mariné', price: '14,50€', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=400&fit=crop', badge: 'SPÉCIAL' },
      { name: 'La Pizza Burger', description: 'Mozzarella, cornichons pickles, bœuf haché, salade, tomates fraîches', price: '14,90€', image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=500&h=400&fit=crop', badge: 'NOUVEAU' },
      { name: 'Pepper Beef', description: 'Sauce au poivre, mozzarella, champignons, tomates fraîches, bœuf haché', price: '14,90€', image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&h=400&fit=crop' },
      { name: 'Algérienne', description: 'Sauce algérienne, pomme de terre, merguez, kebab, oignons rouges, poivrons', price: '14,90€', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e28b770c3630c6eff1b77/adadb478b_algerienne.png', badge: 'ÉPICÉ' },
    ],
  },
  'pizzas-supremes': {
    title: 'Pizzas Suprêmes',
    products: [
      { name: 'Tartiflette', description: 'Base crème fraîche, pomme de terre, jambon, lardons, mozzarella, reblochon', price: '14,90€', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=400&fit=crop', badge: 'SUPRÊME' },
      { name: 'La Carnivore', description: 'Sauce tomate, mozzarella, bœuf haché, merguez, chorizo, poulet mariné', price: '14,90€', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e28b770c3630c6eff1b77/68339bbbb_lacarnivore.png', badge: 'SUPRÊME' },
      { name: 'Van Gogh', description: 'Mozzarella, poulet, tomates séchées, chèvre, roquette, balsamique', price: '14,90€', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=400&fit=crop', badge: 'SUPRÊME' },
      { name: 'Fromage Suprême', description: 'Base cheddar, raclette, reblochon, roquefort, mozzarella', price: '14,90€', image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=500&h=400&fit=crop', badge: 'SUPRÊME' },
      { name: 'Miel Suprême', description: 'Crème fraîche, mozzarella, chèvre, poulet, roquette, figues, miel', price: '14,90€', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&h=400&fit=crop', badge: 'SUPRÊME' },
    ],
  },
  salades: {
    title: 'Salades',
    products: [
      { name: 'Salade Verte', description: 'Salade, olives', price: '3,90€', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=400&fit=crop' },
      { name: 'Salade Caesar', description: 'Salade, tomate cerise, poulet, mozzarella, oignons frits', price: '7,50€', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&h=400&fit=crop' },
      { name: 'Salade Norvégienne', description: "Salade, roquette, saumon, chèvre, croûton à l'ail", price: '7,50€', image: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=500&h=400&fit=crop' },
      { name: 'Salade Balsamique', description: 'Salade, olives, tomate cerise, thon, emmental, oignons rouges', price: '7,50€', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=400&fit=crop' },
    ],
  },
  'tex-mex': {
    title: 'Tex-Mex',
    products: [
      { name: 'Potatoes', description: 'Pommes de terre épicées', price: '3,50€', options: [{ name: 'Fondu cheddar & oignons frits', price: '1,50€' }], image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e46405d00c710ed0677d1/c287c11dc_potatoes.jpg' },
      { name: 'Frites', description: 'Frites croustillantes', price: '3,00€', options: [{ name: 'Fondu cheddar & oignons frits', price: '1,50€' }], image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=500&h=400&fit=crop' },
      { name: '15 Onions Rings', description: "Rondelles d'oignons panées", price: '6,50€', options: [{ name: 'Fondu cheddar & oignons frits', price: '1,50€' }], image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=500&h=400&fit=crop' },
      { name: 'Chicken Wings', description: 'Ailes de poulet croustillantes', prices: { '6 pcs': '4,50€', '12 pcs': '8,00€' }, image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=500&h=400&fit=crop' },
      { name: 'Nuggets', description: 'Nuggets de poulet', prices: { '6 pcs': '3,90€', '12 pcs': '7,00€' }, image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=500&h=400&fit=crop' },
      { name: 'Tenders', description: 'Filets de poulet panés - 6 pcs', price: '5,20€', image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=500&h=400&fit=crop' },
      { name: 'Crousty Cheese Emmental', description: 'Fromage pané croustillant', prices: { '6 pcs': '4,50€', '12 pcs': '7,90€' }, image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e46405d00c710ed0677d1/ac4541dee_croustycheeseemental.png' },
      { name: 'Crousty Cheese Chèvre', description: 'Fromage de chèvre pané', prices: { '6 pcs': '4,50€', '12 pcs': '7,90€' }, image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e46405d00c710ed0677d1/d28c22a66_croustycheesechevre.jpg' },
    ],
  },
  paninis: {
    title: 'Paninis',
    products: [
      { name: 'Panini Poulet', description: 'Mozzarella, poulet, crème fraîche', price: '5,20€', image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&h=400&fit=crop' },
      { name: 'Panini Jambon', description: 'Tomate, jambon, mozzarella', price: '5,20€', image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&h=400&fit=crop' },
      { name: 'Panini 3 Fromages', description: 'Tomate, mozzarella, bleu, chèvre', price: '5,20€', image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&h=400&fit=crop' },
      { name: 'Panini à Composer', description: 'Composez votre panini selon vos envies', price: '6,20€', image: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&h=400&fit=crop', badge: 'PERSO' },
    ],
  },
  desserts: {
    title: 'Desserts',
    products: [
      { name: 'Brownies', price: '3,40€', image: 'https://images.unsplash.com/photo-1607920591413-4ec007e70023?w=500&h=400&fit=crop' },
      { name: 'Tiramisu Maison', price: '3,80€', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&h=400&fit=crop' },
      { name: 'Tiramisu Nutella Spéculoos', price: '3,80€', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&h=400&fit=crop', badge: 'POPULAIRE' },
      { name: 'Tiramisu Caramel Beurre Salé', price: '3,80€', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&h=400&fit=crop' },
      { name: 'Gaufre Nutella', price: '3,50€', image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500&h=400&fit=crop' },
      { name: 'Gaufre Caramel Beurre Salé', price: '3,50€', image: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=500&h=400&fit=crop' },
    ],
  },
  glaces: {
    title: 'Glaces',
    products: [
      { name: "Ben & Jerry's - Petit Pot", description: 'Cookie Dough, Chocolate Fudge, Pecan Brittle (100ml)', price: '3,50€', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e46405d00c710ed0677d1/b7019fb2c_benjerrypetitpot100ml.png' },
      { name: "Ben & Jerry's - Grand Pot", description: 'Cookie Dough, Chocolate Fudge, Pecan Blondie (465ml)', price: '7,50€', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e46405d00c710ed0677d1/f62abea4a_benjerry465ml.png' },
    ],
  },
  boissons: {
    title: 'Boissons',
    products: [
      { name: 'Coca Cola 33cl', price: '1,50€', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500&h=400&fit=crop' },
      { name: 'Coca Cola Light 33cl', price: '1,50€', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e46405d00c710ed0677d1/4be5a3600_coca_colalight33cl.png' },
      { name: 'Fanta 33cl', price: '1,50€', image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=500&h=400&fit=crop' },
      { name: 'Orangina 33cl', price: '1,50€', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e46405d00c710ed0677d1/e93be5b82_orangina_33cl.png' },
      { name: 'Oasis 33cl', price: '1,50€', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e46405d00c710ed0677d1/b6c74f060_canette-oasis-tropical-33cl.jpg' },
      { name: 'Cristaline 50cl', price: '1,00€', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e46405d00c710ed0677d1/090ee32cc_cristaline-50-cl.jpg' },
      { name: 'Coca Cola 1,5L', price: '2,90€', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e46405d00c710ed0677d1/17e34af2f_coca-cola15Lpng.png' },
      { name: 'Coca Cola Light 1,5L', price: '2,90€', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e46405d00c710ed0677d1/ad7ec78f7_coca-cola-light15L.jpg' },
      { name: 'Fanta 1,5L', price: '2,90€', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e46405d00c710ed0677d1/388f874e3_fantaorange15l.jpg' },
      { name: 'Orangina 1,5L', price: '2,90€', image: 'https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/692e46405d00c710ed0677d1/6a2ce3e79_orangina-15L.jpg' },
      { name: 'Café', price: '1,50€', image: 'https://images.unsplash.com/photo-1506372023823-741c83b836fe?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    ],
  },
};

type Screen = 'splash' | 'categories' | 'menu';

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const categoryData = activeCategory ? menuData[activeCategory] : null;

  return (
    <div className="size-full relative overflow-hidden bg-gray-50">
      <AnimatePresence mode="wait">

        {screen === 'splash' && (
          <motion.div key="splash" className="absolute inset-0">
            <SplashScreen onTouch={() => setScreen('categories')} />
          </motion.div>
        )}

        {screen === 'categories' && (
          <motion.div
            key="categories"
            className="absolute inset-0 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <CategoryGrid onSelectCategory={(id) => { setActiveCategory(id); setScreen('menu'); }} />
          </motion.div>
        )}

        {screen === 'menu' && categoryData && (
          <motion.div
            key={activeCategory}
            className="absolute inset-0 overflow-y-auto bg-gray-50"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
          >
            {/* Category header — inline, not sticky */}
            <div className="bg-red-600 pt-safe-top px-4 pb-5 pt-5">
              <button
                onClick={() => setScreen('categories')}
                className="flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-3 active:opacity-70"
              >
                <ArrowLeft className="w-5 h-5" strokeWidth={2.5} />
                <span className="font-semibold">Retour</span>
              </button>
              <h1 className="text-white font-black text-2xl leading-tight">
                {categoryData.title}
              </h1>
              <p className="text-white/70 text-sm mt-1">{categoryData.products.length} articles</p>
            </div>

            {/* Product grid */}
            <div className="p-3 grid grid-cols-2 gap-3">
              {categoryData.products.map((product, i) => (
                <ProductCard
                  key={`${product.name}-${i}`}
                  product={product}
                  onSelect={setSelectedProduct}
                />
              ))}
            </div>

            {/* Safe area bottom padding */}
            <div className="h-6" />
          </motion.div>
        )}

      </AnimatePresence>

      {/* Product detail modal */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal
            key="modal"
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
