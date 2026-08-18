import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Trash2, 
  ShieldCheck, 
  ArrowRight, 
  Truck, 
  Tag, 
  Pill
} from 'lucide-react';

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cartItems, 
  onUpdateQuantity, 
  onRemoveItem,
  onProceedToCheckout 
}) {
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // e.g. 0.1 for 10%
  const [promoError, setPromoError] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const freeShippingThreshold = 999;
  const isFreeShipping = subtotal >= freeShippingThreshold;
  const amountToFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const deliveryCharge = isFreeShipping ? 0 : 99;
  
  const discountAmount = subtotal * appliedDiscount;
  const finalTotal = Math.max(0, subtotal - discountAmount + deliveryCharge);

  const applyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (code === 'BAWAA10') {
      setAppliedDiscount(0.1);
      setPromoError('');
    } else if (code === 'WELCOME20') {
      setAppliedDiscount(0.2);
      setPromoError('');
    } else {
      setPromoError('Invalid code. Try "BAWAA10" (10% off) or "WELCOME20" (20% off)');
    }
  };

  const hasRxItem = cartItems.some(i => i.rxRequired);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/60 backdrop-blur-xs animate-fade-in">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-slate-200">
          
          {/* Cart Header */}
          <div className="bg-slate-950 text-white p-5 flex items-center justify-between border-b border-amber-400/20">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <h2 className="font-bold text-lg text-white">Your Shopping Cart</h2>
              <span className="bg-amber-400 text-slate-950 text-xs font-black px-2 py-0.5 rounded-full">
                {cartItems.reduce((acc, i) => acc + i.quantity, 0)}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Free Shipping Progress Indicator */}
          <div className="bg-sky-50 px-5 py-3 border-b border-sky-100 text-xs">
            <div className="flex justify-between items-center text-slate-700 font-semibold mb-1">
              <span className="flex items-center gap-1.5 text-sky-900">
                <Truck className="w-4 h-4 text-sky-600" />
                {isFreeShipping ? 'Free Delivery Unlocked!' : `Add ₹${amountToFreeShipping.toLocaleString('en-IN')} more for Free Delivery`}
              </span>
              <span className="font-bold text-sky-700">{isFreeShipping ? '100%' : `${Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100))}%`}</span>
            </div>
            <div className="w-full h-2 bg-sky-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-900 to-amber-400 transition-all duration-300"
                style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
              ></div>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="p-5 flex-1 overflow-y-auto space-y-4 divide-y divide-slate-100">
            {cartItems.length > 0 ? (
              cartItems.map((item) => (
                <div key={item.id} className="pt-3 first:pt-0 flex gap-3 items-center">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-16 h-16 object-cover rounded-xl border border-slate-200 shrink-0 bg-slate-50"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-xs text-slate-900 line-clamp-1">{item.name}</h4>
                    <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                      SKU: {item.sku}
                    </div>
                    {item.rxRequired && (
                      <span className="inline-flex items-center gap-1 mt-1 text-[10px] bg-red-100 text-red-800 font-bold px-1.5 py-0.2 rounded">
                        <Pill className="w-3 h-3" /> Rx Required
                      </span>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <div className="font-extrabold text-sm text-slate-900">
                        ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                      </div>

                      {/* Quantity Selector */}
                      <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-0.5 text-slate-600 hover:bg-slate-200 font-bold text-xs"
                        >
                          -
                        </button>
                        <span className="px-2.5 text-xs font-bold text-slate-900">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-0.5 text-slate-600 hover:bg-slate-200 font-bold text-xs"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="text-slate-400 hover:text-red-600 p-1 transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-16 text-slate-400 space-y-3">
                <ShoppingBag className="w-12 h-12 mx-auto text-slate-300" />
                <div className="text-sm font-semibold text-slate-600">Your shopping cart is empty</div>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Browse our Surgical Items, Pet Accessories, and Pet Medicines to add products.
                </p>
              </div>
            )}
          </div>

          {/* Cart Footer */}
          {cartItems.length > 0 && (
            <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
              
              {/* Promo Code Input */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Promo code (try BAWAA10)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-amber-400 uppercase"
                  />
                  <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                </div>
                <button
                  onClick={applyPromo}
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-colors"
                >
                  Apply
                </button>
              </div>
              {promoError && <div className="text-[11px] text-red-600 font-medium">{promoError}</div>}
              {appliedDiscount > 0 && (
                <div className="text-[11px] text-emerald-700 bg-emerald-100 px-2 py-1 rounded font-bold">
                  ✓ {appliedDiscount * 100}% Discount Applied!
                </div>
              )}

              {/* Rx Warning Notice */}
              {hasRxItem && (
                <div className="text-[11px] text-amber-900 bg-amber-100 p-2 rounded-lg font-medium flex items-center gap-1.5">
                  <Pill className="w-4 h-4 text-red-600 shrink-0" />
                  <span>Cart contains Rx medicines. Prescription upload will be verified during checkout.</span>
                </div>
              )}

              {/* Totals Breakdown */}
              <div className="space-y-1.5 text-xs text-slate-600 pt-2 border-t border-slate-200">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-semibold text-slate-800">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                {appliedDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Discount ({appliedDiscount * 100}%):</span>
                    <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charge:</span>
                  <span className="font-semibold text-slate-800">
                    {isFreeShipping ? <span className="text-emerald-600 font-bold">FREE</span> : `₹${deliveryCharge}`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                  <span>Total Amount:</span>
                  <span className="text-blue-950">
                    ₹{finalTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              {/* Proceed to Checkout CTA */}
              <button
                onClick={onProceedToCheckout}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center text-[10px] text-slate-400 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                256-Bit SSL Encrypted & PCI-DSS Compliant Secure Checkout
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
