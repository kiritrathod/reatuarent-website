import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-40 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-40">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop"
                alt="Our Story"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-12 -right-12 w-72 h-72 bg-brand-orange rounded-[40px] p-10 text-white hidden md:flex flex-col justify-center shadow-2xl">
              <Quote className="w-8 h-8 mb-6 opacity-50" />
              <p className="text-xl font-serif italic leading-relaxed">"Authenticity is the soul of our kitchen."</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <span className="text-brand-orange font-bold uppercase tracking-widest text-xs">Our Legacy</span>
            <h2 className="text-6xl md:text-7xl font-serif text-slate-900 leading-tight">
              A Journey Through <span className="text-brand-orange">Heritage.</span>
            </h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              Established in 1985, Heritage Kitchen has been the custodian of Kathiyavadi culinary traditions. Our journey is one of relentless pursuit for perfection, bringing the vibrant flavors of Gujarat to your table.
            </p>
            <p className="text-slate-600 leading-relaxed text-lg">
              Every dish is a testament to our commitment to authenticity. We employ ancient slow-cooking techniques and hand-ground spices to ensure that the soul of our heritage remains untarnished.
            </p>
            <div className="grid grid-cols-2 gap-12 pt-6">
              <div>
                <h4 className="text-5xl font-serif text-brand-orange">35+</h4>
                <p className="text-xs uppercase tracking-widest font-bold text-slate-400 mt-2">Years of Mastery</p>
              </div>
              <div>
                <h4 className="text-5xl font-serif text-brand-orange">50+</h4>
                <p className="text-xs uppercase tracking-widest font-bold text-slate-400 mt-2">Signature Recipes</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

