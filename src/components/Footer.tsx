import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-orange rounded-lg flex items-center justify-center text-white">
              <UtensilsCrossed size={16} />
            </div>
            <span className="text-xl font-serif font-bold tracking-tight">Heritage <span className="text-brand-orange">Kitchen</span></span>
          </div>
          <p className="text-slate-400 text-sm font-light leading-relaxed tracking-wide">
            Celebrating the vibrant culinary heritage of Kathiyavad with every dish we serve.
          </p>
          <div className="flex gap-6">
            <Instagram className="w-5 h-5 cursor-pointer hover:text-brand-orange transition-colors" />
            <Facebook className="w-5 h-5 cursor-pointer hover:text-brand-orange transition-colors" />
            <Twitter className="w-5 h-5 cursor-pointer hover:text-brand-orange transition-colors" />
          </div>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-brand-orange mb-8">Navigation</h4>
          <ul className="space-y-4 text-sm font-light text-slate-400">
            <li><Link to="/" className="hover:text-brand-orange transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-brand-orange transition-colors">About</Link></li>
            <li><Link to="/menu" className="hover:text-brand-orange transition-colors">Menu</Link></li>
            <li><Link to="/gallery" className="hover:text-brand-orange transition-colors">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-brand-orange transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-brand-orange mb-8">Opening Hours</h4>
          <ul className="space-y-4 text-sm font-light text-slate-400">
            <li className="flex justify-between"><span>Mon - Fri</span> <span>11:00 - 23:00</span></li>
            <li className="flex justify-between"><span>Sat - Sun</span> <span>10:00 - 00:00</span></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-brand-orange mb-8">Contact</h4>
          <ul className="space-y-6 text-sm font-light text-slate-400">
            <li className="flex items-start gap-4">
              <MapPin className="w-4 h-4 shrink-0 text-brand-orange" />
              <span className="leading-relaxed">123 Heritage Lane, Rajkot, Gujarat</span>
            </li>
            <li className="flex items-center gap-4">
              <Phone className="w-4 h-4 shrink-0 text-brand-orange" />
              <span>+91 98765 43210</span>
            </li>
            <li className="flex items-center gap-4">
              <Mail className="w-4 h-4 shrink-0 text-brand-orange" />
              <span>hello@heritagekitchen.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 text-center text-[10px] uppercase tracking-[0.4em] text-slate-600">
        © {new Date().getFullYear()} Heritage Kitchen. All rights reserved.
      </div>
    </footer>
  );
}


