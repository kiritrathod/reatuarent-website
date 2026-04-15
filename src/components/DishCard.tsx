import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { Dish } from '@/src/data';
import { useCart } from '../contexts/CartContext';

interface DishCardProps {
  dish: Dish;
}

const DishCard: React.FC<DishCardProps> = ({ dish }) => {
  const { addToCart } = useCart();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -10 }}
      className="bg-white rounded-[32px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-slate-100 group flex flex-col h-full"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full shadow-sm">
          <span className="text-brand-orange font-bold text-sm">₹{dish.price}</span>
        </div>
        <div className="absolute top-4 left-4 bg-brand-orange text-white px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
          {dish.category}
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow space-y-4">
        <h3 className="text-2xl font-serif text-slate-900 group-hover:text-brand-orange transition-colors">{dish.name}</h3>
        <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 flex-grow">
          {dish.description}
        </p>
        
        <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
          <div className="flex -space-x-2">
            {dish.chefs.map((chef, i) => (
              <div 
                key={i} 
                className="w-8 h-8 rounded-full bg-brand-orange/10 border-2 border-white flex items-center justify-center text-[9px] font-bold text-brand-orange"
                title={chef}
              >
                {chef.split(' ').map(n => n[0]).join('')}
              </div>
            ))}
          </div>
          <button 
            onClick={() => addToCart({ id: dish.id, name: dish.name, price: dish.price, image: dish.image })}
            className="btn-primary py-2 px-6 text-[10px] flex items-center gap-2"
          >
            <ShoppingCart size={14} /> Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default DishCard;
