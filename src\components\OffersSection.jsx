import React, { useState, useEffect } from 'react';
import { Tag, Sparkles, Clock, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import ProductCard from './ProductCard';

export default function OffersSection({ 
  products, 
  onQuickView, 
  onAddToCart, 
  onBuyNow, 
  cartItems, 
  wishlistIds = [], 
  onToggleWishlist 
}) {
  // Flash Sale Countdown Timer (Hours, Minutes, Seconds)
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 35, seconds: 20 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const discountedProducts = products.filter(p => p.originalPrice && p.originalPrice > p.price);

  const isCartItem = (id) => cartItems.some(item => item.id === id);

  return (
    <section className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-t border-b border-amber-400/20">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Banner Header with Flash Sale Countdown */}
        <div className="bg-gradient-to-r from-blue-950 via-slate-950 to-blue-950 p-6 sm:p-8 rounded-3xl border border-amber-400/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500 text-slate-950 font-black text-xs rounded-full uppercase tracking-wider">
              <Zap className="w-4 h-4 fill-slate-950" /> Flash Sale & Bundle Discounts
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              Exclusive <span className="gradient-gold-text">Medical & Pet Deals</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
              Save up to 30% OFF on certified surgical instruments, pet recovery gear, and healthcare supplements.
            </p>
          </div>

          {/* Timer Clock Box */}
          <div className="bg-slate-900/90 border border-amber-400/30 p-4 rounded-2xl flex items-center gap-3 shadow-inner">
            <Clock className="w-6 h-6 text-amber-400 animate-pulse" />
            <div className="text-center">
              <div className="text-[10px] font-bold uppercase text-amber-400 tracking-wider">Offer Expires In</div>
              <div className="font-mono text-2xl font-black tracking-widest text-white flex gap-1 items-center">
                <span>{String(timeLeft.hours).padStart(2, '0')}</span>:
                <span>{String(timeLeft.minutes).padStart(2, '0')}</span>:
                <span className="text-amber-400">{String(timeLeft.seconds).padStart(2, '0')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Featured Offers Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
              <Tag className="w-5 h-5 text-amber-400" />
              Special Discounted Items
            </h3>
            <span className="text-xs text-amber-400 font-bold">10% OFF & 20% OFF Applied</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {discountedProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
                onBuyNow={onBuyNow}
                isInCart={isCartItem(p.id)}
                isWishlisted={wishlistIds.includes(p.id)}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
