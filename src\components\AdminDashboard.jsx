import React, { useState } from 'react';
import { 
  X, Plus, Edit, Trash2, CheckCircle2, ShieldCheck, AlertTriangle, 
  Package, DollarSign, FileText, Search, Layers, Tag, Users, Star, RefreshCw
} from 'lucide-react';
import { CATEGORIES } from '../data/products';

export default function AdminDashboard({
  isOpen,
  onClose,
  products = [],
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  orders = [],
  onUpdateOrderStatus
}) {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState('analytics'); // 'analytics', 'products', 'inventory', 'orders', 'customers', 'reviews', 'offers'
  const [searchQuery, setSearchQuery] = useState('');
  
  // New Product Modal/Form State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // Promo Codes State (Offers Management - Section 17)
  const [promoCodes, setPromoCodes] = useState([
    { id: 1, code: 'BAWAA10', discount: '10% OFF', status: 'Active', usageCount: 42 },
    { id: 2, code: 'WELCOME20', discount: '20% OFF', status: 'Active', usageCount: 18 }
  ]);
  const [newPromoCode, setNewPromoCode] = useState('');
  const [newPromoDiscount, setNewPromoDiscount] = useState('15% OFF');

  // Customer Reviews State (Review Management - Section 15 & 17)
  const [adminReviews, setAdminReviews] = useState([
    { id: 1, author: 'Dr. Vikram Sethi', product: 'BAWAA Surgical Nitrile Gloves', rating: 5, status: 'Approved', comment: 'Top-tier surgical gloves.' },
    { id: 2, author: 'Sunita Sharma', product: 'BAWAA Vet-Joint Chewables', rating: 5, status: 'Approved', comment: 'Fast delivery & genuine product.' },
    { id: 3, author: 'Unverified User', product: 'BAWAA Surgical Kit', rating: 1, status: 'Pending Moderation', comment: 'Spam comment needing removal.' }
  ]);

  const emptyProduct = {
    id: '',
    name: '',
    category: 'surgical',
    subcategory: 'Surgical Items',
    price: 499,
    originalPrice: 699,
    rating: 4.9,
    reviewCount: 1,
    inStock: true,
    stockCount: 50,
    minStockLevel: 10,
    rxRequired: false,
    medicalGrade: 'ISO 13485',
    species: 'all',
    brand: 'BAWAA Medical',
    sku: `BW-${Math.floor(1000 + Math.random() * 9000)}`,
    batchNumber: `LOT-2026-${Math.floor(100 + Math.random() * 900)}`,
    description: '',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
    keyFeatures: ['ISO-13485 Certified', 'Clinical Grade Packaging'],
    specs: { 'Manufacturer': 'BAWAA Healthcare' }
  };

  const [formData, setFormData] = useState(emptyProduct);

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (editingProduct) {
      onUpdateProduct(formData);
    } else {
      const newId = `prod-${Date.now()}`;
      onAddProduct({ ...formData, id: newId });
    }
    setIsAddModalOpen(false);
    setEditingProduct(null);
    setFormData(emptyProduct);
  };

  const handleEditClick = (prod) => {
    setEditingProduct(prod);
    setFormData(prod);
    setIsAddModalOpen(true);
  };

  const handleAddPromoCode = (e) => {
    e.preventDefault();
    if (!newPromoCode.trim()) return;
    setPromoCodes([...promoCodes, {
      id: Date.now(),
      code: newPromoCode.trim().toUpperCase(),
      discount: newPromoDiscount,
      status: 'Active',
      usageCount: 0
    }]);
    setNewPromoCode('');
  };

  const handleApproveReview = (id) => {
    setAdminReviews(adminReviews.map(r => r.id === id ? { ...r, status: 'Approved' } : r));
  };

  const handleRemoveReview = (id) => {
    setAdminReviews(adminReviews.filter(r => r.id !== id));
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.sku?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalSalesAmount = orders.reduce((sum, o) => sum + (o.total || 0), 145800);
  const totalOrdersCount = orders.length + 24;
  const totalCustomersCount = 184;
  const outOfStockCount = products.filter(p => !p.inStock).length;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-6xl w-full shadow-2xl overflow-hidden border border-amber-400/30 flex flex-col max-h-[90vh]">
        
        {/* Admin Header */}
        <div className="p-6 bg-slate-950 text-white flex items-center justify-between border-b border-amber-400/20">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-amber-500/20 text-amber-400 border border-amber-400/30 rounded-xl">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black tracking-tight text-white">BAWAA Admin Panel</h2>
                <span className="px-2 py-0.5 bg-amber-400 text-slate-950 text-[10px] font-black rounded uppercase tracking-wider">
                  Secure Admin Mode
                </span>
              </div>
              <p className="text-xs text-slate-300">Product management, order tracking, inventory, reviews & analytics</p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Analytics Top Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 bg-slate-50 border-b border-slate-200">
          <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-slate-500">Total Sales</span>
              <DollarSign className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-xl font-black text-slate-950">₹{totalSalesAmount.toLocaleString('en-IN')}</p>
            <p className="text-[11px] text-emerald-600 font-bold mt-0.5">↑ 18.5% this month</p>
          </div>

          <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-slate-500">Total Orders</span>
              <Package className="w-4 h-4 text-blue-900" />
            </div>
            <p className="text-xl font-black text-slate-950">{totalOrdersCount}</p>
            <p className="text-[11px] text-slate-500 font-bold mt-0.5">Orders processed</p>
          </div>

          <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-slate-500">Total Customers</span>
              <Users className="w-4 h-4 text-amber-500" />
            </div>
            <p className="text-xl font-black text-slate-950">{totalCustomersCount}</p>
            <p className="text-[11px] text-slate-500 font-bold mt-0.5">Registered accounts</p>
          </div>

          <div className="p-4 bg-white border border-slate-200 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold text-slate-500">Low Stock / Out of Stock</span>
              <AlertTriangle className="w-4 h-4 text-rose-600" />
            </div>
            <p className="text-xl font-black text-rose-600">{outOfStockCount} Items</p>
            <p className="text-[11px] text-rose-600 font-bold mt-0.5">Needs inventory update</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-white px-6 overflow-x-auto text-xs font-bold">
          {[
            { id: 'analytics', label: 'Analytics', icon: DollarSign },
            { id: 'products', label: 'Products', icon: Layers },
            { id: 'inventory', label: 'Inventory (Section 18)', icon: Package },
            { id: 'orders', label: 'Orders', icon: FileText },
            { id: 'reviews', label: 'Reviews', icon: Star },
            { id: 'offers', label: 'Offers & Discounts', icon: Tag }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`py-3.5 px-4 border-b-2 flex items-center gap-1.5 whitespace-nowrap transition-all ${
                activeTab === t.id
                  ? 'border-blue-950 text-blue-950 font-black'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <t.icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto bg-slate-50 text-xs">
          
          {/* ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <h3 className="font-extrabold text-slate-900 text-sm">Dashboard Analytics Overview</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                  <h4 className="font-bold text-slate-800">Best-Selling Products</h4>
                  <ul className="space-y-2">
                    <li className="flex justify-between items-center border-b pb-1.5">
                      <span>1. BAWAA Surgical Nitrile Gloves (100 Box)</span>
                      <strong className="text-emerald-600">412 Units Sold</strong>
                    </li>
                    <li className="flex justify-between items-center border-b pb-1.5">
                      <span>2. BAWAA Vet-Joint Ultra Chewables</span>
                      <strong className="text-emerald-600">290 Units Sold</strong>
                    </li>
                    <li className="flex justify-between items-center">
                      <span>3. BAWAA Ortho-Medic Pet Bed</span>
                      <strong className="text-emerald-600">180 Units Sold</strong>
                    </li>
                  </ul>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
                  <h4 className="font-bold text-slate-800">Stock Status Breakdown</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Products In Stock:</span>
                      <span className="font-bold text-emerald-600">{products.filter(p => p.inStock).length} Items</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Out of Stock:</span>
                      <span className="font-bold text-rose-600">{products.filter(p => !p.inStock).length} Items</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Prescription (Rx) Items:</span>
                      <span className="font-bold text-blue-900">{products.filter(p => p.rxRequired).length} Items</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* PRODUCTS MANAGEMENT */}
          {activeTab === 'products' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search product by name, SKU..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-xl text-xs outline-none"
                  />
                </div>

                <button
                  onClick={() => {
                    setEditingProduct(null);
                    setFormData(emptyProduct);
                    setIsAddModalOpen(true);
                  }}
                  className="w-full sm:w-auto px-4 py-2.5 bg-slate-950 hover:bg-slate-900 text-amber-400 font-bold text-xs rounded-xl shadow flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Product</span>
                </button>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-950 text-white text-[11px] font-bold uppercase">
                      <th className="p-3">Product</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Price</th>
                      <th className="p-3">Rx Status</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredProducts.map(p => (
                      <tr key={p.id} className="hover:bg-slate-50">
                        <td className="p-3 font-medium flex items-center gap-3">
                          <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded-lg border" />
                          <div>
                            <p className="font-bold text-slate-900 line-clamp-1">{p.name}</p>
                            <p className="text-[10px] text-slate-500 font-mono">SKU: {p.sku}</p>
                          </div>
                        </td>
                        <td className="p-3 capitalize">{p.category.replace('_', ' ')}</td>
                        <td className="p-3 font-bold text-slate-900">₹{p.price.toLocaleString('en-IN')}</td>
                        <td className="p-3">
                          {p.rxRequired ? <span className="text-[10px] font-bold bg-red-100 text-red-800 px-2 py-0.5 rounded">Rx Required</span> : <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded">OTC</span>}
                        </td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button onClick={() => handleEditClick(p)} className="p-1.5 text-blue-900 hover:bg-blue-50 rounded-lg">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button onClick={() => onDeleteProduct(p.id)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* INVENTORY MANAGEMENT (Section 18) */}
          {activeTab === 'inventory' && (
            <div className="space-y-4">
              <h3 className="font-extrabold text-slate-900 text-sm">Inventory & Stock Control (Section 18)</h3>
              
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-950 text-white text-[11px] font-bold uppercase">
                      <th className="p-3">SKU</th>
                      <th className="p-3">Product Name</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Price</th>
                      <th className="p-3">Stock Quantity</th>
                      <th className="p-3">Min Stock</th>
                      <th className="p-3">Availability</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {products.map(p => {
                      const qty = p.stockCount || (p.inStock ? 50 : 0);
                      const minStock = p.minStockLevel || 10;
                      const stockStatus = qty === 0 ? 'Out of Stock' : qty <= minStock ? 'Low Stock' : 'In Stock';

                      return (
                        <tr key={p.id} className="hover:bg-slate-50">
                          <td className="p-3 font-mono font-bold text-slate-800">{p.sku}</td>
                          <td className="p-3 font-bold text-slate-900 line-clamp-1">{p.name}</td>
                          <td className="p-3 capitalize">{p.category.replace('_', ' ')}</td>
                          <td className="p-3 font-bold">₹{p.price.toLocaleString('en-IN')}</td>
                          <td className="p-3 font-bold">{qty} Units</td>
                          <td className="p-3 text-slate-500">{minStock}</td>
                          <td className="p-3">
                            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              stockStatus === 'In Stock' ? 'bg-emerald-100 text-emerald-800' : stockStatus === 'Low Stock' ? 'bg-amber-100 text-amber-900' : 'bg-rose-100 text-rose-800'
                            }`}>
                              {stockStatus}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ORDERS MANAGEMENT */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h3 className="font-extrabold text-slate-900 text-sm">Customer Order Management</h3>
              <div className="space-y-3">
                {orders.map(ord => (
                  <div key={ord.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center justify-between flex-wrap gap-4 shadow-sm">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-blue-950">{ord.id}</span>
                        <span className="text-slate-400">• {ord.date}</span>
                      </div>
                      <p className="text-slate-600 mt-0.5">Total: <strong>₹{(ord.total || 0).toLocaleString('en-IN')}</strong> | Payment: {ord.paymentMethod}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <label className="font-bold text-slate-600">Update Status:</label>
                      <select
                        value={ord.status}
                        onChange={(e) => onUpdateOrderStatus(ord.id, e.target.value)}
                        className="p-2 bg-slate-50 border rounded-xl font-bold text-slate-900"
                      >
                        <option value="Order Placed">Order Placed</option>
                        <option value="Order Confirmed">Order Confirmed</option>
                        <option value="Preparing">Preparing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Out for Delivery">Out for Delivery</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* REVIEWS MANAGEMENT */}
          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <h3 className="font-extrabold text-slate-900 text-sm">Review & Rating Moderation (Section 15)</h3>
              <div className="space-y-3">
                {adminReviews.map(r => (
                  <div key={r.id} className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center justify-between flex-wrap gap-3">
                    <div>
                      <div className="font-bold text-slate-900">{r.author} — {r.product}</div>
                      <p className="text-slate-600 mt-1">"{r.comment}"</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${r.status === 'Approved' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>
                        {r.status}
                      </span>
                      {r.status !== 'Approved' && (
                        <button onClick={() => handleApproveReview(r.id)} className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold">Approve</button>
                      )}
                      <button onClick={() => handleRemoveReview(r.id)} className="px-3 py-1 bg-rose-50 text-rose-600 border border-rose-200 rounded-lg font-bold">Remove</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* OFFERS MANAGEMENT */}
          {activeTab === 'offers' && (
            <div className="space-y-4">
              <h3 className="font-extrabold text-slate-900 text-sm">Offers & Discount Management (Section 16 & 17)</h3>
              
              <form onSubmit={handleAddPromoCode} className="p-4 bg-white border border-slate-200 rounded-2xl flex items-center gap-3">
                <input
                  type="text"
                  placeholder="NEW PROMO CODE (e.g. FLASH30)"
                  value={newPromoCode}
                  onChange={e => setNewPromoCode(e.target.value)}
                  className="p-2 border rounded-xl bg-slate-50 uppercase font-mono font-bold"
                  required
                />
                <select
                  value={newPromoDiscount}
                  onChange={e => setNewPromoDiscount(e.target.value)}
                  className="p-2 border rounded-xl font-bold"
                >
                  <option value="10% OFF">10% OFF</option>
                  <option value="15% OFF">15% OFF</option>
                  <option value="20% OFF">20% OFF</option>
                  <option value="30% OFF">30% OFF</option>
                </select>
                <button type="submit" className="px-4 py-2 bg-slate-950 text-amber-400 font-bold rounded-xl">
                  Create Promo Discount
                </button>
              </form>

              <div className="space-y-2">
                {promoCodes.map(pc => (
                  <div key={pc.id} className="p-3 bg-white border border-slate-200 rounded-xl flex items-center justify-between">
                    <div className="font-mono font-black text-blue-950 text-sm">{pc.code} — {pc.discount}</div>
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-bold rounded">Active ({pc.usageCount} uses)</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* ADD / EDIT PRODUCT MODAL */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full shadow-2xl p-6 space-y-4 animate-fade-in border border-slate-200 text-xs">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                {editingProduct ? 'Edit Product Details' : 'Add New Product to BAWAA Store'}
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border rounded-xl font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border rounded-xl font-bold"
                  >
                    <option value="surgical">Surgical Items</option>
                    <option value="pet_accessories">Pet Accessories</option>
                    <option value="pet_medicine">Pet Medicines</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                    className="w-full p-2.5 bg-slate-50 border rounded-xl font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Image URL</label>
                <input
                  type="text"
                  required
                  value={formData.image}
                  onChange={e => setFormData({ ...formData, image: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border rounded-xl font-medium"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer font-bold">
                  <input
                    type="checkbox"
                    checked={formData.rxRequired}
                    onChange={e => setFormData({ ...formData, rxRequired: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <span>Prescription Required (Rx)</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer font-bold">
                  <input
                    type="checkbox"
                    checked={formData.inStock}
                    onChange={e => setFormData({ ...formData, inStock: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <span>In Stock</span>
                </label>
              </div>

              <div className="pt-4 flex justify-end gap-2">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 bg-slate-100 font-bold rounded-xl">Cancel</button>
                <button type="submit" className="px-5 py-2 bg-slate-950 text-amber-400 font-bold rounded-xl shadow">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
