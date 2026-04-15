import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Phone, 
  User as UserIcon,
  ShoppingBag,
  TrendingUp,
  AlertCircle,
  Search,
  Filter,
  ClipboardList,
  Plus
} from 'lucide-react';
import { collection, query, onSnapshot, orderBy, doc, updateDoc, where, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { cn } from '@/src/lib/utils';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'orders' | 'bookings'>('orders');
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [showNewBookingModal, setShowNewBookingModal] = useState(false);

  const isAdmin = user?.email === 'rkeyur93@gmail.com';

  useEffect(() => {
    if (isAdmin) {
      // Listen to Orders
      const qOrders = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
      const unsubscribeOrders = onSnapshot(qOrders, (snapshot) => {
        setOrders(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      });

      // Listen to Bookings
      const qBookings = query(collection(db, 'bookings'), orderBy('createdAt', 'desc'));
      const unsubscribeBookings = onSnapshot(qBookings, (snapshot) => {
        setBookings(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        setLoading(false);
      });

      return () => {
        unsubscribeOrders();
        unsubscribeBookings();
      };
    }
  }, [isAdmin]);

  const updateOrderStatus = async (orderId: string, status: string) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { status });
    } catch (error) {
      console.error("Error updating order:", error);
    }
  };

  const updateBookingStatus = async (bookingId: string, status: string) => {
    try {
      await updateDoc(doc(db, 'bookings', bookingId), { status });
    } catch (error) {
      console.error("Error updating booking:", error);
    }
  };

  if (!isAdmin) {
    return (
      <div className="pt-40 pb-32 px-6 flex items-center justify-center min-h-[70vh]">
        <div className="max-w-md w-full text-center space-y-6 bg-white p-12 rounded-[40px] shadow-2xl border border-slate-100">
          <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto text-red-500">
            <AlertCircle size={40} />
          </div>
          <h1 className="text-3xl font-serif text-slate-900">Access Denied</h1>
          <p className="text-slate-500">This area is reserved for administrators only.</p>
        </div>
      </div>
    );
  }

  const filteredOrders = orders.filter(order => {
    const matchesFilter = filter === 'all' || order.status === filter;
    const matchesSearch = order.id.toLowerCase().includes(search.toLowerCase()) || 
                          order.userName.toLowerCase().includes(search.toLowerCase()) ||
                          order.userPhone.includes(search);
    return matchesFilter && matchesSearch;
  });

  const filteredBookings = bookings.filter(booking => {
    const matchesFilter = filter === 'all' || booking.status === filter;
    const matchesSearch = booking.id.toLowerCase().includes(search.toLowerCase()) || 
                          booking.userName.toLowerCase().includes(search.toLowerCase()) ||
                          booking.userEmail?.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    orders: orders.length,
    bookings: bookings.length,
    pendingOrders: orders.filter(o => o.status === 'pending').length,
    pendingBookings: bookings.filter(b => b.status === 'pending').length,
  };

  return (
    <div className="pt-40 pb-32 px-6 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header & Stats */}
        <div className="flex flex-wrap justify-between items-end gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-brand-orange rounded-2xl flex items-center justify-center text-white">
                <ShieldCheck size={24} />
              </div>
              <h1 className="text-4xl font-serif text-slate-900">Admin <span className="text-brand-orange">Portal</span></h1>
            </div>
            <p className="text-slate-500">Manage your restaurant's orders and table bookings.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full lg:w-auto">
            <StatCard label="Total Orders" value={stats.orders} icon={<ShoppingBag size={16} />} />
            <StatCard label="Total Bookings" value={stats.bookings} icon={<ClipboardList size={16} />} />
            <StatCard label="Pending Orders" value={stats.pendingOrders} icon={<Clock size={16} />} color="text-amber-500" />
            <StatCard label="Pending Bookings" value={stats.pendingBookings} icon={<Clock size={16} />} color="text-brand-orange" />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 border-b border-slate-200">
          <button 
            onClick={() => { setActiveTab('orders'); setFilter('all'); }}
            className={cn(
              "pb-4 px-6 text-sm font-bold uppercase tracking-widest transition-all relative",
              activeTab === 'orders' ? "text-brand-orange" : "text-slate-400 hover:text-slate-600"
            )}
          >
            Orders
            {activeTab === 'orders' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-brand-orange" />}
          </button>
          <button 
            onClick={() => { setActiveTab('bookings'); setFilter('all'); }}
            className={cn(
              "pb-4 px-6 text-sm font-bold uppercase tracking-widest transition-all relative",
              activeTab === 'bookings' ? "text-brand-orange" : "text-slate-400 hover:text-slate-600"
            )}
          >
            Bookings
            {activeTab === 'bookings' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-brand-orange" />}
          </button>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center justify-between gap-6 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="relative flex-grow max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text"
              placeholder={`Search ${activeTab}...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-6 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:border-brand-orange transition-all text-sm"
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 overflow-x-auto">
              {['all', 'pending', 'confirmed', 'cancelled'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={cn(
                    "px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all border whitespace-nowrap",
                    filter === f 
                      ? "bg-brand-orange text-white border-brand-orange shadow-md" 
                      : "bg-white text-slate-500 border-slate-100 hover:border-brand-orange/30"
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
            {activeTab === 'bookings' && (
              <button 
                onClick={() => setShowNewBookingModal(true)}
                className="btn-primary py-3 px-6 text-[10px] flex items-center gap-2 whitespace-nowrap"
              >
                <Plus size={14} /> New Booking
              </button>
            )}
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-[40px] border border-slate-100 shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            {activeTab === 'orders' ? (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Order ID</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Customer</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Items</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Total</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Status</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  <AnimatePresence mode="popLayout">
                    {filteredOrders.map((order) => (
                      <motion.tr 
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        key={order.id} 
                        className="hover:bg-slate-50/30 transition-colors group"
                      >
                        <td className="px-8 py-6">
                          <span className="text-xs font-mono text-slate-400">#{order.id.slice(-6)}</span>
                          <p className="text-[10px] text-slate-400 mt-1">{new Date(order.createdAt?.toDate()).toLocaleTimeString()}</p>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                              <UserIcon size={14} />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-900">{order.userName}</p>
                              <p className="text-xs text-slate-500 flex items-center gap-1">
                                <Phone size={10} /> {order.userPhone}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex flex-wrap gap-1 max-w-[200px]">
                            {order.items.map((item: any, i: number) => (
                              <span key={i} className="px-2 py-0.5 bg-slate-100 rounded text-[9px] text-slate-600">
                                {item.quantity}x {item.name}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className="text-sm font-bold text-brand-orange">₹{order.totalPrice}</span>
                        </td>
                        <td className="px-8 py-6">
                          <StatusBadge status={order.status} />
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            {order.status === 'pending' && (
                              <>
                                <button 
                                  onClick={() => updateOrderStatus(order.id, 'confirmed')}
                                  className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors"
                                  title="Confirm Order"
                                >
                                  <CheckCircle2 size={16} />
                                </button>
                                <button 
                                  onClick={() => updateOrderStatus(order.id, 'cancelled')}
                                  className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                                  title="Cancel Order"
                                >
                                  <XCircle size={16} />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Booking ID</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Customer</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Schedule</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Guests</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Status</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  <AnimatePresence mode="popLayout">
                    {filteredBookings.map((booking) => (
                      <motion.tr 
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        key={booking.id} 
                        className="hover:bg-slate-50/30 transition-colors group"
                      >
                        <td className="px-8 py-6">
                          <span className="text-xs font-mono text-slate-400">#{booking.id.slice(-6)}</span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                              <UserIcon size={14} />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-900">{booking.userName}</p>
                              <p className="text-xs text-slate-500">{booking.userEmail}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <p className="text-sm font-bold text-slate-900">{booking.date}</p>
                          <p className="text-xs text-slate-500">{booking.time}</p>
                        </td>
                        <td className="px-8 py-6">
                          <span className="text-sm font-bold text-slate-900">{booking.guests} Guests</span>
                        </td>
                        <td className="px-8 py-6">
                          <StatusBadge status={booking.status} />
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            {booking.status === 'pending' && (
                              <>
                                <button 
                                  onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                                  className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors"
                                  title="Confirm Booking"
                                >
                                  <CheckCircle2 size={16} />
                                </button>
                                <button 
                                  onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                                  className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                                  title="Cancel Booking"
                                >
                                  <XCircle size={16} />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            )}
          </div>
          {(activeTab === 'orders' ? filteredOrders : filteredBookings).length === 0 && (
            <div className="py-20 text-center">
              <p className="text-slate-400 text-sm">No {activeTab} found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* New Booking Modal */}
      <AnimatePresence>
        {showNewBookingModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNewBookingModal(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[40px] shadow-2xl overflow-hidden"
            >
              <div className="p-10">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-serif text-slate-900">New Manual Booking</h3>
                  <button onClick={() => setShowNewBookingModal(false)} className="text-slate-400 hover:text-slate-600">
                    <XCircle size={24} />
                  </button>
                </div>
                <AdminBookingForm onSuccess={() => setShowNewBookingModal(false)} />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AdminBookingForm({ onSuccess }: { onSuccess: () => void }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    userName: '',
    userEmail: '',
    date: '',
    time: '07:00 PM',
    guests: 2
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await addDoc(collection(db, 'bookings'), {
        ...formData,
        userId: user?.uid || 'admin-manual',
        status: 'confirmed',
        createdAt: serverTimestamp()
      });
      onSuccess();
    } catch (error) {
      console.error("Error adding booking:", error);
      alert("Failed to add booking.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-4">Customer Name</label>
          <input 
            required
            type="text"
            value={formData.userName}
            onChange={(e) => setFormData({ ...formData, userName: e.target.value })}
            className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-orange transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-4">Email</label>
          <input 
            required
            type="email"
            value={formData.userEmail}
            onChange={(e) => setFormData({ ...formData, userEmail: e.target.value })}
            className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-orange transition-all"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-4">Date</label>
          <input 
            required
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-orange transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-4">Time</label>
          <select 
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-orange transition-all"
          >
            {['06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM', '09:00 PM', '09:30 PM', '10:00 PM'].map(t => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-4">Guests</label>
        <input 
          required
          type="number"
          min="1"
          max="20"
          value={formData.guests}
          onChange={(e) => setFormData({ ...formData, guests: parseInt(e.target.value) })}
          className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-orange transition-all"
        />
      </div>
      <button 
        disabled={loading}
        className="btn-primary w-full py-5 flex items-center justify-center gap-3 disabled:opacity-50"
      >
        {loading ? 'Adding...' : 'Confirm Booking'}
      </button>
    </form>
  );
}

function StatCard({ label, value, icon, color = "text-slate-900" }: any) {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
      <div className="flex items-center gap-2 text-slate-400 mb-2">
        {icon}
        <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
      </div>
      <p className={cn("text-2xl font-bold", color)}>{value}</p>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    pending: "bg-amber-50 text-amber-600 border-amber-100",
    confirmed: "bg-emerald-50 text-emerald-600 border-emerald-100",
    cancelled: "bg-red-50 text-red-600 border-red-100"
  };

  return (
    <span className={cn(
      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border",
      styles[status as keyof typeof styles]
    )}>
      {status}
    </span>
  );
}
