import React, { useRef } from 'react';
import { 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  Tag, 
  Zap, 
  ShieldCheck, 
  Award, 
  Truck, 
  Clock, 
  Stethoscope,
  Syringe,
  Pill,
  HeartHandshake
} from 'lucide-react';
import ProductCard from './ProductCard';

export default function HomePageSections({
  products = [],
  onQuickView,
  onAddToCart,
  onBuyNow,
  cartItems = [],
  wishlistIds = [],
  onToggleWishlist,
  onSelectCategory
}) {
  const isCartItem = (id) => cartItems.some(item => item.id === id);

  // Group products into Amazon-style rows
  const bestSellers = products.filter(p => p.popular || p.rating >= 4.9);
  const surgicalEssentials = products.filter(p => p.category === 'surgical');
  const petAccessories = products.filter(p => p.category === 'pet_accessories');
  const petMedicines = products.filter(p => p.category === 'pet_medicine');
  const specialOffers = products.filter(p => p.originalPrice && p.originalPrice > p.price);
  const newArrivals = products.slice(0, 6);

  // Helper component for Horizontal Scrollable Product Row
  const ProductRow = ({ title, subtitle, icon: Icon, badge, items, categoryId }) => {
    const scrollContainerRef = useRef(null);

    const scroll = (direction) => {
      if (scrollContainerRef.current) {
        const { scrollLeft, clientWidth } = scrollContainerRef.current;
        const scrollAmount = clientWidth * 0.75;
        scrollContainerRef.current.scrollTo({
          left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
          behavior: 'smooth'
        });
      }
    };

    return (
      <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm space-y-4">
        
        {/* Section Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            {Icon && (
              <div className="w-10 h-10 rounded-2xl bg-blue-950 text-amber-400 flex items-center justify-center shadow-md">
                <Icon className="w-5 h-5" />
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">{title}</h3>
                {badge && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-[10px] uppercase">
                    {badge}
                  </span>
                )}
              </div>
              {subtitle && <p className="text-xs text-slate-500 font-medium">{subtitle}</p>}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {categoryId && (
              <button
                onClick={() => onSelectCategory && onSelectCategory(categoryId)}
                className="text-xs font-bold text-blue-950 hover:text-amber-600 transition-colors mr-2 hidden sm:inline-block"
              >
                See All Products →
              </button>
            )}
            <button
              onClick={() => scroll('left')}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              title="Scroll Left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              title="Scroll Right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Horizontal Row */}
        <div 
          ref={scrollContainerRef}
          className="flex gap-5 overflow-x-auto no-scrollbar py-2 scroll-smooth"
        >
          {items.map(product => (
            <div key={product.id} className="w-72 sm:w-80 shrink-0">
              <ProductCard
                product={product}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
                onBuyNow={onBuyNow}
                isInCart={isCartItem(product.id)}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
              />
            </div>
          ))}
        </div>

      </div>
    );
  };

  return (
    <div className="space-y-10 py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* 1. Best Sellers Section */}
      <ProductRow
        title="Best Sellers"
        subtitle="Top-rated medical equipment and veterinary pharmaceuticals chosen by doctors & pet parents"
        icon={Sparkles}
        badge="Top Rated"
        items={bestSellers}
        categoryId="all"
      />

      {/* 2. Surgical Essentials Section */}
      <ProductRow
        title="Surgical Essentials"
        subtitle="ISO 13485 certified surgical gloves, titanium forceps, scalpels, gauze & disposables"
        icon={Syringe}
        badge="ISO Certified"
        items={surgicalEssentials}
        categoryId="surgical"
      />

      {/* 3. Pet Accessories Section */}
      <ProductRow
        title="Pet Accessories"
        subtitle="Orthopedic memory foam beds, soft surgical cones, stainless steel bowls & smart GPS collars"
        icon={HeartHandshake}
        badge="Vet Choice"
        items={petAccessories}
        categoryId="pet_accessories"
      />

      {/* 4. Pet Medicines Section */}
      <ProductRow
        title="Pet Medicines"
        subtitle="FDA-approved veterinary pharmaceuticals, joint chewables, parasite protection & wound care"
        icon={Pill}
        badge="Rx Verified"
        items={petMedicines}
        categoryId="pet_medicine"
      />

      {/* 5. Special Offers Section */}
      <ProductRow
        title="Special Offers & Deals"
        subtitle="Limited-time discounts of up to 30% OFF on certified supplies"
        icon={Zap}
        badge="Flash Sale"
        items={specialOffers}
        categoryId="all"
      />

      {/* 6. New Arrivals Section */}
      <ProductRow
        title="New Arrivals"
        subtitle="Freshly stocked clinical tools, vet care kits, and healthcare accessories"
        icon={Tag}
        badge="Just Arrived"
        items={newArrivals}
        categoryId="all"
      />

      {/* 7. Why Choose BAWAA Medical Section */}
      <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 rounded-3xl p-8 text-white border border-amber-400/30 shadow-2xl space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="px-3 py-1 bg-amber-500 text-slate-950 font-black text-xs rounded-full uppercase tracking-wider">
            Trust & Quality Guarantee
          </span>
          <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
            Why Choose <span className="gradient-gold-text">BAWAA Medical</span>?
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            Delivering authentic healthcare and veterinary products with audited quality compliance and cold-chain shipping.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4 text-center">
          <div className="p-5 bg-slate-900/80 rounded-2xl border border-amber-400/20 space-y-2">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-400/30 flex items-center justify-center mx-auto">
              <Award className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-sm text-white">ISO 13485 & CE</h4>
            <p className="text-xs text-slate-400">Hospital-grade quality control for all surgical items.</p>
          </div>

          <div className="p-5 bg-slate-900/80 rounded-2xl border border-emerald-400/20 space-y-2">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-400/30 flex items-center justify-center mx-auto">
              <Truck className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-sm text-white">Cold-Chain Shipping</h4>
            <p className="text-xs text-slate-400">Insulated temperature-controlled dispatch for medicines.</p>
          </div>

          <div className="p-5 bg-slate-900/80 rounded-2xl border border-blue-400/20 space-y-2">
            <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-400/30 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-sm text-white">Verified Rx Audit</h4>
            <p className="text-xs text-slate-400">Licensed prescription verification workflow prior to shipping.</p>
          </div>

          <div className="p-5 bg-slate-900/80 rounded-2xl border border-amber-400/20 space-y-2">
            <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-400/30 flex items-center justify-center mx-auto">
              <Stethoscope className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-sm text-white">24/7 Helpline</h4>
            <p className="text-xs text-slate-400">Licensed medical team standing by to assist with orders.</p>
          </div>
        </div>
      </div>

    </div>
  );
}
