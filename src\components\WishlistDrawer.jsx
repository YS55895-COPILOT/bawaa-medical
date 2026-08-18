import React from 'react';
import { X, Heart, ShoppingBag, Trash2, ArrowRight, ShieldCheck, Pill } from 'lucide-react';

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlistIds = [],
  products = [],
  onAddToCart,
  onRemoveFromWishlist,
  onOpenProductModal
}) {
  if (!isOpen) return null;

  const wishlistProducts = products.filter(p => wishlistIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity animate-fade-in"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col animate-slide-in-right">
          
          {/* Header */}
          <div className="p-5 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white flex items-center justify-between border-b border-amber-400/20">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-500/20 rounded-lg text-amber-400 border border-amber-400/30">
                <Heart className="w-5 h-5 fill-amber-400" />
              </div>
              <div>
                <h2 className="text-lg font-bold tracking-tight">Your Wishlist</h2>
                <p className="text-xs text-slate-300">Saved items ({wishlistProducts.length})</p>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {wishlistProducts.length === 0 ? (
              <div className="text-center py-16 px-4">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                  <Heart className="w-8 h-8" />
                </div>
                <h3 className="text-base font-semibold text-slate-800 mb-1">Your wishlist is empty</h3>
                <p className="text-xs text-slate-500 max-w-xs mx-auto mb-6">
                  Save items you're interested in for later by clicking the heart icon on any product.
                </p>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 bg-blue-900 text-amber-400 hover:bg-blue-800 text-xs font-semibold rounded-lg transition-colors shadow-md"
                >
                  Explore Products
                </button>
              </div>
            ) : (
              wishlistProducts.map(product => (
                <div 
                  key={product.id}
                  className="group bg-slate-50 rounded-xl p-3 border border-slate-200 hover:border-blue-300 transition-all flex gap-3 relative"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-lg border border-slate-200 bg-white flex-shrink-0 cursor-pointer"
                    onClick={() => {
                      onOpenProductModal(product);
                      onClose();
                    }}
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 mb-1">
                        {product.rxRequired ? (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded badge-rx flex items-center gap-0.5">
                            <Pill className="w-2.5 h-2.5" /> Rx Required
                          </span>
                        ) : (
                          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded badge-otc">
                            OTC Product
                          </span>
                        )}
                        {product.inStock ? (
                          <span className="text-[10px] text-emerald-700 font-medium">In Stock</span>
                        ) : (
                          <span className="text-[10px] text-rose-600 font-medium">Out of Stock</span>
                        )}
                      </div>
                      <h4 
                        onClick={() => {
                          onOpenProductModal(product);
                          onClose();
                        }}
                        className="text-xs font-bold text-slate-900 line-clamp-1 cursor-pointer hover:text-blue-700 transition-colors"
                      >
                        {product.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 line-clamp-1">{product.brand}</p>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/60">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-sm font-bold text-blue-900">${product.price.toFixed(2)}</span>
                        {product.originalPrice && (
                          <span className="text-[11px] text-slate-400 line-through">${product.originalPrice.toFixed(2)}</span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onRemoveFromWishlist(product.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
                          title="Remove from wishlist"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onAddToCart(product)}
                          disabled={!product.inStock}
                          className="px-3 py-1.5 bg-blue-900 hover:bg-blue-800 disabled:bg-slate-300 text-white text-xs font-semibold rounded-lg shadow flex items-center gap-1 transition-all"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add to Cart</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {wishlistProducts.length > 0 && (
            <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-3">
              <button
                onClick={() => {
                  wishlistProducts.forEach(p => onAddToCart(p));
                }}
                className="w-full py-3 bg-gradient-to-r from-blue-900 to-slate-900 text-amber-400 hover:from-slate-900 hover:to-blue-900 text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Move All to Cart</span>
              </button>
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>BAWAA Price Lock & Authentic Guarantee</span>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
