import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Search, 
  ShoppingBag, 
  Heart, 
  Stethoscope, 
  Menu, 
  X,
  User,
  Truck,
  MessageCircle,
  Lock,
  Tag,
  Sparkles,
  Award,
  Package
} from 'lucide-react';

export default function Header({ 
  cartCount,
  wishlistCount = 0,
  onOpenCart, 
  onOpenWishlist,
  onOpenQuoteModal,
  onOpenWizard,
  onOpenAuth,
  onOpenProfile,
  onOpenAdmin,
  onOpenContact,
  onOpenAbout,
  onOpenOffers,
  onOpenTracking,
  user,
  selectedCategory, 
  onSelectCategory,
  searchQuery,
  onSearchChange,
  viewMode,
  onToggleViewMode
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Category navigation sub-bar as specified in PDF Page 1
  const categoryNavItems = [
    { id: 'surgical', label: 'Surgical Items', action: () => onSelectCategory('surgical') },
    { id: 'pet_accessories', label: 'Pet Accessories', action: () => onSelectCategory('pet_accessories') },
    { id: 'pet_medicine', label: 'Pet Medicines', action: () => onSelectCategory('pet_medicine') },
    { id: 'best_sellers', label: 'Best Sellers', action: () => onSelectCategory('all') },
    { id: 'new_arrivals', label: 'New Arrivals', action: () => onSelectCategory('all') },
    { id: 'offers', label: 'Offers', action: onOpenOffers, highlight: true }
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-amber-400/20 shadow-xl text-white">
      
      {/* Top Announcement Ticker */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-4 text-[11px]">
            <span className="flex items-center gap-1.5 text-amber-400 font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              ISO 13485:2016 Certified & FDA Vet Approved Store
            </span>
            <span className="hidden sm:inline text-slate-700">|</span>
            <span className="hidden sm:flex items-center gap-1 text-slate-300">
              🚚 Cold-Chain Priority Shipping & Same-Day Dispatch
            </span>
          </div>

          <div className="flex items-center space-x-4 text-[11px]">
            <button 
              onClick={onOpenTracking}
              className="hover:text-amber-300 text-slate-300 transition-colors flex items-center gap-1 font-bold"
            >
              <Truck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Orders & Tracking</span>
            </button>

            <button
              onClick={onOpenContact}
              className="hover:text-amber-300 text-slate-300 transition-colors hidden lg:flex items-center gap-1 font-bold"
            >
              <MessageCircle className="w-3.5 h-3.5 text-amber-400" />
              <span>24/7 Helpline Support</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Shopping Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          
          {/* Left: BAWAA Medical Logo */}
          <div className="flex items-center gap-3">
            <button onClick={() => onSelectCategory('all')} className="flex items-center gap-2.5 group text-left">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-500 via-amber-400 to-amber-200 p-0.5 shadow-lg group-hover:scale-105 transition-transform duration-200">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-amber-400 font-black text-xl">
                  ⚕️
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-black text-2xl tracking-tight text-white flex items-center gap-1">
                  BAWAA <span className="gradient-gold-text font-black">Medical</span>
                </span>
                <span className="text-[10px] font-bold tracking-wider text-amber-400 uppercase">
                  Medical & Pet Care Marketplace
                </span>
              </div>
            </button>
          </div>

          {/* Center: Large Search Bar */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-4">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search surgical items, pet medicines, active ingredients, SKU..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-amber-400/30 bg-slate-900/90 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400 text-xs shadow-inner"
              />
              <Search className="w-4 h-4 text-amber-400 absolute left-3.5 top-3" />
              {searchQuery && (
                <button 
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-white text-xs bg-slate-800 rounded-full w-5 h-5 flex items-center justify-center"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Right: Header Buttons (Login/Account, Orders, Wishlist, Cart) */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Orders Button */}
            <button
              onClick={onOpenTracking}
              className="hidden lg:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-amber-400 border border-slate-800 text-xs font-bold transition-all"
              title="Track Orders & Deliveries"
            >
              <Package className="w-4 h-4 text-amber-400" />
              <span>Orders</span>
            </button>

            {/* Wishlist Heart Icon Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-amber-400 border border-slate-800 transition-all"
              title="View Wishlist"
            >
              <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'fill-amber-400 text-amber-400' : ''}`} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-slate-950 font-black text-[10px] w-4 h-4 rounded-full flex items-center justify-center shadow">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Cart Icon with Count */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-black shadow-lg transition-all transform active:scale-95"
            >
              <ShoppingBag className="w-4 h-4 text-slate-950" />
              <span className="hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="bg-slate-950 text-amber-400 px-2 py-0.5 rounded-full text-[11px] font-black animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Login / Account Button */}
            {user ? (
              <button
                onClick={onOpenProfile}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 border border-amber-400/40 text-xs font-bold text-white hover:bg-slate-800 transition-all"
              >
                <div className="w-6 h-6 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-black text-xs">
                  {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="hidden md:inline line-clamp-1 max-w-[90px]">{user.name}</span>
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-amber-400/30 text-amber-300 text-xs font-bold shadow transition-all"
              >
                <User className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">Login / Account</span>
              </button>
            )}

            {/* Admin Portal Button */}
            <button
              onClick={onOpenAdmin}
              className="hidden xl:flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold border border-slate-800 transition-all"
              title="Admin Portal"
            >
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span>Admin</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="mt-2 md:hidden">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search surgical, pet medicines..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-8 py-2 rounded-lg border border-amber-400/30 bg-slate-900 text-white text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            <Search className="w-4 h-4 text-amber-400 absolute left-3 top-2.5" />
          </div>
        </div>
      </div>

      {/* Horizontal Category Sub-Navigation Bar */}
      <nav className="bg-slate-900 text-slate-300 text-xs border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between overflow-x-auto no-scrollbar py-1.5">
            <div className="flex items-center space-x-1 sm:space-x-2">
              <button
                onClick={() => onSelectCategory('all')}
                className={`px-3.5 py-1.5 rounded-lg font-extrabold whitespace-nowrap transition-all ${
                  selectedCategory === 'all'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                All Products
              </button>

              {categoryNavItems.map((item) => (
                <button
                  key={item.id}
                  onClick={item.action}
                  className={`px-3.5 py-1.5 rounded-lg font-bold whitespace-nowrap transition-all ${
                    selectedCategory === item.id
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : item.highlight
                      ? 'text-amber-400 hover:bg-amber-400/10'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <div className="hidden lg:flex items-center space-x-3 text-slate-400 text-xs">
              <button onClick={onOpenWizard} className="hover:text-amber-300 transition-colors flex items-center gap-1 text-[11px] font-bold text-amber-400">
                <Sparkles className="w-3.5 h-3.5" /> Product Finder
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950 text-white px-4 py-4 space-y-3 border-b border-amber-400/20">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">Category Navigation</div>
          {categoryNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                item.action();
                setMobileMenuOpen(false);
              }}
              className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:bg-slate-900 hover:text-white flex items-center gap-2"
            >
              <span>{item.label}</span>
            </button>
          ))}
          <div className="pt-3 border-t border-white/10 space-y-2">
            <button
              onClick={() => {
                onOpenTracking();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-slate-900 text-white text-xs font-bold"
            >
              <Package className="w-4 h-4 text-amber-400" /> Orders & Tracking
            </button>
            <button
              onClick={() => {
                onOpenAdmin();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-amber-500 text-slate-950 font-black text-xs"
            >
              <Lock className="w-4 h-4" /> Admin Dashboard
            </button>
          </div>
        </div>
      )}

    </header>
  );
}
