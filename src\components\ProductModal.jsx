import React, { useState } from 'react';
import { 
  X, 
  Star, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Download, 
  ShoppingBag, 
  Heart,
  Pill,
  Info,
  Upload,
  Zap,
  Check,
  MessageSquare
} from 'lucide-react';

export default function ProductModal({ 
  product, 
  onClose, 
  onAddToCart, 
  onBuyNow,
  isInCart,
  isWishlisted = false,
  onToggleWishlist
}) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'specs', 'safety', 'reviews'
  const [quantity, setQuantity] = useState(1);
  const [rxUploaded, setRxUploaded] = useState(false);
  const [rxAck, setRxAck] = useState(false);
  const [downloadedCoA, setDownloadedCoA] = useState(false);

  // Review Submission State
  const [reviewsList, setReviewsList] = useState([
    {
      id: 1,
      author: 'Dr. Vikram Sethi',
      rating: 5,
      date: '2026-08-10',
      comment: 'Excellent surgical grade quality. Sterilization certificate verified on arrival.',
      verified: true
    },
    {
      id: 2,
      author: 'Sunita Sharma',
      rating: 5,
      date: '2026-08-04',
      comment: 'Arrived quickly with cold chain packing. Prescription verification was very smooth.',
      verified: true
    }
  ]);
  const [newReviewAuthor, setNewReviewAuthor] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  if (!product) return null;

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    if (product.rxRequired && !rxUploaded && !rxAck) {
      alert('Please acknowledge or upload your prescription before adding this regulated medicine to cart.');
      return;
    }
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product);
    }
  };

  const handleBuyNow = () => {
    if (product.rxRequired && !rxUploaded && !rxAck) {
      alert('Please acknowledge or upload your prescription before proceeding with checkout.');
      return;
    }
    onBuyNow(product);
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReviewAuthor || !newReviewComment) return;
    const rev = {
      id: Date.now(),
      author: newReviewAuthor,
      rating: Number(newReviewRating),
      date: new Date().toISOString().split('T')[0],
      comment: newReviewComment,
      verified: true
    };
    setReviewsList([rev, ...reviewsList]);
    setNewReviewAuthor('');
    setNewReviewComment('');
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col border border-slate-200">
        
        {/* Modal Top Header */}
        <div className="bg-slate-950 text-white px-6 py-4 flex items-center justify-between border-b border-amber-400/20">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono bg-amber-500/20 text-amber-300 px-2.5 py-1 rounded border border-amber-400/30 font-bold">
              SKU: {product.sku}
            </span>
            <span className="text-xs text-slate-300 font-medium hidden sm:inline">
              Batch: {product.batchNumber || 'LOT-2026-MED'}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onToggleWishlist && onToggleWishlist(product.id)}
              className="p-2 text-slate-300 hover:text-rose-400 rounded-lg hover:bg-white/10 transition-colors"
              title="Toggle Wishlist"
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>
            <button 
              onClick={onClose}
              className="p-2 text-slate-300 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content Body */}
        <div className="overflow-y-auto p-6 flex-1 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Left Column: Image & Certificate Box */}
            <div className="md:col-span-5 space-y-4">
              <div className="relative rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 aspect-square shadow-sm">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover"
                />
                
                {product.rxRequired ? (
                  <div className="absolute top-3 left-3 bg-red-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow flex items-center gap-1">
                    <Pill className="w-3.5 h-3.5" />
                    Rx License Required
                  </div>
                ) : (
                  <div className="absolute top-3 left-3 bg-emerald-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg shadow flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    OTC Item
                  </div>
                )}
              </div>

              {/* Compliance & Quality Certification Panel */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-xs space-y-2">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Quality & Safety Verification
                </div>
                <div className="flex items-center justify-between text-slate-600 pt-1 border-t border-slate-200">
                  <span>Grade / Certification:</span>
                  <span className="font-bold text-slate-800">{product.medicalGrade || 'ISO 13485 Certified'}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span>Batch / LOT Number:</span>
                  <span className="font-mono text-slate-800">{product.batchNumber || 'LOT-2026-88'}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span>Manufacturer:</span>
                  <span className="font-bold text-blue-900">{product.brand}</span>
                </div>

                <button
                  onClick={() => {
                    setDownloadedCoA(true);
                    setTimeout(() => setDownloadedCoA(false), 3000);
                  }}
                  className="w-full mt-2 py-2 px-3 rounded-xl bg-white border border-slate-300 hover:bg-slate-100 text-slate-800 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                >
                  <Download className="w-3.5 h-3.5 text-blue-900" />
                  <span>{downloadedCoA ? 'CoA Downloaded ✓' : 'Download Certificate of Analysis'}</span>
                </button>
              </div>
            </div>

            {/* Right Column: Details, Disclosures & Pricing */}
            <div className="md:col-span-7 space-y-5">
              <div>
                <div className="text-xs font-bold text-blue-900 uppercase tracking-wider mb-1">
                  {product.category.replace('_', ' ')} • {product.subcategory}
                </div>
                <h1 className="text-2xl font-extrabold text-slate-900 leading-snug">
                  {product.name}
                </h1>

                {/* Rating & Reviews */}
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-slate-800">{product.rating}</span>
                  <span className="text-xs text-slate-500">({product.reviewCount} customer & doctor reviews)</span>
                </div>
              </div>

              {/* Price & Stock Banner */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="text-3xl font-black text-slate-950">₹{product.price.toLocaleString('en-IN')}</div>
                  {product.originalPrice && (
                    <div className="text-xs text-slate-400 line-through">
                      MSRP: ₹{product.originalPrice.toLocaleString('en-IN')} ({discountPercent}% OFF)
                    </div>
                  )}
                </div>

                <div className="text-right">
                  <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full border ${
                    product.inStock ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : 'text-rose-700 bg-rose-50 border-rose-200'
                  }`}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {product.inStock ? 'In Stock (Ready to Dispatch)' : 'Out of Stock'}
                  </span>
                </div>
              </div>

              {/* Prescription Upload & Verification Workflow if Rx item (Section 19) */}
              {product.rxRequired && (
                <div className="p-4 bg-amber-50 border border-amber-300 rounded-2xl text-xs space-y-3">
                  <div className="font-bold text-amber-950 flex items-center gap-1.5">
                    <Pill className="w-4 h-4 text-red-600" />
                    Prescription Requirement & Verification Workflow
                  </div>
                  <p className="text-amber-900 leading-relaxed text-[11px]">
                    This product is a regulated medicine and requires a valid prescription from a licensed physician or veterinarian.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row items-stretch gap-2 pt-1">
                    <label className="flex-1 border border-dashed border-amber-400 rounded-xl p-2 bg-white text-center cursor-pointer hover:bg-amber-100/50 transition-colors flex items-center justify-center gap-2 font-bold text-amber-900">
                      <Upload className="w-4 h-4 text-amber-600" />
                      <span>{rxUploaded ? 'Rx Prescription Uploaded ✓' : 'Upload Prescription (PDF/JPG)'}</span>
                      <input 
                        type="file" 
                        accept="image/*,.pdf" 
                        className="hidden" 
                        onChange={() => setRxUploaded(true)} 
                      />
                    </label>

                    <button
                      type="button"
                      onClick={() => setRxAck(!rxAck)}
                      className={`px-3 py-2 rounded-xl border text-xs font-bold transition-all ${
                        rxAck 
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {rxAck ? 'Rx Acknowledged ✓' : 'Verify via Call'}
                    </button>
                  </div>
                </div>
              )}

              {/* Veterinary / Medical Diagnosis Disclaimer (Section 9 & 19) */}
              <div className="p-3 bg-slate-100 rounded-xl border border-slate-200 text-[11px] text-slate-600 leading-normal flex items-start gap-2">
                <Info className="w-4 h-4 text-blue-900 shrink-0 mt-0.5" />
                <div>
                  <strong>Medical Disclaimer:</strong> BAWAA MEDICAL provides healthcare items and products. It does not provide personalized veterinary diagnosis or medical treatment recommendations. Consult a licensed veterinarian or physician.
                </div>
              </div>

              {/* Navigation Tabs Bar */}
              <div className="border-b border-slate-200 flex space-x-4 text-xs font-bold">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`pb-2 transition-all border-b-2 ${
                    activeTab === 'overview' ? 'border-blue-900 text-blue-900' : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Overview & Features
                </button>

                <button
                  onClick={() => setActiveTab('specs')}
                  className={`pb-2 transition-all border-b-2 ${
                    activeTab === 'specs' ? 'border-blue-900 text-blue-900' : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Specifications & Safety
                </button>

                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`pb-2 transition-all border-b-2 ${
                    activeTab === 'reviews' ? 'border-blue-900 text-blue-900' : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Reviews ({reviewsList.length})
                </button>
              </div>

              {/* Tab Content Body */}
              <div className="text-xs text-slate-700 leading-relaxed min-h-[120px]">
                {activeTab === 'overview' && (
                  <div className="space-y-3">
                    <p>{product.description}</p>
                    <div className="space-y-1">
                      <div className="font-bold text-slate-900">Key Product Highlights:</div>
                      <ul className="list-disc pl-4 space-y-1 text-slate-600">
                        {product.keyFeatures?.map((feat, idx) => (
                          <li key={idx}>{feat}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Pet Medicine Active Ingredients if medicine */}
                    {product.category === 'pet_medicine' && product.activeIngredients && (
                      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-950 font-medium">
                        <span className="font-bold">Active Ingredients: </span>
                        {product.activeIngredients.join(', ')}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'specs' && (
                  <div className="border border-slate-200 rounded-xl overflow-hidden">
                    <table className="w-full text-left text-xs">
                      <tbody>
                        {Object.entries(product.specs || {}).map(([key, val], idx) => (
                          <tr key={key} className={idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                            <td className="py-2 px-3 font-semibold text-slate-600 border-r border-slate-200">{key}</td>
                            <td className="py-2 px-3 font-bold text-slate-900">{val}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-4">
                    {/* Write Review Form */}
                    <form onSubmit={handleAddReview} className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-2">
                      <div className="font-bold text-slate-900 text-xs">Write a Customer Review</div>
                      <div className="grid grid-cols-2 gap-2">
                        <input 
                          type="text" 
                          placeholder="Your Name / Doctor Name" 
                          value={newReviewAuthor}
                          onChange={(e) => setNewReviewAuthor(e.target.value)}
                          required
                          className="p-2 bg-white border border-slate-300 rounded-lg text-xs"
                        />
                        <select 
                          value={newReviewRating} 
                          onChange={(e) => setNewReviewRating(e.target.value)}
                          className="p-2 bg-white border border-slate-300 rounded-lg text-xs font-bold"
                        >
                          <option value="5">★★★★★ 5 Stars</option>
                          <option value="4">★★★★☆ 4 Stars</option>
                          <option value="3">★★★☆☆ 3 Stars</option>
                        </select>
                      </div>
                      <textarea 
                        placeholder="Write your review comments here..."
                        value={newReviewComment}
                        onChange={(e) => setNewReviewComment(e.target.value)}
                        required
                        className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs"
                        rows="2"
                      ></textarea>
                      <button 
                        type="submit"
                        className="px-4 py-1.5 rounded-lg bg-blue-950 text-amber-400 font-bold text-xs hover:bg-slate-900 transition-all"
                      >
                        Submit Review
                      </button>
                      {reviewSubmitted && (
                        <span className="ml-2 text-xs font-bold text-emerald-600">Review submitted successfully!</span>
                      )}
                    </form>

                    {/* Reviews List */}
                    <div className="space-y-2">
                      {reviewsList.map((rev) => (
                        <div key={rev.id} className="p-3 bg-white border border-slate-200 rounded-xl space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-900 text-xs">{rev.author}</span>
                            <span className="text-[10px] text-slate-400">{rev.date}</span>
                          </div>
                          <div className="flex items-center gap-1 text-amber-400 text-xs">
                            {[...Array(rev.rating)].map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-amber-400" />
                            ))}
                            {rev.verified && (
                              <span className="ml-2 text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded">
                                Verified Purchase
                              </span>
                            )}
                          </div>
                          <p className="text-slate-600 text-xs">{rev.comment}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Quantity & Action Buttons */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
                <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden bg-slate-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-slate-700 hover:bg-slate-200 font-bold text-sm"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 text-slate-900 font-extrabold text-sm">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-slate-700 hover:bg-slate-200 font-bold text-sm"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="flex-1 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  <ShoppingBag className="w-4 h-4 text-amber-400" />
                  <span>Add {quantity} to Cart</span>
                </button>

                <button
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs shadow-md transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
                >
                  <Zap className="w-4 h-4" />
                  <span>Buy Now • ₹{(product.price * quantity).toLocaleString('en-IN')}</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
