import React, { useState } from 'react';
import { X, User, MapPin, Package, FileText, LogOut, ShieldCheck, Truck, Plus, CheckCircle2, Bell, Heart, ShoppingBag } from 'lucide-react';

export default function UserProfileModal({
  isOpen,
  onClose,
  user,
  onLogout,
  orders = [],
  onTrackOrder,
  onOpenAdmin,
  onOpenWishlist,
  onOpenCart
}) {
  if (!isOpen || !user) return null;

  const [activeTab, setActiveTab] = useState('profile'); // 'profile', 'orders', 'addresses', 'notifications'
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      title: 'Primary Address',
      street: user.address || '104 Medical Enclave, Sector 18',
      city: 'New Delhi',
      pincode: '110001',
      phone: user.phone || '+91 98765 43210',
      isDefault: true
    }
  ]);

  const notifications = [
    { id: 1, title: 'Order Dispatched', desc: 'Order ORD-2026-9812 has been packed and dispatched via priority courier.', date: 'Today' },
    { id: 2, title: 'Prescription Verified', desc: 'Your uploaded prescription for Broad-Spectrum Vet chewable was approved.', date: 'Yesterday' }
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]">
        
        {/* Top Banner */}
        <div className="p-6 bg-slate-950 text-white flex items-center justify-between border-b border-amber-400/20">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-tr from-amber-400 to-amber-200 text-slate-950 font-black rounded-2xl flex items-center justify-center text-xl shadow-lg border border-white/20">
              {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold tracking-tight text-white">{user.name}</h2>
                <span className={`px-2 py-0.5 rounded text-[10px] font-black ${
                  user.role === 'admin' ? 'bg-amber-400 text-slate-950' : 'bg-emerald-600 text-white'
                }`}>
                  {user.role === 'admin' ? 'SYSTEM ADMIN' : 'VERIFIED ACCOUNT'}
                </span>
              </div>
              <p className="text-xs text-slate-300">{user.email} • {user.phone}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {user.role === 'admin' && (
              <button
                onClick={() => {
                  onClose();
                  onOpenAdmin();
                }}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black rounded-xl shadow transition-colors flex items-center gap-1"
              >
                <ShieldCheck className="w-4 h-4" /> Admin Panel
              </button>
            )}
            <button 
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50 overflow-x-auto text-xs font-bold">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-5 py-3 border-b-2 flex items-center gap-2 transition-all whitespace-nowrap ${
              activeTab === 'profile'
                ? 'border-blue-900 text-blue-900 bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profile</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`px-5 py-3 border-b-2 flex items-center gap-2 transition-all whitespace-nowrap ${
              activeTab === 'orders'
                ? 'border-blue-900 text-blue-900 bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>My Orders ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`px-5 py-3 border-b-2 flex items-center gap-2 transition-all whitespace-nowrap ${
              activeTab === 'addresses'
                ? 'border-blue-900 text-blue-900 bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>Saved Addresses</span>
          </button>

          <button
            onClick={() => setActiveTab('notifications')}
            className={`px-5 py-3 border-b-2 flex items-center gap-2 transition-all whitespace-nowrap ${
              activeTab === 'notifications'
                ? 'border-blue-900 text-blue-900 bg-white'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Bell className="w-4 h-4" />
            <span>Notifications</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto flex-1 text-xs text-slate-700">
          
          {/* PROFILE */}
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <h4 className="font-bold text-slate-900 text-sm">Customer Profile Information</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Full Name</label>
                  <input type="text" readOnly value={user.name} className="w-full p-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-900" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Mobile Number</label>
                  <input type="text" readOnly value={user.phone} className="w-full p-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-900" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Email Address</label>
                  <input type="email" readOnly value={user.email} className="w-full p-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-900" />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Delivery Address</label>
                  <input type="text" readOnly value={user.address || '104 Medical Enclave, Sector 18, New Delhi'} className="w-full p-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-900" />
                </div>
              </div>

              {/* Shortcuts */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-3">
                <button
                  onClick={() => {
                    onClose();
                    onOpenWishlist && onOpenWishlist();
                  }}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl flex items-center gap-1.5"
                >
                  <Heart className="w-4 h-4 text-rose-500" /> View Saved Wishlist
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onOpenCart && onOpenCart();
                  }}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl flex items-center gap-1.5"
                >
                  <ShoppingBag className="w-4 h-4 text-amber-500" /> View Shopping Cart
                </button>
              </div>

              <div className="pt-4 border-t border-slate-200 flex justify-end">
                <button
                  onClick={() => {
                    onLogout();
                    onClose();
                  }}
                  className="px-4 py-2 bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            </div>
          )}

          {/* MY ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              {orders.length === 0 ? (
                <div className="text-center py-12">
                  <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <h3 className="text-sm font-bold text-slate-700">No orders placed yet</h3>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto mb-4">Your past medical and pet care purchases will appear here.</p>
                  <button onClick={onClose} className="px-4 py-2 bg-slate-950 text-amber-400 text-xs font-bold rounded-xl shadow">Start Shopping</button>
                </div>
              ) : (
                orders.map((ord, idx) => (
                  <div key={ord.id || idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
                    <div className="flex items-center justify-between flex-wrap gap-2 border-b border-slate-200 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-blue-950">ID: {ord.id}</span>
                          <span className="text-[10px] text-slate-500">• {ord.date || 'Today'}</span>
                        </div>
                        <p className="text-xs text-slate-600 font-medium">Items: {ord.items?.length || 1} product(s)</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 border border-emerald-300 text-[11px] font-bold rounded-md flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {ord.status || 'Order Placed'}
                        </span>
                        <button
                          onClick={() => {
                            onClose();
                            onTrackOrder(ord);
                          }}
                          className="px-3 py-1.5 bg-slate-950 text-amber-400 hover:bg-slate-900 text-xs font-bold rounded-xl shadow flex items-center gap-1.5 transition-colors"
                        >
                          <Truck className="w-3.5 h-3.5" />
                          Track Status
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-1">
                      <span className="text-slate-600">Total Paid: <strong className="text-slate-950">₹{(ord.total || 0).toLocaleString('en-IN')}</strong></span>
                      <span className="text-slate-500">Payment Method: {ord.paymentMethod || 'Prepaid'}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* SAVED ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Saved Delivery Addresses</h4>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {addresses.map(addr => (
                  <div key={addr.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl relative space-y-2">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-900 text-[10px] font-bold rounded-md uppercase">
                      Primary Address
                    </span>
                    <h5 className="text-xs font-bold text-slate-900">{addr.title}</h5>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {addr.street},<br />
                      {addr.city} - {addr.pincode}
                    </p>
                    <p className="text-xs text-slate-500 font-medium">Phone: {addr.phone}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === 'notifications' && (
            <div className="space-y-3">
              {notifications.map(n => (
                <div key={n.id} className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-900 flex items-center justify-center shrink-0">
                    <Bell className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between">
                      <h5 className="font-bold text-slate-900 text-xs">{n.title}</h5>
                      <span className="text-[10px] text-slate-400">{n.date}</span>
                    </div>
                    <p className="text-slate-600 text-xs mt-0.5 leading-relaxed">{n.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
