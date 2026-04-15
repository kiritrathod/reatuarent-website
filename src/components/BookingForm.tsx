import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, Clock, CheckCircle2, LogIn } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';

export default function BookingForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const { user, signInWithGoogle, error: authError } = useAuth();

  const [formData, setFormData] = useState({
    userName: '',
    userEmail: '',
    date: '',
    time: '07:00 PM',
    guests: 2
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      await addDoc(collection(db, 'bookings'), {
        ...formData,
        userId: user.uid,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      setIsSubmitted(true);
    } catch (error) {
      console.error("Error adding booking:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="bg-white p-10 md:p-12 rounded-[40px] shadow-2xl border border-slate-100 text-center space-y-8">
        <div className="w-20 h-20 bg-brand-orange/10 rounded-full flex items-center justify-center mx-auto text-brand-orange">
          <LogIn size={40} />
        </div>
        <div>
          <h3 className="text-3xl font-serif text-slate-900 mb-2">Sign In Required</h3>
          <p className="text-slate-500">Please sign in to make a table reservation.</p>
        </div>
        
        {authError && (
          <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-xs leading-relaxed">
            <p className="font-bold mb-1">Login Error:</p>
            {authError}
          </div>
        )}

        <button
          onClick={signInWithGoogle}
          className="btn-primary w-full py-5 flex items-center justify-center gap-3"
        >
          <LogIn size={20} /> Sign In with Google
        </button>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-12 rounded-[40px] shadow-2xl text-center space-y-6 border border-brand-orange/10 max-w-md mx-auto"
      >
        <div className="w-20 h-20 bg-brand-orange/10 rounded-full flex items-center justify-center mx-auto text-brand-orange">
          <CheckCircle2 size={40} />
        </div>
        <h3 className="text-3xl font-serif text-slate-900">Reservation Confirmed</h3>
        <p className="text-slate-500 leading-relaxed">
          Thank you for choosing Heritage Kitchen, {user.displayName}. We've received your request and will confirm shortly!
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="btn-primary w-full"
        >
          Book Another Table
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-10 md:p-12 rounded-[40px] shadow-2xl border border-slate-100">
      <div className="mb-10 text-center">
        <h3 className="text-4xl font-serif text-slate-900 mb-2">Reserve a Table</h3>
        <p className="text-[10px] uppercase tracking-[0.4em] text-brand-orange font-bold">Join us for a feast</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-4">Full Name</label>
          <input
            required
            type="text"
            value={formData.userName}
            onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
            placeholder="John Doe"
            className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/5 transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-4">Email Address</label>
          <input
            required
            type="email"
            value={formData.userEmail}
            onChange={(e) => setFormData({ ...formData, userEmail: e.target.value })}
            placeholder="john@example.com"
            className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/5 transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-4">Date</label>
          <input
            required
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/5 transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-4">Time</label>
          <select 
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/5 transition-all appearance-none"
          >
            <option>07:00 PM</option>
            <option>08:00 PM</option>
            <option>09:00 PM</option>
          </select>
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-4">Guests</label>
          <select 
            value={formData.guests}
            onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
            className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/5 transition-all appearance-none"
          >
            <option value={2}>2 Guests</option>
            <option value={4}>4 Guests</option>
            <option value={6}>6+ Guests</option>
          </select>
        </div>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="btn-primary w-full py-5 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Processing...' : 'Confirm Reservation'}
      </button>
    </form>
  );
}


