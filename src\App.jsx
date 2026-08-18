import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import HomePageSections from './components/HomePageSections';
import ProductCatalog from './components/ProductCatalog';
import ProductModal from './components/ProductModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderTrackingModal from './components/OrderTrackingModal';
import AuthModal from './components/AuthModal';
import UserProfileModal from './components/UserProfileModal';
import AdminDashboard from './components/AdminDashboard';
import ContactModal from './components/ContactModal';
import AboutModal from './components/AboutModal';
import LegalPoliciesModal from './components/LegalPoliciesModal';
import WhatsAppWidget from './components/WhatsAppWidget';
import B2BQuoteModal from './components/B2BQuoteModal';
import PetHealthWizard from './components/PetHealthWizard';
import ReviewsSection from './components/ReviewsSection';
import Footer from './components/Footer';

import { PRODUCTS as INITIAL_PRODUCTS } from './data/products';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('clinic');
  const [showOffersSection, setShowOffersSection] = useState(false);
  
  // 1. Dynamic Products State (Admin Modifiable)
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('bawaa_products');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  // 2. Customer / Admin Auth State
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('bawaa_user');
      return saved ? JSON.parse(saved) : {
        name: 'Dr. Rahul Sharma',
        email: 'rahul.sharma@bawaamedical.com',
        phone: '+91 98765 43210',
        address: '104 Medical Enclave, Sector 18, New Delhi',
        role: 'admin'
      };
    } catch {
      return null;
    }
  });

  // 3. Shopping Cart State
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('bawaa_cart');
      return saved ? JSON.parse(saved) : [
        { ...INITIAL_PRODUCTS[0], quantity: 1 },
        { ...INITIAL_PRODUCTS[4], quantity: 2 }
      ];
    } catch {
      return [];
    }
  });

  // 4. Wishlist State
  const [wishlistIds, setWishlistIds] = useState(() => {
    try {
      const saved = localStorage.getItem('bawaa_wishlist');
      return saved ? JSON.parse(saved) : ['surg-001', 'med-001'];
    } catch {
      return [];
    }
  });

  // 5. Orders History State
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('bawaa_orders');
      return saved ? JSON.parse(saved) : [
        {
          id: 'ORD-2026-9812',
          date: '2026-08-12',
          items: [{ ...INITIAL_PRODUCTS[0], quantity: 1 }],
          total: 299,
          status: 'Shipped',
          address: {
            street: '104 Medical Enclave, Sector 18',
            city: 'New Delhi',
            pincode: '110001',
            phone: '+91 98765 43210'
          },
          paymentMethod: 'Prepaid (UPI)',
          estimatedDelivery: 'Tomorrow by 2:00 PM'
        }
      ];
    } catch {
      return [];
    }
  });

  // Modals Visibility States
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [wishlistDrawerOpen, setWishlistDrawerOpen] = useState(false);
  const [checkoutModalOpen, setCheckoutModalOpen] = useState(false);
  const [trackingModalOpen, setTrackingModalOpen] = useState(false);
  const [selectedOrderToTrack, setSelectedOrderToTrack] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [legalModalTab, setLegalModalTab] = useState('privacy');
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [wizardOpen, setWizardOpen] = useState(false);

  // Sync state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('bawaa_products', JSON.stringify(products));
    } catch (e) { console.error('Product sync error:', e); }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem('bawaa_user', JSON.stringify(user));
    } catch (e) { console.error('User sync error:', e); }
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('bawaa_cart', JSON.stringify(cartItems));
    } catch (e) { console.error('Cart sync error:', e); }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem('bawaa_wishlist', JSON.stringify(wishlistIds));
    } catch (e) { console.error('Wishlist sync error:', e); }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem('bawaa_orders', JSON.stringify(orders));
    } catch (e) { console.error('Orders sync error:', e); }
  }, [orders]);

  // Handlers
  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleBuyNow = (product) => {
    handleAddToCart(product);
    setCartDrawerOpen(false);
    setQuickViewProduct(null);
    setCheckoutModalOpen(true);
  };

  const handleUpdateQuantity = (productId, newQty) => {
    if (newQty <= 0) {
      handleRemoveFromCart(productId);
      return;
    }
    setCartItems(prev =>
      prev.map(item => (item.id === productId ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const handleToggleWishlist = (productId) => {
    setWishlistIds(prev => {
      if (prev.includes(productId)) {
        return prev.filter(id => id !== productId);
      } else {
        return [...prev, productId];
      }
    });
  };

  const handleAddProduct = (newProduct) => {
    setProducts(prev => [newProduct, ...prev]);
  };

  const handleUpdateProduct = (updatedProduct) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const handleDeleteProduct = (productId) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  const handleOrderComplete = (newOrder) => {
    if (newOrder) {
      setOrders(prev => [newOrder, ...prev]);
    }
    setCartItems([]);
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
  };

  const handleTrackOrder = (order) => {
    setSelectedOrderToTrack(order || orders[0]);
    setTrackingModalOpen(true);
  };

  const handleOpenPolicyModal = (tabName) => {
    setLegalModalTab(tabName || 'privacy');
    setLegalModalOpen(true);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-amber-500 selection:text-slate-950">
      
      {/* 1. Header & Category Sub-Navigation */}
      <Header
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartDrawerOpen(true)}
        onOpenWishlist={() => setWishlistDrawerOpen(true)}
        onOpenQuoteModal={() => setQuoteModalOpen(true)}
        onOpenWizard={() => setWizardOpen(true)}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenProfile={() => setProfileModalOpen(true)}
        onOpenAdmin={() => setAdminDashboardOpen(true)}
        onOpenContact={() => setContactModalOpen(true)}
        onOpenAbout={() => setAboutModalOpen(true)}
        onOpenOffers={() => setShowOffersSection(prev => !prev)}
        onOpenTracking={() => handleTrackOrder(orders[0])}
        user={user}
        selectedCategory={selectedCategory}
        onSelectCategory={(catId) => {
          setSelectedCategory(catId);
          setShowOffersSection(false);
          const catalogEl = document.getElementById('catalog');
          if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        viewMode={viewMode}
        onToggleViewMode={() => setViewMode(prev => prev === 'clinic' ? 'pet_parent' : 'clinic')}
      />

      {/* Main Homepage Layout Body */}
      <main className="flex-1">
        
        {/* 2. Hero Banner */}
        <HeroSection
          onSelectCategory={(catId) => {
            setSelectedCategory(catId);
            const catalogEl = document.getElementById('catalog');
            if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenWizard={() => setWizardOpen(true)}
          onOpenQuoteModal={() => setQuoteModalOpen(true)}
          onOpenContact={() => setContactModalOpen(true)}
        />

        {/* 3. Amazon-Style Homepage Product Sections Layout */}
        <HomePageSections
          products={products}
          onQuickView={(p) => setQuickViewProduct(p)}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          cartItems={cartItems}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onSelectCategory={(catId) => {
            setSelectedCategory(catId);
            const catalogEl = document.getElementById('catalog');
            if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Full Product Catalog Marketplace with Sidebar Filters */}
        <ProductCatalog
          products={products}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onQuickView={(p) => setQuickViewProduct(p)}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          cartItems={cartItems}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
        />

        {/* Customer & Doctor Reviews */}
        <ReviewsSection />

      </main>

      {/* Footer */}
      <Footer
        onSelectCategory={(catId) => {
          setSelectedCategory(catId);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAbout={() => setAboutModalOpen(true)}
        onOpenContact={() => setContactModalOpen(true)}
        onOpenOffers={() => setShowOffersSection(true)}
        onOpenTracking={() => handleTrackOrder(orders[0])}
        onOpenPolicy={handleOpenPolicyModal}
        onOpenQuoteModal={() => setQuoteModalOpen(true)}
        onOpenWizard={() => setWizardOpen(true)}
      />

      {/* FLOATING WHATSAPP SUPPORT WIDGET */}
      <WhatsAppWidget onOpenContact={() => setContactModalOpen(true)} />

      {/* DRAWERS & MODALS */}

      {/* 1. Product Details Modal */}
      {quickViewProduct && (
        <ProductModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          isInCart={cartItems.some(i => i.id === quickViewProduct.id)}
          isWishlisted={wishlistIds.includes(quickViewProduct.id)}
          onToggleWishlist={handleToggleWishlist}
        />
      )}

      {/* 2. Cart Drawer */}
      <CartDrawer
        isOpen={cartDrawerOpen}
        onClose={() => setCartDrawerOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onProceedToCheckout={() => {
          setCartDrawerOpen(false);
          setCheckoutModalOpen(true);
        }}
      />

      {/* 3. Wishlist Drawer */}
      <WishlistDrawer
        isOpen={wishlistDrawerOpen}
        onClose={() => setWishlistDrawerOpen(false)}
        wishlistIds={wishlistIds}
        products={products}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        cartItems={cartItems}
      />

      {/* 4. Checkout Modal */}
      <CheckoutModal
        isOpen={checkoutModalOpen}
        onClose={() => setCheckoutModalOpen(false)}
        cartItems={cartItems}
        onOrderComplete={handleOrderComplete}
        onOpenTracking={(ord) => handleTrackOrder(ord)}
      />

      {/* 5. Order Tracking Modal */}
      <OrderTrackingModal
        isOpen={trackingModalOpen}
        onClose={() => setTrackingModalOpen(false)}
        order={selectedOrderToTrack}
        allOrders={orders}
      />

      {/* 6. Customer Sign-In / Register Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={(userData) => {
          setUser(userData);
          if (userData.role === 'admin') {
            setAdminDashboardOpen(true);
          } else {
            setProfileModalOpen(true);
          }
        }}
      />

      {/* 7. User Profile Dashboard Modal */}
      <UserProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        user={user}
        onLogout={() => setUser(null)}
        orders={orders}
        onTrackOrder={(ord) => handleTrackOrder(ord)}
        onOpenAdmin={() => setAdminDashboardOpen(true)}
        onOpenWishlist={() => setWishlistDrawerOpen(true)}
        onOpenCart={() => setCartDrawerOpen(true)}
      />

      {/* 8. Admin Dashboard */}
      <AdminDashboard
        isOpen={adminDashboardOpen}
        onClose={() => setAdminDashboardOpen(false)}
        products={products}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
        orders={orders}
        onUpdateOrderStatus={handleUpdateOrderStatus}
      />

      {/* 9. About Us Modal */}
      <AboutModal
        isOpen={aboutModalOpen}
        onClose={() => setAboutModalOpen(false)}
      />

      {/* 10. Contact Us Modal */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />

      {/* 11. Legal Policies Modal */}
      <LegalPoliciesModal
        isOpen={legalModalOpen}
        onClose={() => setLegalModalOpen(false)}
        initialTab={legalModalTab}
      />

      {/* 12. B2B Wholesale Quote Modal */}
      <B2BQuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
      />

      {/* 13. Pet & Surgical Product Finder Wizard */}
      <PetHealthWizard
        isOpen={wizardOpen}
        onClose={() => setWizardOpen(false)}
        onSelectCategory={(catId) => {
          setSelectedCategory(catId);
          setWizardOpen(false);
          const catalogEl = document.getElementById('catalog');
          if (catalogEl) catalogEl.scrollIntoView({ behavior: 'smooth' });
        }}
      />

    </div>
  );
}
