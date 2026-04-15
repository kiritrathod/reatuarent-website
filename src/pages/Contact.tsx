import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import BookingForm from '@/src/components/BookingForm';

export default function Contact() {
  return (
    <div className="pt-40 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-16"
          >
            <div>
              <span className="text-brand-orange font-bold uppercase tracking-widest text-xs mb-6 block">Get in Touch</span>
              <h1 className="text-6xl md:text-8xl font-serif text-slate-900 leading-tight">
                Let's Start a <span className="text-brand-orange">Conversation.</span>
              </h1>
              <p className="text-slate-500 font-light leading-relaxed tracking-wide max-w-md mt-8">
                Our team is dedicated to crafting your perfect dining experience. For private events or special requests, please reach out.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="w-16 h-16 rounded-[20px] bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0">
                  <MapPin size={28} />
                </div>
                <h4 className="font-serif text-2xl text-slate-900">Location</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  123 Heritage Lane, Rajkot,<br />Gujarat, India 360001
                </p>
              </div>
              <div className="space-y-6">
                <div className="w-16 h-16 rounded-[20px] bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0">
                  <Phone size={28} />
                </div>
                <h4 className="font-serif text-2xl text-slate-900">Reservations</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  +91 98765 43210<br />+91 12345 67890
                </p>
              </div>
              <div className="space-y-6">
                <div className="w-16 h-16 rounded-[20px] bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0">
                  <Mail size={28} />
                </div>
                <h4 className="font-serif text-2xl text-slate-900">Email</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  hello@heritagekitchen.com<br />events@heritagekitchen.com
                </p>
              </div>
              <div className="space-y-6">
                <div className="w-16 h-16 rounded-[20px] bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0">
                  <Clock size={28} />
                </div>
                <h4 className="font-serif text-2xl text-slate-900">Hours</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Lunch: 12pm - 3pm<br />Dinner: 7pm - 11pm
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <BookingForm />
          </motion.div>
        </div>
      </div>
    </div>
  );
}


