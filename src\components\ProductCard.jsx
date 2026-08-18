import React from 'react';
import { 
  Star, 
  Eye, 
  ShoppingBag, 
  Check, 
  Sparkles, 
  Heart,
  Pill,
  Zap
} from 'lucide-react';

export default function ProductCard({ 
  product, 
  onQuickView, 
  onAddToCart, 
  onBuyNow,
  isInCart,
  isWishlisted = false,
  onToggleWishlist
}) {
  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/90 royal-card-shadow flex flex-col justify-between overflow-hidden relative transition-all duration-300">
      
      {/* Top Badges */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
        <div className="flex flex-wrap gap-1">
          {product.rxRequired ? (
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-sm flex items-center gap-1">
              <Pill className="w-3 h-3 text-white" />
              Rx Required
            </span>
          ) : (
            <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-sm">
              OTC
            </span>
          )}

          {discountPercent > 0 && (
            <span className="bg-amber-500 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-md shadow-sm">
              {discountPercent}% OFF
            </span>
          )}

          {product.popular && (
            <span className="bg-slate-950 text-amber-300 border border-amber-400/40 text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-sm flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" />
              Featured
            </span>
          )}
        </div>

        {/* Heart Wishlist Trigger */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist && onToggleWishlist(product.id);
          }}
          className="pointer-events-auto p-2 bg-white/90 hover:bg-white text-slate-400 hover:text-rose-600 rounded-full shadow-md backdrop-blur-sm transition-all transform hover:scale-110 active:scale-95"
          title={isWishlisted ? "Remove from Wishlist" : "Save to Wishlist"}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>
      </div>

      {/* Image Container */}
      <div className="relative h-52 bg-slate-100 overflow-hidden cursor-pointer" onClick={() => onQuickView(product)}>
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-slate-950/10 group-hover:bg-slate-950/20 transition-colors"></div>

        {/* Quick View Overlay Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-900 text-amber-400 text-xs font-bold shadow-xl backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-200 flex items-center gap-1.5 transform translate-y-2 group-hover:translate-y-0 border border-amber-400/30"
        >
          <Eye className="w-3.5 h-3.5 text-amber-400" />
          <span>Quick Details & Specs</span>
        </button>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          {/* Subcategory & SKU */}
          <div className="flex items-center justify-between text-xs text-slate-500 font-medium mb-1">
            <span className="text-blue-900 font-bold uppercase tracking-wider text-[10px]">{product.subcategory}</span>
            <span className="font-mono text-[10px] text-slate-400">SKU: {product.sku}</span>
          </div>

          {/* Product Title */}
          <h3 
            onClick={() => onQuickView(product)}
            className="font-bold text-slate-900 text-sm line-clamp-2 hover:text-blue-900 transition-colors cursor-pointer leading-snug"
          >
            {product.name}
          </h3>

          {/* Short Description */}
          <p className="text-xs text-slate-500 line-clamp-2 mt-1 font-normal">
            {product.description}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mt-2">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} 
                />
              ))}
            </div>
            <span className="text-xs font-bold text-slate-700">{product.rating}</span>
            <span className="text-xs text-slate-400">({product.reviewCount})</span>
          </div>
        </div>

        {/* Pricing & Actions */}
        <div className="pt-3 border-t border-slate-100 space-y-3">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-xl font-black text-slate-950">₹{product.price.toLocaleString('en-IN')}</span>
              {product.originalPrice && (
                <span className="ml-2 text-xs text-slate-400 line-through font-mono">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <div className={`text-[11px] font-bold flex items-center gap-1 ${product.inStock ? 'text-emerald-700' : 'text-rose-600'}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${product.inStock ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </div>
          </div>

          {/* Action Buttons: Add to Cart & Buy Now */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onAddToCart(product)}
              disabled={!product.inStock}
              className={`py-2 px-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-1 shadow-sm active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${
                isInCart 
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
            >
              {isInCart ? (
                <>
                  <Check className="w-3.5 h-3.5 text-white" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5 text-amber-400" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            <button
              onClick={() => onBuyNow ? onBuyNow(product) : onAddToCart(product)}
              disabled={!product.inStock}
              className="py-2 px-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs transition-all flex items-center justify-center gap-1 shadow-sm active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Buy Now</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
