import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, Clock, ShieldCheck, Heart, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DISHES } from '@/src/data';
import DishCard from '@/src/components/DishCard';

export default function Home() {
  const featuredDishes = DISHES.slice(0, 3);

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative h-screen flex items-end justify-center overflow-hidden pb-32">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=2000&auto=format&fit=crop"
            alt="Hero Background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-6 pt-[8px] pb-2 pl-[24px] bg-brand-orange text-white text-xs font-bold uppercase tracking-[0.3em] rounded-full mt-[69px] mb-[-10px] w-[385.938px] shadow-lg shadow-brand-orange/30">
              Authentic Kathiyawadi Experience
            </span>
            <h1 className="text-[94px] font-bold font-serif text-white text-center leading-[103px] mt-[10px] mb-0">
              Taste the <span className="text-brand-orange">Heritage.</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl font-light mt-0 mb-[37px] pt-0 ml-[96.675px] max-w-2xl leading-relaxed">
              Experience the vibrant colors and fiery spices of traditional Gujarat, served with a modern twist.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/menu" className="btn-primary w-full sm:w-auto">
                Explore Menu
              </Link>
              <Link to="/contact" className="px-8 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-white/20 transition-all w-full sm:w-auto">
                Book a Table
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll to Discover</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-brand-orange to-transparent" />
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 px-6 bg-brand-cream">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-10"
            >
              <span className="text-brand-orange font-bold uppercase tracking-widest text-xs">Our Philosophy</span>
              <h2 className="text-5xl md:text-6xl font-serif text-slate-900 leading-tight">
                Crafted with <span className="text-brand-orange">Passion</span>, Served with Love.
              </h2>
              <p className="text-slate-600 leading-relaxed text-lg">
                At Heritage Kitchen, we believe that food is a celebration of life. Our chefs use ancient techniques and hand-picked spices to bring you the most authentic Kathiyavadi flavors.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-6">
                <div className="space-y-3">
                  <div className="w-12 h-12 bg-brand-orange/10 rounded-2xl flex items-center justify-center text-brand-orange">
                    <UtensilsCrossed size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900">Authentic Spices</h4>
                  <p className="text-sm text-slate-500">Hand-ground spices for the perfect aroma.</p>
                </div>
                <div className="space-y-3">
                  <div className="w-12 h-12 bg-brand-orange/10 rounded-2xl flex items-center justify-center text-brand-orange">
                    <Clock size={24} />
                  </div>
                  <h4 className="font-bold text-slate-900">Slow Cooked</h4>
                  <p className="text-sm text-slate-500">Traditional slow-cooking for deep flavor.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-[40px] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop" 
                  alt="Philosophy" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-3xl shadow-xl border border-brand-orange/10 hidden md:block">
                <p className="text-brand-orange font-serif italic text-2xl">"The soul of Gujarat in every bite."</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Signature Dishes */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-brand-orange font-bold uppercase tracking-widest text-xs mb-4 block">Chef's Recommendations</span>
            <h2 className="text-5xl md:text-6xl font-serif text-slate-900">Signature Creations</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredDishes.map((dish, index) => (
              <motion.div
                key={dish.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <DishCard dish={dish} />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/menu" className="inline-flex items-center gap-2 text-brand-orange font-bold uppercase tracking-widest text-xs hover:gap-4 transition-all">
              View Full Menu <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-brand-orange relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2000&auto=format&fit=crop" 
            alt="Pattern" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10 text-white">
          <h2 className="text-5xl md:text-7xl font-serif mb-8">Ready for a Feast?</h2>
          <p className="text-xl mb-12 opacity-90 font-light">
            Join us for an unforgettable journey through the flavors of Kathiyavad. Book your table now.
          </p>
          <Link to="/contact" className="px-12 py-5 bg-white text-brand-orange rounded-full font-bold uppercase tracking-widest text-sm hover:bg-brand-cream transition-all shadow-2xl">
            Make a Reservation
          </Link>
        </div>
      </section>
    </div>
  );
}


import { Quote } from 'lucide-react';

