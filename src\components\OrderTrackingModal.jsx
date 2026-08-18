import React, { useState } from 'react';
import { X, CheckCircle2, Truck, Package, ShieldCheck, MapPin, Search } from 'lucide-react';

export default function OrderTrackingModal({
  isOpen,
  onClose,
  order,
  allOrders = []
}) {
  const [searchOrderId, setSearchOrderId] = useState('');
  const [activeOrder, setActiveOrder] = useState(order);

  if (!isOpen) return null;

  const currentActiveOrder = activeOrder || order || (allOrders.length > 0 ? allOrders[0] : null);

  const steps = [
    { key: 'placed', label: 'Order Placed', desc: 'Order received & recorded' },
    { key: 'confirmed', label: 'Order Confirmed', desc: 'Medical & Rx details verified' },
    { key: 'preparing', label: 'Preparing', desc: 'Quality check & cold-chain packing' },
    { key: 'shipped', label: 'Shipped', desc: 'Dispatched with medical express courier' },
    { key: 'out_for_delivery', label: 'Out for Delivery', desc: 'Delivery executive on the way' },
    { key: 'delivered', label: 'Delivered', desc: 'Successfully delivered to customer' }
  ];

  // Determine current step index based on order status string
  const getStepIndex = (status) => {
    switch (status?.toLowerCase()) {
      case 'order placed':
        return 0;
      case 'order confirmed':
      case 'prescription verified':
      case 'rx approved':
        return 1;
      case 'preparing':
      case 'packed':
        return 2;
      case 'shipped':
      case 'dispatched / in transit':
      case 'in transit':
        return 3;
      case 'out for delivery':
        return 4;
      case 'delivered':
      case 'completed':
        return 5;
      default:
        return 3;
    }
  };

  const currentStep = getStepIndex(currentActiveOrder?.status);

  const handleSearchOrder = (e) => {
    e.preventDefault();
    if (!searchOrderId.trim()) return;
    const found = allOrders.find(o => o.id.toLowerCase() === searchOrderId.trim().toLowerCase());
    if (found) {
      setActiveOrder(found);
    } else {
      alert(`Order ID "${searchOrderId}" not found. Showing sample active order.`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 bg-slate-950 text-white flex items-center justify-between border-b border-amber-400/20">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-bold rounded-md">
                Live Order Tracker
              </span>
              <span className="text-xs text-slate-300 font-mono">ID: {currentActiveOrder?.id || 'ORD-2026-9812'}</span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white">Track Order Delivery Status</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto flex-1">
          
          {/* Order ID Lookup Form */}
          <form onSubmit={handleSearchOrder} className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Enter Order ID (e.g. ORD-2026-9812)..."
                value={searchOrderId}
                onChange={(e) => setSearchOrderId(e.target.value)}
                className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-xs font-mono font-bold uppercase focus:ring-2 focus:ring-amber-400 outline-none"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            </div>
            <button
              type="submit"
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-colors"
            >
              Lookup
            </button>
          </form>

          {currentActiveOrder ? (
            <>
              {/* Status Summary Banner */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-950 text-amber-400 rounded-xl flex items-center justify-center shadow-md">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-500 font-bold uppercase">Current Delivery Status</p>
                    <h3 className="text-sm font-black text-slate-950 flex items-center gap-2">
                      <span>{currentActiveOrder.status || 'In Transit'}</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    </h3>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[11px] text-slate-500 font-bold uppercase">Estimated Arrival</p>
                  <p className="text-xs font-black text-emerald-700">{currentActiveOrder.estimatedDelivery || 'Tomorrow by 2:00 PM'}</p>
                </div>
              </div>

              {/* 6-Step Visual Pipeline Timeline (Section 13) */}
              <div className="py-2 px-1">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4">6-Step Order Status Pipeline</h4>
                
                <div className="relative pl-2">
                  <div className="space-y-5 relative z-10">
                    {steps.map((step, idx) => {
                      const isDone = idx <= currentStep;
                      const isCurrent = idx === currentStep;

                      return (
                        <div key={step.key} className="flex items-start gap-4">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all shadow ${
                            isDone 
                              ? 'bg-emerald-600 text-white ring-4 ring-emerald-100' 
                              : 'bg-slate-100 text-slate-400 border border-slate-300'
                          }`}>
                            {isDone ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                          </div>

                          <div className="flex-1 pt-0.5">
                            <div className="flex items-center justify-between">
                              <h5 className={`text-xs font-bold ${isCurrent ? 'text-blue-950 text-sm font-black' : isDone ? 'text-slate-900' : 'text-slate-400'}`}>
                                {step.label}
                              </h5>
                              {isCurrent && (
                                <span className="px-2 py-0.5 bg-amber-400 text-slate-950 text-[10px] font-black rounded-full animate-pulse">
                                  Current Status
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500 mt-0.5">{step.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Order Info & Delivery Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1 text-xs">
                  <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
                    <MapPin className="w-4 h-4 text-blue-900" />
                    <span>Delivery Address</span>
                  </div>
                  <p className="text-slate-600 leading-normal">
                    {currentActiveOrder.address?.street || '104 Medical Enclave, Sector 18'},<br />
                    {currentActiveOrder.address?.city || 'New Delhi'}, {currentActiveOrder.address?.pincode || '110001'}
                  </p>
                  <p className="text-slate-700 font-bold pt-1">Phone: {currentActiveOrder.address?.phone || '+91 98765 43210'}</p>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1 text-xs">
                  <div className="flex items-center gap-2 font-bold text-slate-900 mb-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Order Details</span>
                  </div>
                  <p className="text-slate-600">Order Date: <strong className="text-slate-900">{currentActiveOrder.date}</strong></p>
                  <p className="text-slate-600">Payment: <strong className="text-slate-900">{currentActiveOrder.paymentMethod}</strong></p>
                  <p className="text-slate-600">Total Amount: <strong className="text-slate-950">₹{currentActiveOrder.total?.toLocaleString('en-IN')}</strong></p>
                </div>
              </div>

              {/* Ordered Products List */}
              <div>
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">Ordered Items</h4>
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
                  {currentActiveOrder.items?.map((item, i) => (
                    <div key={i} className="p-3 bg-white flex items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-100 border flex items-center justify-center font-bold text-slate-400 overflow-hidden shrink-0">
                          {item.image ? <img src={item.image} alt={item.name} className="w-full h-full object-cover" /> : <Package className="w-5 h-5" />}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 line-clamp-1">{item.name}</p>
                          <p className="text-[11px] text-slate-500">Qty: {item.quantity || 1} × ₹{(item.price || 0).toLocaleString('en-IN')}</p>
                        </div>
                      </div>
                      <span className="font-extrabold text-slate-900">₹{((item.price || 0) * (item.quantity || 1)).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-slate-500 text-xs">
              No active order selected. Please enter an Order ID above.
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
          <div className="text-xs text-slate-600 font-bold">
            Need help? Contact 24/7 Helpline: +91 1800-BAWAA-MED
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-950 text-white font-bold text-xs rounded-xl hover:bg-slate-900 transition-colors shadow"
          >
            Close Tracker
          </button>
        </div>

      </div>
    </div>
  );
}
