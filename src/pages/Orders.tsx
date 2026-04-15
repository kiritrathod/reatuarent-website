import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  XCircle,
  Phone,
  User as UserIcon
} from 'lucide-react';
import { collection, addDoc, query, where, onSnapshot, orderBy, serverTimestamp, doc, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { cn } from '@/src/lib/utils';

export default function Orders() {
  const { user, signInWithGoogle } = useAuth();
  const { items, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.displayName || '');
      const q = query(
        collection(db, 'orders'),
        where('userId', '==', user.uid),
        orderBy('createdAt', 'desc')
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const ordersData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setOrders(ordersData);
        setLoading(false);
      });

      return () => unsubscribe();
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || items.length === 0) return;

    setCheckoutLoading(true);
    try {
      await addDoc(collection(db, 'orders'), {
        userId: user.uid,
        userName: name,
        userPhone: phone,
        items: items.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        totalPrice,
        status: 'pending',
        createdAt: serverTimestamp()
      });
      clearCart();
      setPhone('');
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Failed to place order. Please try again.");
    } finally {
      setCheckoutLoading(false);
    }
  };

  const cancelOrder = async (orderId: string) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), {
        status: 'cancelled'
      });
    } catch (error) {
      console.error("Error cancelling order:", error);
    }
  };

  if (!user) {
    return (
      <div className="pt-40 pb-32 px-6 flex items-center justify-center min-h-[70vh]">
        <div className="max-w-md w-full text-center space-y-8 bg-white p-12 rounded-[40px] shadow-2xl border border-slate-100">
          <div className="w-20 h-20 bg-brand-orange/10 rounded-full flex items-center justify-center mx-auto text-brand-orange">
            <ShoppingBag size={40} />
          </div>
          <div>
            <h1 className="text-3xl font-serif text-slate-900 mb-4">Your Orders</h1>
            <p className="text-slate-500">Please sign in to view your orders and checkout.</p>
          </div>
          <button onClick={signInWithGoogle} className="btn-primary w-full py-5 flex items-center justify-center gap-3">
            Sign In with Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-40 pb-32 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
        
        {/* Left: Cart & Checkout */}
        <div className="lg:col-span-1 space-y-12">
          <section>
            <h2 className="text-3xl font-serif text-slate-900 mb-8 flex items-center gap-3">
              <ShoppingBag className="text-brand-orange" /> Your Cart
            </h2>
            
            {items.length === 0 ? (
              <div className="bg-slate-50 rounded-[32px] p-12 text-center border border-dashed border-slate-200">
                <p className="text-slate-400 text-sm">Your cart is empty</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  {items.map((item) => (
                    <div key={item.id} className="bg-white p-4 rounded-2xl border border-slate-100 flex gap-4 group">
                      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-grow flex flex-col justify-between">
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">{item.name}</h4>
                          <p className="text-xs text-brand-orange font-bold">₹{item.price}</p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 bg-slate-50 rounded-lg p-1">
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-6 h-6 flex items-center justify-center hover:bg-white rounded-md transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-6 h-6 flex items-center justify-center hover:bg-white rounded-md transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-slate-300 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-brand-orange/5 p-8 rounded-[32px] space-y-4">
                  <div className="flex justify-between items-center text-slate-600">
                    <span className="text-sm">Subtotal</span>
                    <span className="font-bold">₹{totalPrice}</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-900 pt-4 border-t border-brand-orange/10">
                    <span className="text-lg font-serif">Total</span>
                    <span className="text-2xl font-bold text-brand-orange">₹{totalPrice}</span>
                  </div>
                </div>

                <form onSubmit={handleCheckout} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 ml-4">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input 
                        required
                        type="tel"
                        placeholder="98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-12 pr-6 py-4 bg-white border border-slate-100 rounded-2xl focus:outline-none focus:border-brand-orange focus:ring-4 focus:ring-brand-orange/5 transition-all"
                      />
                    </div>
                  </div>
                  <button 
                    disabled={checkoutLoading}
                    className="btn-primary w-full py-5 flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {checkoutLoading ? 'Placing Order...' : 'Place Order Now'} <ArrowRight size={18} />
                  </button>
                </form>
              </div>
            )}
          </section>
        </div>

        {/* Right: Order History */}
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="text-3xl font-serif text-slate-900 mb-8">Order History</h2>
            
            {loading ? (
              <div className="space-y-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-32 bg-slate-50 animate-pulse rounded-[32px]" />
                ))}
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-20 bg-slate-50 rounded-[40px] border border-dashed border-slate-200">
                <p className="text-slate-400">No orders found yet. Start your feast!</p>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map((order) => (
                  <motion.div 
                    layout
                    key={order.id}
                    className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Order #{order.id.slice(-6)}</span>
                          <StatusBadge status={order.status} />
                        </div>
                        <p className="text-xs text-slate-500">{new Date(order.createdAt?.toDate()).toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-slate-900">₹{order.totalPrice}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">{order.items.length} Items</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {order.items.map((item: any, i: number) => (
                        <span key={i} className="px-3 py-1 bg-slate-50 rounded-lg text-[10px] text-slate-600 border border-slate-100">
                          {item.quantity}x {item.name}
                        </span>
                      ))}
                    </div>

                    {order.status === 'pending' && (
                      <div className="flex justify-end border-t border-slate-50 pt-6">
                        <button 
                          onClick={() => cancelOrder(order.id)}
                          className="text-xs font-bold text-red-500 hover:text-red-600 transition-colors flex items-center gap-2"
                        >
                          <XCircle size={14} /> Cancel Order
                        </button>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    pending: "bg-amber-50 text-amber-600 border-amber-100",
    confirmed: "bg-emerald-50 text-emerald-600 border-emerald-100",
    cancelled: "bg-red-50 text-red-600 border-red-100"
  };

  const icons = {
    pending: <Clock size={12} />,
    confirmed: <CheckCircle2 size={12} />,
    cancelled: <XCircle size={12} />
  };

  return (
    <span className={cn(
      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border flex items-center gap-1.5",
      styles[status as keyof typeof styles]
    )}>
      {icons[status as keyof typeof icons]}
      {status}
    </span>
  );
}
