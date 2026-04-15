import React from 'react';
import { motion } from 'motion/react';
import { GALLERY_IMAGES } from '@/src/data';
import { cn } from '@/src/lib/utils';

export default function Gallery() {
  return (
    <div className="pt-40 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-brand-orange font-bold uppercase tracking-widest text-xs mb-6 block">Visual Journey</span>
          <h1 className="text-6xl md:text-8xl font-serif text-slate-900 mb-12">The <span className="text-brand-orange">Gallery</span></h1>
          <p className="text-slate-500 max-w-2xl mx-auto font-light tracking-wide">
            A curated collection of moments, capturing the soul of our craft and the vibrant heritage of Gujarat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {GALLERY_IMAGES.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "relative group overflow-hidden rounded-[40px] aspect-square shadow-xl",
                index % 4 === 0 ? "md:col-span-2 md:aspect-video" : ""
              )}
            >
              <img
                src={image}
                alt={`Gallery ${index}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-orange/40 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center">
                <span className="text-white font-serif italic text-3xl tracking-widest">Heritage Kitchen</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}


