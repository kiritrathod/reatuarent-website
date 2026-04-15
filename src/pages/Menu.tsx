import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DISHES } from '@/src/data';
import DishCard from '@/src/components/DishCard';
import { cn } from '@/src/lib/utils';

const CATEGORIES = ['All', 'Starters', 'Main Course', 'Desserts', 'Drinks'] as const;

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<typeof CATEGORIES[number]>('All');

  const filteredDishes = activeCategory === 'All' 
    ? DISHES 
    : DISHES.filter(dish => dish.category === activeCategory);

  return (
    <div className="pt-40 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-brand-orange font-bold uppercase tracking-widest text-xs mb-6 block">The Collection</span>
          <h1 className="text-6xl md:text-8xl font-serif text-slate-900 mb-12">Our Culinary <span className="text-brand-orange">Heritage</span></h1>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-6 mt-16">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-10 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all border",
                  activeCategory === category 
                    ? "bg-brand-orange text-white border-brand-orange shadow-lg shadow-brand-orange/20" 
                    : "bg-white text-slate-500 border-slate-100 hover:border-brand-orange/30"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredDishes.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}


