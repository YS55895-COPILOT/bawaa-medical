import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  Upload, 
  Building2, 
  CreditCard, 
  ArrowRight,
  ArrowLeft,
  QrCode,
  Truck,
  Pill,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CheckoutModal({ 
  isOpen, 
  onClose, 
  cartItems, 
  onOrderComplete,
  onOpenTracking
}) {
  const [step, setStep] = useState(1); // 1: Customer Info, 2: Address, 3: Summary, 4: Payment, 5: Confirmation
  const [formData, setFormData] = useState({
    fullName: 'Dr. Rahul Sharma',
    email: 'rahul.sharma@bawaamedical.com',
    phone: '+91 98765 43210',
    street: '104 Medical Enclave, Sector 18',
    city: 'New Delhi',
    pincode: '110001',
    state: 'Delhi',
    paymentMethod: 'upi', // 'upi', 'card', 'netbanking', 'cod'
    upiId: 'rahul@upi',
    cardNumber: '•••• •••• •••• 4242',
    cardExp: '12/28',
    cardCvc: '884',
    prescriptionUploaded: false
  });

  const [placedOrder, setPlacedOrder] = useState(null);

  if (!isOpen) return null;

  const rxItemsInCart = cartItems.filter(item => item.rxRequired);
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const isFreeShipping = subtotal >= 999;
  const shippingFee = isFreeShipping ? 0 : 99;
  const gstTax = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + shippingFee + gstTax;

  const handleNextStep = () => {
    if (step < 4) {
      setStep(step + 1);
    } else if (step === 4) {
      // Complete Order
      const newOrderNum = 'ORD-2026-' + Math.floor(1000 + Math.random() * 9000);
      const createdOrder = {
        id: newOrderNum,
        date: new Date().toISOString().split('T')[0],
        items: [...cartItems],
        total: grandTotal,
        status: 'Order Placed',
        address: {
          street: formData.street,
          city: formData.city,
          pincode: formData.pincode,
          state: formData.state,
          phone: formData.phone
        },
        paymentMethod: formData.paymentMethod === 'card' ? 'Credit/Debit Card' : formData.paymentMethod === 'upi' ? 'UPI Instant Pay' : formData.paymentMethod === 'netbanking' ? 'Net Banking' : 'Cash on Delivery',
        estimatedDelivery: 'Tomorrow by 2:00 PM'
      };

      setPlacedOrder(createdOrder);
      setStep(5);
      
      // Fire celebration confetti
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });

      onOrderComplete(createdOrder);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-amber-400/30 flex flex-col max-h-[90vh]">
        
        {/* Top Header */}
        <div className="bg-slate-950 text-white px-6 py-4 flex items-center justify-between border-b border-amber-400/20">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <h2 className="font-bold text-lg text-white">BAWAA Secure Checkout</h2>
          </div>
          {step < 5 && (
            <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </button>
          )}
        </div>

        {/* 5-Step Progress Bar */}
        {step < 5 && (
          <div className="bg-slate-900 text-white px-6 py-3 border-b border-slate-800 text-xs">
            <div className="flex items-center justify-between max-w-xl mx-auto overflow-x-auto">
              {[
                { s: 1, label: 'Customer' },
                { s: 2, label: 'Address' },
                { s: 3, label: 'Summary' },
                { s: 4, label: 'Payment' },
                { s: 5, label: 'Confirmation' }
              ].map((st, i, arr) => (
                <React.Fragment key={st.s}>
                  <div className={`flex items-center gap-1.5 font-bold whitespace-nowrap ${step >= st.s ? 'text-amber-400' : 'text-slate-500'}`}>
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${
                      step >= st.s ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {st.s}
                    </span>
                    <span>{st.label}</span>
                  </div>
                  {i < arr.length - 1 && <div className={`h-0.5 w-6 sm:w-10 ${step > st.s ? 'bg-amber-400' : 'bg-slate-800'}`}></div>}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        {/* Step Body */}
        <div className="p-6 overflow-y-auto flex-1 text-xs text-slate-700 space-y-4">
          
          {/* STEP 1: Customer Information */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 border-b pb-2">
                Step 1: Customer Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Full Name *</label>
                  <input 
                    type="text" 
                    value={formData.fullName} 
                    onChange={e => setFormData({...formData, fullName: e.target.value})}
                    required
                    className="w-full p-2.5 border rounded-xl bg-slate-50 focus:bg-white text-xs font-medium focus:ring-2 focus:ring-blue-900 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Mobile Number *</label>
                  <input 
                    type="text" 
                    value={formData.phone} 
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    required
                    className="w-full p-2.5 border rounded-xl bg-slate-50 focus:bg-white text-xs font-medium focus:ring-2 focus:ring-blue-900 outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">Email Address *</label>
                  <input 
                    type="email" 
                    value={formData.email} 
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    required
                    className="w-full p-2.5 border rounded-xl bg-slate-50 focus:bg-white text-xs font-medium focus:ring-2 focus:ring-blue-900 outline-none"
                  />
                </div>
              </div>

              {rxItemsInCart.length > 0 && (
                <div className="p-3 bg-amber-50 border border-amber-300 rounded-xl space-y-2 text-amber-950">
                  <div className="font-bold flex items-center gap-1.5">
                    <Pill className="w-4 h-4 text-red-600" />
                    Rx Requirement Notification:
                  </div>
                  <p className="text-[11px] leading-relaxed">
                    Cart contains regulated medicines ({rxItemsInCart.map(i => i.name).join(', ')}). Verification will be confirmed upon order placement.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: Delivery Address */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 border-b pb-2">
                Step 2: Delivery Address
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 mb-1">House / Flat / Clinic Street Address *</label>
                  <input 
                    type="text" 
                    value={formData.street} 
                    onChange={e => setFormData({...formData, street: e.target.value})}
                    required
                    className="w-full p-2.5 border rounded-xl bg-slate-50 focus:bg-white text-xs font-medium focus:ring-2 focus:ring-blue-900 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">City *</label>
                  <input 
                    type="text" 
                    value={formData.city} 
                    onChange={e => setFormData({...formData, city: e.target.value})}
                    required
                    className="w-full p-2.5 border rounded-xl bg-slate-50 focus:bg-white text-xs font-medium focus:ring-2 focus:ring-blue-900 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">State *</label>
                  <input 
                    type="text" 
                    value={formData.state} 
                    onChange={e => setFormData({...formData, state: e.target.value})}
                    required
                    className="w-full p-2.5 border rounded-xl bg-slate-50 focus:bg-white text-xs font-medium focus:ring-2 focus:ring-blue-900 outline-none"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Pincode *</label>
                  <input 
                    type="text" 
                    value={formData.pincode} 
                    onChange={e => setFormData({...formData, pincode: e.target.value})}
                    required
                    className="w-full p-2.5 border rounded-xl bg-slate-50 focus:bg-white text-xs font-medium focus:ring-2 focus:ring-blue-900 outline-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Order Summary */}
          {step === 3 && (
            <div className="space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 border-b pb-2">
                Step 3: Order Summary
              </h3>

              <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto space-y-2 pr-2">
                {cartItems.map((item) => (
                  <div key={item.id} className="pt-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded-lg border" />
                      <div>
                        <div className="font-bold text-slate-900">{item.name}</div>
                        <div className="text-[11px] text-slate-500 font-mono">Qty: {item.quantity} × ₹{item.price.toLocaleString('en-IN')}</div>
                      </div>
                    </div>
                    <div className="font-bold text-slate-900">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>

              {/* Order Cost Breakdown */}
              <div className="bg-slate-950 text-slate-200 p-4 rounded-2xl space-y-2 border border-amber-400/30">
                <div className="flex justify-between">
                  <span>Items Subtotal:</span>
                  <span className="font-bold text-white">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Charge:</span>
                  <span className="font-bold text-emerald-400">{isFreeShipping ? 'FREE Express Delivery' : `₹${shippingFee}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (5% GST):</span>
                  <span className="font-bold text-white">₹{gstTax.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-base font-black text-white pt-2 border-t border-slate-800">
                  <span>Total Amount Payable:</span>
                  <span className="text-amber-400">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Payment Method */}
          {step === 4 && (
            <div className="space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 border-b pb-2">
                Step 4: Payment Method
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setFormData({...formData, paymentMethod: 'upi'})}
                  className={`p-3 rounded-xl border font-bold text-center transition-all text-xs ${
                    formData.paymentMethod === 'upi' ? 'border-amber-400 bg-slate-900 text-amber-300 shadow-sm' : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  <QrCode className="w-5 h-5 mx-auto mb-1 text-emerald-500" />
                  UPI Payment
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({...formData, paymentMethod: 'card'})}
                  className={`p-3 rounded-xl border font-bold text-center transition-all text-xs ${
                    formData.paymentMethod === 'card' ? 'border-amber-400 bg-slate-900 text-amber-300 shadow-sm' : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  <CreditCard className="w-5 h-5 mx-auto mb-1 text-blue-400" />
                  Credit / Debit Card
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({...formData, paymentMethod: 'netbanking'})}
                  className={`p-3 rounded-xl border font-bold text-center transition-all text-xs ${
                    formData.paymentMethod === 'netbanking' ? 'border-amber-400 bg-slate-900 text-amber-300 shadow-sm' : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  <Building2 className="w-5 h-5 mx-auto mb-1 text-amber-400" />
                  Net Banking
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({...formData, paymentMethod: 'cod'})}
                  className={`p-3 rounded-xl border font-bold text-center transition-all text-xs ${
                    formData.paymentMethod === 'cod' ? 'border-amber-400 bg-slate-900 text-amber-300 shadow-sm' : 'border-slate-200 bg-slate-50 text-slate-600'
                  }`}
                >
                  <Truck className="w-5 h-5 mx-auto mb-1 text-amber-500" />
                  Cash on Delivery
                </button>
              </div>

              {formData.paymentMethod === 'upi' && (
                <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 text-center space-y-2">
                  <p className="font-bold text-emerald-950">Pay via Google Pay / PhonePe / Paytm / BHIM</p>
                  <div className="w-24 h-24 bg-white p-2 border border-emerald-300 rounded-xl mx-auto flex items-center justify-center">
                    <QrCode className="w-16 h-16 text-slate-800" />
                  </div>
                  <p className="font-mono font-bold text-xs text-slate-800">bawaamedical@upi</p>
                </div>
              )}

              {formData.paymentMethod === 'card' && (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Card Number</label>
                    <input type="text" value={formData.cardNumber} readOnly className="w-full p-2 border rounded-lg bg-white font-mono font-bold" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">Expiry</label>
                      <input type="text" value={formData.cardExp} readOnly className="w-full p-2 border rounded-lg bg-white font-mono font-bold" />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">CVC</label>
                      <input type="text" value={formData.cardCvc} readOnly className="w-full p-2 border rounded-lg bg-white font-mono font-bold" />
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400">Card details encrypted with compliant payment gateway.</p>
                </div>
              )}
            </div>
          )}

          {/* STEP 5: Order Confirmation */}
          {step === 5 && (
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-2xl font-black text-slate-900">Order Confirmed!</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Confirmation receipt sent to <span className="font-bold text-slate-800">{formData.email}</span>
                </p>
              </div>

              {/* Order Confirmation Receipt */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left space-y-3 max-w-lg mx-auto">
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="font-bold text-slate-700">Order Number:</span>
                  <span className="font-mono font-extrabold text-blue-950 text-sm">{placedOrder?.id}</span>
                </div>
                <div className="flex justify-between">
                  <span>Customer Name:</span>
                  <span className="font-semibold text-slate-800">{formData.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Address:</span>
                  <span className="font-semibold text-slate-800">{formData.street}, {formData.city}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Delivery:</span>
                  <span className="font-bold text-emerald-700">Tomorrow by 2:00 PM</span>
                </div>
                <div className="flex justify-between text-sm font-black text-slate-950 border-t pt-2">
                  <span>Total Amount Paid:</span>
                  <span className="text-amber-600">₹{grandTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-center gap-3">
                <button
                  onClick={() => {
                    onClose();
                    onOpenTracking(placedOrder);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-blue-950 hover:bg-slate-900 text-amber-400 font-bold text-xs shadow-md flex items-center gap-1.5"
                >
                  <Truck className="w-4 h-4" />
                  Track Order Status
                </button>

                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Controls */}
        {step < 5 && (
          <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-4 py-2 rounded-xl border border-slate-300 hover:bg-slate-200 font-bold text-xs flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back
              </button>
            ) : (
              <div></div>
            )}

            <button
              type="button"
              onClick={handleNextStep}
              className="px-6 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-amber-400 font-bold text-xs shadow-md flex items-center gap-1.5"
            >
              <span>{step === 4 ? `Place Order • ₹${grandTotal.toLocaleString('en-IN')}` : 'Next Step'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
