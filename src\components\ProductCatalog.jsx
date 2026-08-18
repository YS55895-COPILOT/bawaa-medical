import React, { useState, useMemo } from 'react';
import ProductCard from './ProductCard';
import { CATEGORIES } from '../data/products';
import { 
  Filter, 
  RotateCcw, 
  ShieldCheck, 
  SearchX,
  SlidersHorizontal,
  Sparkles
} from 'lucide-react';

export default function ProductCatalog({ 
  products, 
  selectedCategory, 
  onSelectCategory,
  searchQuery,
  onClearSearch,
  onQuickView,
  onAddToCart,
  onBuyNow,
  cartItems,
  wishlistIds = [],
  onToggleWishlist
}) {
  const [brandFilter, setBrandFilter] = useState('all');
  const [rxFilter, setRxFilter] = useState('all'); // 'all', 'rx', 'otc'
  const [stockFilter, setStockFilter] = useState('all'); // 'all', 'instock'
  const [ratingFilter, setRatingFilter] = useState('all'); // 'all', '4.5'
  const [sortBy, setSortBy] = useState('popular'); // 'popular', 'price-low', 'price-high', 'rating', 'discount'
  const [maxPrice, setMaxPrice] = useState(10000);

  // Extract list of unique brands
  const brandsList = useMemo(() => {
    const brands = new Set(products.map(p => p.brand).filter(Boolean));
    return Array.from(brands);
  }, [products]);

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category Filter
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }

      // Search Query Filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase().trim();
        const matchName = p.name.toLowerCase().includes(query);
        const matchSub = p.subcategory.toLowerCase().includes(query);
        const matchBrand = p.brand.toLowerCase().includes(query);
        const matchSku = p.sku.toLowerCase().includes(query);
        const matchIng = p.activeIngredients?.some(ing => ing.toLowerCase().includes(query));
        const matchCategory = p.category.toLowerCase().includes(query);
        if (!matchName && !matchSub && !matchBrand && !matchSku && !matchIng && !matchCategory) {
          return false;
        }
      }

      // Brand Filter
      if (brandFilter !== 'all' && p.brand !== brandFilter) return false;

      // Stock Filter
      if (stockFilter === 'instock' && !p.inStock) return false;

      // Rating Filter
      if (ratingFilter === '4.5' && p.rating < 4.5) return false;

      // Rx Filter
      if (rxFilter === 'rx' && !p.rxRequired) return false;
      if (rxFilter === 'otc' && p.rxRequired) return false;

      // Price Filter
      if (p.price > maxPrice) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'discount') {
        const discountA = a.originalPrice ? (a.originalPrice - a.price) / a.originalPrice : 0;
        const discountB = b.originalPrice ? (b.originalPrice - b.price) / b.originalPrice : 0;
        return discountB - discountA;
      }
      return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
    });
  }, [products, selectedCategory, searchQuery, brandFilter, stockFilter, ratingFilter, rxFilter, maxPrice, sortBy]);

  const resetFilters = () => {
    setBrandFilter('all');
    setStockFilter('all');
    setRatingFilter('all');
    setRxFilter('all');
    setMaxPrice(10000);
    setSortBy('popular');
    onClearSearch();
    onSelectCategory('all');
  };

  const isCartItem = (id) => cartItems.some(item => item.id === id);

  return (
    <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-blue-900 font-bold text-xs uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            BAWAA Medical Certified Marketplace
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Medical & Veterinary Product Listing
          </h2>
        </div>

        {/* Sorting Dropdown */}
        <div className="flex items-center gap-3">
          <label className="text-xs font-bold text-slate-600 whitespace-nowrap flex items-center gap-1">
            <SlidersHorizontal className="w-3.5 h-3.5 text-blue-900" />
            Sort By:
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-900 shadow-sm"
          >
            <option value="popular">Relevance & Featured</option>
            <option value="rating">Highest Rated (5 Stars)</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="discount">Highest Discount %</option>
          </select>
        </div>
      </div>

      {/* Filter Bar Controls */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-8 shadow-sm space-y-4">
        
        {/* Row 1: Category Chips */}
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-2 hidden sm:inline">Categories:</span>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-950 text-amber-400 shadow'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Row 2: Detailed Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 pt-3 border-t border-slate-100 text-xs">
          
          {/* Brand Filter */}
          <div>
            <label className="block text-slate-600 font-bold mb-1">Brand</label>
            <select
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-medium text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-900"
            >
              <option value="all">All Brands</option>
              {brandsList.map(b => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          {/* Rx Filter */}
          <div>
            <label className="block text-slate-600 font-bold mb-1">Prescription Status</label>
            <select
              value={rxFilter}
              onChange={(e) => setRxFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-medium text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-900"
            >
              <option value="all">All (Rx & OTC)</option>
              <option value="rx">Prescription Required (Rx)</option>
              <option value="otc">Over-The-Counter (OTC)</option>
            </select>
          </div>

          {/* Availability Filter */}
          <div>
            <label className="block text-slate-600 font-bold mb-1">Availability</label>
            <select
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-medium text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-900"
            >
              <option value="all">All Items</option>
              <option value="instock">In Stock Only</option>
            </select>
          </div>

          {/* Rating Filter */}
          <div>
            <label className="block text-slate-600 font-bold mb-1">Minimum Rating</label>
            <select
              value={ratingFilter}
              onChange={(e) => setRatingFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-medium text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-900"
            >
              <option value="all">All Ratings</option>
              <option value="4.5">★ 4.5 Stars & Above</option>
            </select>
          </div>

          {/* Price Cap */}
          <div>
            <div className="flex justify-between text-slate-600 font-bold mb-1">
              <span>Max Price:</span>
              <span className="font-mono text-blue-950">₹{maxPrice.toLocaleString('en-IN')}</span>
            </div>
            <input 
              type="range" 
              min="200" 
              max="10000" 
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-blue-900 cursor-pointer"
            />
          </div>

        </div>

        {/* Filter Summary & Reset Button */}
        {(selectedCategory !== 'all' || searchQuery || rxFilter !== 'all' || brandFilter !== 'all' || stockFilter !== 'all' || maxPrice < 10000) && (
          <div className="flex items-center justify-between pt-2 text-xs border-t border-slate-100">
            <span className="text-slate-600 font-medium">
              Showing <strong className="text-slate-900">{filteredProducts.length}</strong> matching products
            </span>
            <button
              onClick={resetFilters}
              className="text-amber-600 hover:text-amber-700 font-bold flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset All Filters
            </button>
          </div>
        )}

      </div>

      {/* Product Grid / No Products Found fallback */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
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
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-xl mx-auto my-8 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4 text-slate-400">
            <SearchX className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">No products found</h3>
          <p className="text-sm text-slate-500 mb-6">
            We couldn't find any products matching <span className="font-semibold text-slate-800">"{searchQuery || 'your criteria'}"</span>.
          </p>

          <div className="bg-slate-50 rounded-2xl p-4 mb-6 text-left border border-slate-100 text-xs">
            <div className="font-bold text-slate-700 mb-2 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Alternative Suggestions:
            </div>
            <ul className="list-disc list-inside space-y-1 text-slate-600 font-medium">
              <li>Check for spelling errors or try broader keywords like "gloves" or "chewables"</li>
              <li>Browse our main categories: Surgical Items, Pet Accessories, or Pet Medicines</li>
              <li>Try expanding your price range slider cap</li>
            </ul>
          </div>

          <button
            onClick={resetFilters}
            className="px-6 py-2.5 rounded-xl bg-blue-950 text-amber-400 font-bold text-xs shadow-md hover:bg-slate-900 transition-all inline-flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> Reset Filters & View All Products
          </button>
        </div>
      )}

    </section>
  );
}
