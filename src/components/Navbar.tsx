import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, UtensilsCrossed, LogIn, LogOut, User as UserIcon, ShoppingBag, ClipboardList, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Menu', path: '/menu' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const location = useLocation();
  const { user, signInWithGoogle, logout } = useAuth();
  const { totalItems } = useCart();

  const isAdmin = user?.email === 'rkeyur93@gmail.com';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-500 px-6 py-6',
        scrolled ? 'bg-white/90 backdrop-blur-xl shadow-sm py-4' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-brand-orange rounded-xl flex items-center justify-center text-white group-hover:rotate-12 transition-transform">
            <UtensilsCrossed size={20} />
          </div>
          <span className={cn(
            "text-xl font-serif font-bold tracking-tight transition-colors",
            scrolled || location.pathname !== '/' ? "text-slate-900" : "text-white"
          )}>
            Heritage <span className="text-brand-orange">Kitchen</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-xs font-bold uppercase tracking-widest transition-all hover:text-brand-orange relative group',
                location.pathname === link.path 
                  ? 'text-brand-orange' 
                  : (scrolled || location.pathname !== '/' ? 'text-slate-600' : 'text-white/80')
              )}
            >
              {link.name}
              <span className={cn(
                "absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-orange transition-all duration-300 group-hover:w-full",
                location.pathname === link.path ? "w-full" : ""
              )} />
            </Link>
          ))}
          
          <div className="flex items-center gap-4">
            {/* Cart Icon */}
            <Link 
              to="/orders" 
              className={cn(
                "relative p-2 rounded-full hover:bg-slate-100 transition-colors",
                scrolled || location.pathname !== '/' ? "text-slate-600" : "text-white/80"
              )}
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-brand-orange text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">
                  {totalItems}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative">
                <button 
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center gap-2 p-1 rounded-full hover:bg-slate-100 transition-colors"
                >
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.displayName || ''} className="w-8 h-8 rounded-full border-2 border-brand-orange" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white">
                      <UserIcon size={16} />
                    </div>
                  )}
                </button>
                
                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 overflow-hidden"
                    >
                      <div className="px-4 py-3 border-b border-slate-50 mb-2">
                        <p className="text-xs font-bold text-slate-900 truncate">{user.displayName}</p>
                        <p className="text-[10px] text-slate-500 truncate">{user.email}</p>
                      </div>
                      
                      <Link 
                        to="/orders" 
                        onClick={() => setShowUserMenu(false)}
                        className="w-full flex items-center gap-3 px-4 py-2 text-xs text-slate-600 hover:bg-slate-50 rounded-xl transition-colors"
                      >
                        <ClipboardList size={14} /> My Orders
                      </Link>

                      {isAdmin && (
                        <Link 
                          to="/admin" 
                          onClick={() => setShowUserMenu(false)}
                          className="w-full flex items-center gap-3 px-4 py-2 text-xs text-brand-orange hover:bg-brand-orange/5 rounded-xl transition-colors"
                        >
                          <ShieldCheck size={14} /> Admin Dashboard
                        </Link>
                      )}

                      <button 
                        onClick={() => { logout(); setShowUserMenu(false); }}
                        className="w-full flex items-center gap-3 px-4 py-2 text-xs text-red-500 hover:bg-red-50 rounded-xl transition-colors mt-2 border-t border-slate-50 pt-3"
                      >
                        <LogOut size={14} /> Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button 
                onClick={signInWithGoogle}
                className={cn(
                  "flex items-center gap-2 text-xs font-bold uppercase tracking-widest transition-all hover:text-brand-orange",
                  scrolled || location.pathname !== '/' ? "text-slate-600" : "text-white/80"
                )}
              >
                <LogIn size={16} /> Sign In
              </button>
            )}
            
            <Link
              to="/contact"
              className="btn-primary py-3 px-8 text-[10px]"
            >
              Reservation
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className={cn(
            "md:hidden p-2 rounded-lg transition-colors",
            scrolled || location.pathname !== '/' ? "text-slate-900 hover:bg-slate-100" : "text-white hover:bg-white/10"
          )}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white z-50 md:hidden flex flex-col items-center justify-center gap-8"
          >
            <button 
              className="absolute top-8 right-8 text-slate-900"
              onClick={() => setIsOpen(false)}
            >
              <X size={32} />
            </button>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'text-3xl font-serif font-bold tracking-widest transition-colors',
                  location.pathname === link.path ? 'text-brand-orange' : 'text-slate-900'
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="btn-primary px-12 py-4 text-sm"
            >
              Book a Table
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}


