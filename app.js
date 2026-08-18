const { useState, useEffect, useMemo, createContext, useContext } = React;

// Default Catalog Dataset with updated exact products
const INITIAL_PRODUCTS = [
  // --- SURGICAL & MEDICAL CARE ---
  {
    id: 'surg-1',
    name: 'Medical Anti-Bedsore Air Bed Mattress with Pump',
    category: 'Surgical & Medical Care',
    subcategory: 'Patient Care Equipment',
    price: 149.99,
    rating: 4.9,
    reviews: 128,
    isMedicalGrade: true,
    requiresRx: false,
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
    description: 'Advanced medical-grade alternating pressure air mattress designed for bed-ridden patient care to prevent and manage pressure ulcers (bedsores). Includes ultra-quiet digital air pump with adjustable pressure settings.',
    specs: [
      'Dimensions: 200cm x 90cm x 7cm',
      'Weight Capacity: Up to 135 kg (300 lbs)',
      'Material: Medical grade non-toxic TPU waterproof nylon',
      'Pump Cycle Time: 6 - 12 minutes alternating flow',
      'Includes: Repair kit & hanging hooks'
    ],
    badge: 'Best Seller'
  },
  {
    id: 'surg-2',
    name: 'Adjustable Ergonomic Quad Walking Stick',
    category: 'Surgical & Medical Care',
    subcategory: 'Mobility Aids',
    price: 29.50,
    rating: 4.8,
    reviews: 94,
    isMedicalGrade: true,
    requiresRx: false,
    image: 'https://images.unsplash.com/photo-1581595220892-da07172825a1?auto=format&fit=crop&w=800&q=80',
    description: 'Lightweight aluminum quad cane providing maximum stability for seniors and rehabilitation patients. Features ergonomic soft-grip offset handle and anti-slip rubber suction feet.',
    specs: [
      'Height Adjustable: 28" to 37" (10 push-button levels)',
      'Base Size: 6" x 8" steady four-leg quad base',
      'Material: Anodized corrosion-resistant aluminum',
      'Weight Capacity: Up to 150 kg'
    ],
    badge: 'Popular'
  },
  {
    id: 'surg-3',
    name: 'Foldable Medical Walker with Front Wheels',
    category: 'Surgical & Medical Care',
    subcategory: 'Mobility Aids',
    price: 64.99,
    rating: 4.9,
    reviews: 210,
    isMedicalGrade: true,
    requiresRx: false,
    image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80',
    description: 'Heavy-duty lightweight aluminum medical walker featuring one-button quick folding mechanism and 5-inch smooth glide front wheels for effortless patient movement.',
    specs: [
      'Width Inside Hand Grips: 18 inches',
      'Height Range: 32" - 39"',
      'Wheels: Dual 5-inch front rubber wheels',
      'Frame: 1-inch thick aluminum tubing',
      'Bonus: Included side storage organizer bag'
    ],
    badge: 'Medical Choice'
  },
  {
    id: 'surg-4',
    name: 'Hospital Mackintosh Rubber Sheet (Waterproof)',
    category: 'Surgical & Medical Care',
    subcategory: 'Hospital Supplies',
    price: 18.25,
    rating: 4.7,
    reviews: 76,
    isMedicalGrade: true,
    requiresRx: false,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    description: 'Hospital-grade reusable Mackintosh rubber sheet designed to protect mattresses from fluids. Highly flexible, skin-safe, washable, and durable for long-term patient care.',
    specs: [
      'Size: 1 meter x 2 meters (Customizable cut)',
      'Material: Double-sided vulcanized natural rubber',
      'Features: 100% Waterproof, autoclavable, tear-resistant',
      'Color: Classic Hospital Red/Blue'
    ],
    badge: 'Essential'
  },
  {
    id: 'surg-5',
    name: 'High-Absorbency Leak-Guard Adult Diapers (Pack of 30)',
    category: 'Surgical & Medical Care',
    subcategory: 'Incontinence Care',
    price: 34.99,
    rating: 4.9,
    reviews: 340,
    isMedicalGrade: true,
    requiresRx: false,
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    description: 'Premium unisex adult diapers engineered with rapid absorption core, anti-leak leg cuffs, refastenable tape tabs, and color-changing wetness indicator for overnight confidence.',
    specs: [
      'Waist Sizes: M (28"-44"), L (40"-56"), XL (54"-64")',
      'Absorbency: Up to 1800 ml continuous fluid locks',
      'Features: Odor-lock technology, breathable side panels',
      'Quantity: 30 Diapers per pack'
    ],
    badge: 'Top Rated'
  },

  // --- PET ACCESSORIES ---
  {
    id: 'pet-acc-1',
    name: 'Interactive Multi-Texture Pet Toys Pack (8 Pieces)',
    category: 'Pet Accessories',
    subcategory: 'Toys & Enrichment',
    price: 22.99,
    rating: 4.8,
    reviews: 185,
    isMedicalGrade: false,
    requiresRx: false,
    image: 'https://images.unsplash.com/photo-1535294435445-d7249524ef2e?auto=format&fit=crop&w=800&q=80',
    description: 'Comprehensive pet toy set including chew-proof cotton ropes, squeaky plush animals, and a teething rubber treat ball to keep dogs and cats active and entertained.',
    specs: [
      'Includes: 3 Rope Toys, 3 Squeaky Plush, 2 Rubber Balls',
      'Safety: Non-toxic natural cotton fibers & BPA-free rubber',
      'Care: Machine washable plush items',
      'Suitable for: Small, Medium, & Large Pets'
    ],
    badge: 'Fun Pack'
  },
  {
    id: 'pet-acc-2',
    name: 'Heavy-Duty Reflective Pet Walking Rope (5ft Braided Leash)',
    category: 'Pet Accessories',
    subcategory: 'Leashes & Harnesses',
    price: 16.50,
    rating: 4.9,
    reviews: 290,
    isMedicalGrade: false,
    requiresRx: false,
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80',
    description: 'Ultra-strong 1/2-inch mountain climbing rope leash featuring soft ergonomic foam padded handle, night reflective threading, and a 360-degree tangle-free heavy-duty metal clip.',
    specs: [
      'Length: 5 Feet (1.5 Meters)',
      'Rope Thickness: 12mm High Density Nylon',
      'Features: Dual padded handles, reflective striping',
      'Max Tension Pull: 450 lbs'
    ],
    badge: 'Top Safety'
  },
  {
    id: 'pet-acc-3',
    name: 'Adjustable Soft Padded Pet Neck Belt Collar',
    category: 'Pet Accessories',
    subcategory: 'Collars & Belts',
    price: 14.99,
    rating: 4.8,
    reviews: 142,
    isMedicalGrade: false,
    requiresRx: false,
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=800&q=80',
    description: 'Premium weather-resistant pet neck belt with soft neoprene padding to protect your pet’s neck from irritation. Equipped with stainless steel D-ring and quick-release buckle.',
    specs: [
      'Sizes: S (10"-14"), M (14"-20"), L (18"-26")',
      'Material: Microfiber Leather & High-Grade Nylon',
      'Features: ID Tag Ring, quick snap lock buckle',
      'Colors Available: Crimson Red, Ocean Teal, Onyx Black'
    ],
    badge: 'Comfort Fit'
  },

  // --- PET MEDICINE ---
  {
    id: 'pet-med-1',
    name: 'Anti-Flea & Tick Spot-On Treatment (3 Doses)',
    category: 'Pet Medicine',
    subcategory: 'Flea & Tick Control',
    price: 28.99,
    rating: 4.9,
    reviews: 310,
    isMedicalGrade: true,
    requiresRx: true,
    image: 'https://images.unsplash.com/photo-1628102491629-778571d893a3?auto=format&fit=crop&w=800&q=80',
    description: 'Fast-acting topical treatment that kills fleas, flea eggs, ticks, and chewing lice on contact. Provides continuous 30-day waterproof protection per application tube.',
    specs: [
      'Active Ingredients: Fipronil 9.8%, (S)-Methoprene 8.8%',
      'Dosage: 1 Tube per Month (3 Months Supply)',
      'Waterproof: Effective even after bathing or swimming',
      'Rx Notice: Veterinary verification requested'
    ],
    badge: 'Rx Verified'
  },
  {
    id: 'pet-med-2',
    name: 'Broad-Spectrum Pet Dewormer Chewable Tablets',
    category: 'Pet Medicine',
    subcategory: 'Internal Health',
    price: 19.50,
    rating: 4.8,
    reviews: 165,
    isMedicalGrade: true,
    requiresRx: true,
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80',
    description: 'Effective multi-worm chewable dewormer treatment targeting tapeworms, roundworms, hookworms, and whipworms. Palatable beef flavor loved by dogs and cats.',
    specs: [
      'Flavor: Real Beef Scented Chewables',
      'Pack Size: 6 Tablets',
      'Dosage: 1 Tablet per 10 kg Body Weight',
      'Rx Requirement: Requires pet age & weight details'
    ],
    badge: 'Vet Recommended'
  },
  {
    id: 'pet-med-3',
    name: 'Gentle Antiseptic Pet Ear Cleaning Solution (118ml)',
    category: 'Pet Medicine',
    subcategory: 'Ears & Eyes Care',
    price: 15.75,
    rating: 4.7,
    reviews: 98,
    isMedicalGrade: true,
    requiresRx: false,
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    description: 'Soothing alcohol-free ear cleanser designed to dissolve earwax, deodorize unpleasant smells, and eliminate moisture to prevent ear itchiness and infections.',
    specs: [
      'Volume: 118 ml (4 fl oz)',
      'Key Ingredients: Aloe Vera, Salicylic Acid, Benzoic Acid',
      'Scent: Fresh Citrus Blossom',
      'Safe for: Cats & Dogs of all ages'
    ],
    badge: 'Gentle Care'
  },
  {
    id: 'surg-6',
    name: 'Professional Stainless Steel Surgical Scissors & Forceps Kit',
    category: 'Surgical & Medical Care',
    subcategory: 'Surgical Instruments',
    price: 42.00,
    rating: 4.9,
    reviews: 82,
    isMedicalGrade: true,
    requiresRx: false,
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
    description: 'Precision Japanese medical-grade stainless steel surgical toolkit including Iris scissors, Mayo scissors, tissue forceps, needle holder, and scalpel handle in sterilizable zipper case.',
    specs: [
      'Material: High-grade German AISI 420 Stainless Steel',
      'Autoclavable: Fully reusable & heat sterilizable',
      'Pieces: 7 Precision Surgical Tools',
      'Case: Heavy-duty water-resistant padded pouch'
    ],
    badge: 'Professional'
  },
  {
    id: 'surg-7',
    name: 'Fingertip Pulse Oximeter & SpO2 Heart Rate Monitor',
    category: 'Surgical & Medical Care',
    subcategory: 'Diagnostic Devices',
    price: 24.99,
    rating: 4.8,
    reviews: 195,
    isMedicalGrade: true,
    requiresRx: false,
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=800&q=80',
    description: 'Instant clinical-grade blood oxygen saturation (SpO2) and pulse rate monitor with multi-directional OLED color display and auto-power off.',
    specs: [
      'Accuracy: ±2% SpO2 reading precision',
      'Display: Dual-color HD OLED with wave graph',
      'Batteries: Includes 2x AAA batteries + lanyard',
      'Response Time: Instant reading under 8 seconds'
    ],
    badge: 'Clinical Grade'
  },
  {
    id: 'pet-acc-4',
    name: 'Dual-Action Pet Grooming & Deshedding Undercoat Brush',
    category: 'Pet Accessories',
    subcategory: 'Grooming & Hygiene',
    price: 18.75,
    rating: 4.9,
    reviews: 215,
    isMedicalGrade: false,
    requiresRx: false,
    image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80',
    description: 'Dual-sided stainless steel dematting rake for dogs and cats. Safely removes loose hair, mats, and knots without scratching skin.',
    specs: [
      'Teeth Design: 9-Teeth side for stubborn mats, 17-Teeth side for thinning',
      'Handle: Ergonomic non-slip rubber grip',
      'Blades: Rust-resistant rounded safety edges',
      'Reduces Shedding: Up to 95% hair reduction'
    ],
    badge: 'Top Groomer'
  },
  {
    id: 'pet-acc-5',
    name: 'Orthopedic Washable Memory Foam Pet Bed',
    category: 'Pet Accessories',
    subcategory: 'Beds & Rest',
    price: 49.99,
    rating: 4.9,
    reviews: 178,
    isMedicalGrade: false,
    requiresRx: false,
    image: 'https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?auto=format&fit=crop&w=800&q=80',
    description: 'Therapeutic joint relief memory foam mattress with plush bolsters and removable, machine-washable waterproof cover.',
    specs: [
      'Foam Type: 3-inch high-density egg-crate orthopedic memory foam',
      'Cover: Removable suede microfiber with anti-slip bottom',
      'Sizes: Medium (30"x20"), Large (36"x27"), XL (44"x35")',
      'Care: Machine washable zip-off cover'
    ],
    badge: 'Luxury Rest'
  },
  {
    id: 'pet-med-4',
    name: 'Advanced Hip & Joint Glucosamine Pet Supplement (90 Soft Chews)',
    category: 'Pet Medicine',
    subcategory: 'Supplements & Wellness',
    price: 26.99,
    rating: 4.9,
    reviews: 240,
    isMedicalGrade: true,
    requiresRx: false,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    description: 'Potent veterinary joint care formula with Glucosamine, Chondroitin, MSM, and Organic Turmeric to relieve joint stiffness and support mobility in aging pets.',
    specs: [
      'Key Actives: 500mg Glucosamine HCl, 400mg MSM, 200mg Chondroitin',
      'Quantity: 90 Duck & Chicken Flavored Soft Chews',
      'Benefits: Cartilage repair, anti-inflammatory, hip pain relief',
      'Suitability: Dogs and cats over 12 weeks'
    ],
    badge: 'Joint Specialist'
  },
  {
    id: 'pet-med-5',
    name: 'Antiseptic & Antifungal Medicated Pet Wound Spray (250ml)',
    category: 'Pet Medicine',
    subcategory: 'First Aid & Wounds',
    price: 17.85,
    rating: 4.8,
    reviews: 112,
    isMedicalGrade: true,
    requiresRx: false,
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
    description: 'Fast-healing non-stinging topical spray for hot spots, ringworm, skin infections, cuts, and scrapes. Promotes rapid tissue recovery without irritation.',
    specs: [
      'Active Ingredient: Chlorhexidine Gluconate 2%, Ketoconazole 1%',
      'Volume: 250 ml Spray Bottle',
      'Features: No sting formula, lick-safe once dry',
      'Application: Spray 2-3 times daily on affected area'
    ],
    badge: 'First Aid'
  }
];

// Context for Store State
const StoreContext = createContext();

function StoreProvider({ children }) {
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('bawaa_products');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {}
    }
    return INITIAL_PRODUCTS;
  });

  const [customLogo, setCustomLogo] = useState(() => {
    return localStorage.getItem('bawaa_custom_logo') || null;
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('bawaa_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('bawaa_registered_users');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        name: 'Sarah Jenkins',
        email: 'sarah@example.com',
        phone: '+1 (555) 234-5678',
        password: 'password123',
        joinedDate: '2026-01-15'
      }
    ];
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('bawaa_current_user');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return null;
  });

  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('bawaa_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedSubcategory, setSelectedSubcategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isRxModalOpen, setIsRxModalOpen] = useState(false);
  const [isLogoManagerOpen, setIsLogoManagerOpen] = useState(false);
  const [isOrderTrackerOpen, setIsOrderTrackerOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authTab, setAuthTab] = useState('login');
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  
  const [currentOrder, setCurrentOrder] = useState(null);
  const [uploadedPrescription, setUploadedPrescription] = useState(null);

  useEffect(() => {
    localStorage.setItem('bawaa_registered_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('bawaa_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('bawaa_current_user');
    }
  }, [currentUser]);

  const loginUser = (email, password) => {
    const found = users.find(u => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password);
    if (found) {
      setCurrentUser(found);
      setIsAuthModalOpen(false);
      return { success: true };
    }
    return { success: false, message: 'Invalid email address or password. Please check your credentials.' };
  };

  const signupUser = ({ name, email, phone, password }) => {
    const exists = users.some(u => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) {
      return { success: false, message: 'An account with this email address already exists. Please sign in instead.' };
    }
    const newUser = {
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      password,
      joinedDate: new Date().toLocaleDateString()
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    setIsAuthModalOpen(false);
    return { success: true };
  };

  const logoutUser = () => {
    setCurrentUser(null);
    setIsProfileModalOpen(false);
  };

  const updateProfile = ({ name, email, phone, password }) => {
    if (!currentUser) return;
    const updated = {
      ...currentUser,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      password: password || currentUser.password
    };
    setCurrentUser(updated);
    setUsers(prev => prev.map(u => u.email.toLowerCase() === currentUser.email.toLowerCase() ? updated : u));
    alert('Your customer profile details have been updated successfully!');
  };

  // Smooth scroll and select category helper
  const selectCategory = (catName, subcatName = 'All') => {
    setActiveCategory(catName);
    setSelectedSubcategory(subcatName);
    setSearchQuery('');
    setTimeout(() => {
      const el = document.getElementById('catalog');
      if (el) {
        const yOffset = -90;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }, 50);
  };

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('bawaa_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('bawaa_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('bawaa_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (customLogo) localStorage.setItem('bawaa_custom_logo', customLogo);
    else localStorage.removeItem('bawaa_custom_logo');
  }, [customLogo]);

  const addToCart = (product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateCartQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
  };

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) return prev.filter(item => item.id !== product.id);
      return [...prev, product];
    });
  };

  const updateProductImage = (productId, newImageUrl) => {
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, image: newImageUrl } : p));
  };

  const value = {
    products,
    setProducts,
    customLogo,
    setCustomLogo,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    wishlist,
    toggleWishlist,
    isWishlistOpen,
    setIsWishlistOpen,
    currentUser,
    setCurrentUser,
    loginUser,
    signupUser,
    logoutUser,
    updateProfile,
    isAuthModalOpen,
    setIsAuthModalOpen,
    authTab,
    setAuthTab,
    isProfileModalOpen,
    setIsProfileModalOpen,
    activeCategory,
    setActiveCategory,
    selectedSubcategory,
    setSelectedSubcategory,
    selectCategory,
    searchQuery,
    setSearchQuery,
    selectedProduct,
    setSelectedProduct,
    isCartOpen,
    setIsCartOpen,
    isCheckoutOpen,
    setIsCheckoutOpen,
    isRxModalOpen,
    setIsRxModalOpen,
    isLogoManagerOpen,
    setIsLogoManagerOpen,
    isOrderTrackerOpen,
    setIsOrderTrackerOpen,
    isChatOpen,
    setIsChatOpen,
    currentOrder,
    setCurrentOrder,
    uploadedPrescription,
    setUploadedPrescription,
    updateProductImage
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

const useStore = () => useContext(StoreContext);

// --- NAVIGATION BAR ---
function Navbar() {
  const { 
    products,
    cart, 
    wishlist, 
    setIsWishlistOpen,
    currentUser,
    setIsAuthModalOpen,
    setAuthTab,
    setIsProfileModalOpen,
    searchQuery, 
    setSearchQuery, 
    setSelectedProduct,
    setIsCartOpen, 
    setIsLogoManagerOpen, 
    setIsRxModalOpen,
    customLogo 
  } = useStore();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const totalCartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Search across ALL categories regardless of active tab
  const matchingSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return products.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.subcategory.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      (p.specs && p.specs.some(s => s.toLowerCase().includes(q)))
    );
  }, [products, searchQuery]);

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.trim()) {
      setIsDropdownOpen(true);
      // Auto-scroll down to catalog section when typing
      const el = document.getElementById('catalog');
      if (el) {
        const yOffset = -90;
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    } else {
      setIsDropdownOpen(false);
    }
  };

  const handleSelectSearchItem = (product) => {
    setSelectedProduct(product);
    setIsDropdownOpen(false);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setIsDropdownOpen(false);
    const el = document.getElementById('catalog');
    if (el) {
      const yOffset = -90;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 glass-nav shadow-sm transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo & Name */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            {customLogo ? (
              <img src={customLogo} alt="BAWAA MEDICAL" className="h-12 w-auto object-contain rounded-lg border border-teal-200 shadow-sm" />
            ) : (
              <img src="./logo.jpg" alt="BAWAA MEDICAL Logo" className="h-12 w-12 object-cover rounded-xl border border-teal-200 shadow-md" onError={(e) => {
                e.target.style.display = 'none';
              }} />
            )}
            <div>
              <span className="font-heading font-extrabold text-2xl tracking-tight bg-gradient-to-r from-teal-900 via-teal-700 to-emerald-600 bg-clip-text text-transparent block">
                BAWAA MEDICAL
              </span>
              <span className="text-[10px] font-semibold tracking-widest uppercase text-teal-600 block -mt-1">
                Surgical & Pet Care Healthcare
              </span>
            </div>
          </div>

          {/* Live Search Bar (Desktop) */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8 relative">
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                type="text"
                placeholder="Search Air Bed, Walker, Pet Toys, Leash, Pet Medicines..."
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={() => { if (searchQuery.trim()) setIsDropdownOpen(true); }}
                className="w-full pl-10 pr-9 py-2.5 bg-slate-100/90 border border-slate-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white transition-all shadow-xs"
              />
              <button type="submit" className="absolute left-3.5 top-3.5 text-slate-400 hover:text-teal-600">
                <i data-lucide="search" className="w-4 h-4"></i>
              </button>
              {searchQuery && (
                <button 
                  type="button"
                  onClick={() => { setSearchQuery(''); setIsDropdownOpen(false); }} 
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 p-0.5 rounded-full hover:bg-slate-200 cursor-pointer"
                >
                  <i data-lucide="x" className="w-4 h-4"></i>
                </button>
              )}
            </form>

            {/* Instant Search Dropdown Popover */}
            {isDropdownOpen && searchQuery.trim().length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-fade-in max-h-96 flex flex-col">
                <div className="p-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold">Searching across all categories...</span>
                  <span className="font-bold text-teal-700">{matchingSearchResults.length} result(s)</span>
                </div>

                <div className="overflow-y-auto divide-y divide-slate-100 flex-1">
                  {matchingSearchResults.length === 0 ? (
                    <div className="p-6 text-center text-slate-500 space-y-1">
                      <div className="text-xs font-bold text-slate-700">No Product Found for "{searchQuery}"</div>
                      <div className="text-[11px]">Press Enter to view catalog search screen</div>
                    </div>
                  ) : (
                    matchingSearchResults.slice(0, 5).map((item) => (
                      <div 
                        key={item.id}
                        onClick={() => handleSelectSearchItem(item)}
                        className="p-3 hover:bg-teal-50/60 cursor-pointer transition flex items-center gap-3 group"
                      >
                        <img src={item.image} alt={item.name} className="w-10 h-10 object-cover rounded-lg bg-slate-100 border border-slate-200 shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-bold text-slate-900 line-clamp-1 group-hover:text-teal-700">{item.name}</div>
                          <div className="text-[10px] text-teal-600 font-semibold">{item.category} &bull; {item.subcategory}</div>
                        </div>
                        <div className="text-xs font-extrabold text-slate-900">${item.price.toFixed(2)}</div>
                      </div>
                    ))
                  )}
                </div>

                {matchingSearchResults.length > 5 && (
                  <div 
                    onClick={() => {
                      setIsDropdownOpen(false);
                      document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="p-2.5 bg-teal-50 hover:bg-teal-100 text-teal-800 text-center text-xs font-bold cursor-pointer border-t border-teal-100"
                  >
                    View all {matchingSearchResults.length} matching products &rarr;
                  </div>
                )}
              </div>
            )}
          </div>

            {/* Customer Account / Sign In Trigger */}
            {currentUser ? (
              <button 
                onClick={() => setIsProfileModalOpen(true)}
                className="flex items-center space-x-2 px-3 py-1.5 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-full transition cursor-pointer"
                title="View Customer Profile & Orders"
              >
                <div className="w-6 h-6 rounded-full bg-teal-700 text-white font-extrabold flex items-center justify-center text-[10px] shadow-xs">
                  {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="hidden sm:inline text-xs font-bold text-teal-900 max-w-[90px] truncate">{currentUser.name}</span>
              </button>
            ) : (
              <button
                onClick={() => { setAuthTab('login'); setIsAuthModalOpen(true); }}
                className="flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold text-teal-900 bg-slate-100 hover:bg-teal-50 border border-slate-200 rounded-lg transition cursor-pointer"
                title="Sign In or Create Account"
              >
                <i data-lucide="user" className="w-4 h-4 text-teal-600"></i>
                <span className="hidden sm:inline">Sign In</span>
              </button>
            )}

            {/* Custom Logo & Asset Manager Trigger */}
            <button 
              onClick={() => setIsLogoManagerOpen(true)}
              className="flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100 transition cursor-pointer"
              title="Add Your Logo & Custom Images"
            >
              <i data-lucide="image" className="w-4 h-4 text-teal-600"></i>
              <span className="hidden lg:inline">Add Logo & Media</span>
            </button>

            {/* Rx Upload Modal Button */}
            <button
              onClick={() => setIsRxModalOpen(true)}
              className="hidden sm:flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition cursor-pointer"
              title="Upload Prescription"
            >
              <i data-lucide="file-text" className="w-4 h-4 text-indigo-600"></i>
              <span>Rx Upload</span>
            </button>

            {/* Wishlist Button */}
            <div className="relative">
              <button 
                onClick={() => setIsWishlistOpen(true)}
                className="p-2.5 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-full transition relative cursor-pointer"
                title="View Saved Wishlist"
              >
                <i data-lucide="heart" className={`w-5 h-5 ${wishlist.length > 0 ? 'text-rose-500 fill-rose-500' : ''}`}></i>
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                    {wishlist.length}
                  </span>
                )}
              </button>
            </div>

            {/* Cart Drawer Trigger */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center space-x-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-medium text-sm rounded-full shadow-md hover:shadow-lg transition-all transform active:scale-95 cursor-pointer"
            >
              <i data-lucide="shopping-bag" className="w-4 h-4"></i>
              <span className="hidden sm:inline">Cart</span>
              <span className="bg-teal-800 text-teal-100 px-2 py-0.5 rounded-full text-xs font-bold">
                {totalCartCount}
              </span>
            </button>

          </div>

        </div>

        {/* Mobile Search Input */}
        <div className="md:hidden pb-4 px-2">
          <form onSubmit={handleSearchSubmit} className="relative w-full">
            <input
              type="text"
              placeholder="Search all medical & pet products..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full pl-10 pr-9 py-2 bg-slate-100 border border-slate-200 rounded-full text-xs focus:outline-none focus:ring-2 focus:ring-teal-500 focus:bg-white"
            />
            <button type="submit" className="absolute left-3.5 top-2.5 text-slate-400">
              <i data-lucide="search" className="w-4 h-4"></i>
            </button>
            {searchQuery && (
              <button type="button" onClick={() => setSearchQuery('')} className="absolute right-3 top-2.5 text-slate-400">
                <i data-lucide="x" className="w-4 h-4"></i>
              </button>
            )}
          </form>
        </div>

      </div>
    </header>
  );
}

// --- HERO BANNER ---
function HeroBanner() {
  const { selectCategory } = useStore();

  return (
    <section className="relative overflow-hidden hero-gradient py-12 lg:py-16 border-b border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-teal-100/80 border border-teal-200 text-teal-800 text-xs font-bold rounded-full uppercase tracking-wider">
              <i data-lucide="shield-check" className="w-3.5 h-3.5 text-teal-600"></i>
              <span>Official Healthcare & Pet Supplies Provider</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Medical Surgical Equipment <br className="hidden sm:inline" />
              & Premium <span className="bg-gradient-to-r from-amber-600 to-amber-500 bg-clip-text text-transparent">Pet Care Care</span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-normal">
              Explore hospital-grade <strong>Air Beds, Walkers, Walking Sticks, Mackintosh Sheets & Adult Diapers</strong> alongside certified <strong>Pet Medicines, Leashes, Belts & Toys</strong>.
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button 
                onClick={() => selectCategory('Surgical & Medical Care')}
                className="px-6 py-3 bg-teal-700 hover:bg-teal-800 text-white font-semibold text-sm rounded-xl shadow-md hover:shadow-lg transition-all flex items-center space-x-2 cursor-pointer active:scale-95"
              >
                <i data-lucide="cross" className="w-4 h-4"></i>
                <span>Surgical Medical Supplies</span>
              </button>

              <button 
                onClick={() => selectCategory('Pet Accessories')}
                className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm rounded-xl shadow-md hover:shadow-lg transition-all flex items-center space-x-2 cursor-pointer active:scale-95"
              >
                <i data-lucide="dog" className="w-4 h-4"></i>
                <span>Pet Accessories & Toys</span>
              </button>

              <button 
                onClick={() => selectCategory('Pet Medicine')}
                className="px-6 py-3 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 font-semibold text-sm rounded-xl shadow-sm transition-all flex items-center space-x-2 cursor-pointer active:scale-95"
              >
                <i data-lucide="pill" className="w-4 h-4 text-indigo-600"></i>
                <span>Pet Medicine & Health</span>
              </button>
            </div>

            {/* Value Props Bar */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200/80 max-w-xl mx-auto lg:mx-0">
              <div className="flex items-center space-x-2 text-xs font-semibold text-slate-700">
                <i data-lucide="truck" className="w-4 h-4 text-teal-600"></i>
                <span>Express Delivery</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-semibold text-slate-700">
                <i data-lucide="check-circle" className="w-4 h-4 text-teal-600"></i>
                <span>100% Certified Quality</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-semibold text-slate-700">
                <i data-lucide="headphones" className="w-4 h-4 text-teal-600"></i>
                <span>24/7 Care Support</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-2xl overflow-hidden shadow-2xl border border-white/60 bg-white">
              <img 
                src="./hero-banner.jpg" 
                alt="BAWAA MEDICAL Featured Products"
                className="w-full h-72 lg:h-96 object-cover object-center"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <span className="bg-teal-500 text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full w-max mb-2">
                  Featured Healthcare Supply
                </span>
                <h3 className="font-heading text-xl font-bold">Anti-Bedsore Air Bed & Medical Walkers</h3>
                <p className="text-xs text-slate-300 mt-1">In Stock with Express Home Shipping</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// --- CATEGORY BAR & FILTER ---
function CategoryBar() {
  const { activeCategory, selectCategory } = useStore();

  const categories = [
    { name: 'All', label: 'All Products', icon: 'grid' },
    { name: 'Surgical & Medical Care', label: 'Surgical & Medical Care', icon: 'cross' },
    { name: 'Pet Accessories', label: 'Pet Accessories & Toys', icon: 'dog' },
    { name: 'Pet Medicine', label: 'Pet Medicine & Health', icon: 'pill' }
  ];

  return (
    <div className="bg-white border-b border-slate-200 sticky top-20 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3 overflow-x-auto no-scrollbar space-x-2">
          
          <div className="flex items-center space-x-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  onClick={() => selectCategory(cat.name)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center space-x-2 cursor-pointer ${
                    isActive
                      ? 'bg-teal-700 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <i data-lucide={cat.icon} className="w-4 h-4"></i>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

        </div>
      </div>
    </div>
  );
}

// --- PRODUCT CARD ---
function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist, setSelectedProduct } = useStore();
  const isWishlisted = wishlist.some(item => item.id === product.id);

  return (
    <div className="glass-card rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group border border-slate-200/80">
      
      {/* Image & Badge Container */}
      <div className="relative aspect-4/3 overflow-hidden bg-slate-100 cursor-pointer" onClick={() => setSelectedProduct(product)}>
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80';
          }}
        />

        {/* Category Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.badge && (
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs ${
              product.category === 'Surgical & Medical Care' ? 'badge-surgical' :
              product.category === 'Pet Accessories' ? 'badge-pet' : 'badge-rx'
            }`}>
              {product.badge}
            </span>
          )}
          {product.requiresRx && (
            <span className="bg-indigo-600 text-white text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md flex items-center gap-1 shadow-xs">
              <i data-lucide="file-text" className="w-3 h-3"></i> Rx Req
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className={`absolute top-3 right-3 p-2.5 rounded-full shadow-md transition transform active:scale-90 cursor-pointer z-10 ${
            isWishlisted 
              ? 'bg-rose-500 text-white shadow-rose-200 ring-2 ring-rose-300' 
              : 'bg-white/90 text-slate-400 hover:text-rose-500 hover:bg-white'
          }`}
          title={isWishlisted ? "Remove from Wishlist" : "Save to Wishlist"}
        >
          <i data-lucide="heart" className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`}></i>
        </button>
      </div>

      {/* Details */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <span className="text-[11px] font-semibold text-teal-600 uppercase tracking-wider">
            {product.subcategory}
          </span>
          <h3 
            onClick={() => setSelectedProduct(product)}
            className="font-heading font-bold text-slate-900 text-base line-clamp-2 mt-1 hover:text-teal-600 cursor-pointer transition"
          >
            {product.name}
          </h3>

          <p className="text-xs text-slate-500 line-clamp-2 mt-1 font-normal">
            {product.description}
          </p>
        </div>

        {/* Rating & Pricing */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-1 text-xs text-amber-500 font-bold">
              <i data-lucide="star" className="w-3.5 h-3.5 fill-current"></i>
              <span>{product.rating}</span>
              <span className="text-slate-400 font-normal">({product.reviews})</span>
            </div>
            <div className="font-heading font-extrabold text-slate-900 text-lg">
              ${product.price.toFixed(2)}
            </div>
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold rounded-xl shadow-xs hover:shadow-md transition active:scale-95 flex items-center space-x-1.5"
          >
            <i data-lucide="plus" className="w-3.5 h-3.5"></i>
            <span>Add</span>
          </button>
        </div>

      </div>

    </div>
  );
}

// --- PRODUCT GRID ---
function ProductGrid() {
  const { 
    products, 
    activeCategory, 
    selectedSubcategory, 
    setSelectedSubcategory, 
    searchQuery, 
    setSearchQuery 
  } = useStore();

  // Get available subcategories for the active category
  const availableSubcategories = useMemo(() => {
    const relevant = activeCategory === 'All' 
      ? products 
      : products.filter(p => p.category === activeCategory);
    const subcats = Array.from(new Set(relevant.map(p => p.subcategory)));
    return ['All', ...subcats];
  }, [products, activeCategory]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter(p => {
      const matchesSearch = !q || 
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.specs && p.specs.some(s => s.toLowerCase().includes(q)));

      // When searching, match across ALL categories automatically
      if (q) {
        return matchesSearch;
      }

      const matchesCat = activeCategory === 'All' || p.category === activeCategory;
      const matchesSubcat = selectedSubcategory === 'All' || p.subcategory === selectedSubcategory;
      return matchesCat && matchesSubcat;
    });
  }, [products, activeCategory, selectedSubcategory, searchQuery]);

  return (
    <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 scroll-mt-24">
      
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-teal-50 border border-teal-200 text-teal-700 text-xs font-bold rounded-full mb-2">
            <span>{searchQuery ? 'Live Global Search' : 'Official Verified Catalog'}</span>
          </div>
          
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-900">
            {searchQuery ? `Search Results for "${searchQuery}"` : (activeCategory === 'All' ? 'Complete Medical & Pet Catalog' : activeCategory)}
          </h2>
          
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {searchQuery 
              ? `Found ${filteredProducts.length} product(s) matching "${searchQuery}" across all categories`
              : `Showing ${filteredProducts.length} items verified for patient & pet care`
            }
          </p>
        </div>

        {/* Subcategory Pills (when not searching) */}
        {!searchQuery && availableSubcategories.length > 1 && (
          <div className="flex items-center flex-wrap gap-2">
            {availableSubcategories.map(subcat => {
              const isActive = selectedSubcategory === subcat;
              return (
                <button
                  key={subcat}
                  onClick={() => setSelectedSubcategory(subcat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {subcat}
                </button>
              );
            })}
          </div>
        )}

        {/* Clear Search Pill when searching */}
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="px-4 py-2 bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 cursor-pointer w-max"
          >
            <i data-lucide="x" className="w-4 h-4"></i>
            <span>Clear Search ({searchQuery})</span>
          </button>
        )}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 max-w-lg mx-auto shadow-sm space-y-4">
          <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto border border-rose-100 shadow-xs">
            <i data-lucide="search-x" className="w-8 h-8"></i>
          </div>
          <div>
            <h3 className="font-heading text-xl font-extrabold text-slate-900">No Product Found</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
              We couldn't find any medical supplies or pet products matching <strong className="text-slate-800 font-bold">"{searchQuery}"</strong> across our catalog.
            </p>
          </div>
          
          <div className="pt-2">
            <button
              onClick={() => setSearchQuery('')}
              className="px-6 py-3 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-md transition transform active:scale-95 cursor-pointer"
            >
              Clear Search & Show All Products
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

    </section>
  );
}

// --- PRODUCT DETAIL MODAL ---
function ProductModal() {
  const { selectedProduct, setSelectedProduct, addToCart, setIsRxModalOpen } = useStore();
  const [qty, setQty] = useState(1);

  if (!selectedProduct) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden relative max-h-[90vh] flex flex-col">
        
        {/* Close Button */}
        <button 
          onClick={() => setSelectedProduct(null)}
          className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 z-10 transition"
        >
          <i data-lucide="x" className="w-5 h-5"></i>
        </button>

        <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-2xl overflow-hidden bg-slate-100 aspect-square">
              <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-full object-cover" />
            </div>

            <div className="space-y-3 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-teal-600 uppercase tracking-wider">
                  {selectedProduct.category} &bull; {selectedProduct.subcategory}
                </span>
                <h2 className="font-heading font-extrabold text-xl text-slate-900 mt-1">
                  {selectedProduct.name}
                </h2>
                <div className="flex items-center space-x-2 text-xs text-amber-500 font-bold mt-2">
                  <i data-lucide="star" className="w-4 h-4 fill-current"></i>
                  <span>{selectedProduct.rating} ({selectedProduct.reviews} customer reviews)</span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="text-xs text-slate-400 font-medium">Price</div>
                <div className="font-heading text-3xl font-extrabold text-slate-900">
                  ${selectedProduct.price.toFixed(2)}
                </div>
              </div>

              {/* Quantity Selector & Add to Cart */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <div className="flex items-center space-x-3">
                  <span className="text-xs font-semibold text-slate-600">Quantity:</span>
                  <div className="flex items-center border border-slate-200 rounded-lg">
                    <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-1 text-slate-600 hover:bg-slate-100 font-bold">-</button>
                    <span className="px-3 py-1 font-bold text-sm text-slate-800">{qty}</span>
                    <button onClick={() => setQty(qty + 1)} className="px-3 py-1 text-slate-600 hover:bg-slate-100 font-bold">+</button>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      addToCart(selectedProduct, qty);
                      setSelectedProduct(null);
                    }}
                    className="flex-1 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm rounded-xl shadow-md transition"
                  >
                    Add ${ (selectedProduct.price * qty).toFixed(2) } To Cart
                  </button>

                  {selectedProduct.requiresRx && (
                    <button
                      onClick={() => {
                        setSelectedProduct(null);
                        setIsRxModalOpen(true);
                      }}
                      className="px-4 py-3 bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold text-xs rounded-xl hover:bg-indigo-100 transition"
                      title="Upload Prescription for this Item"
                    >
                      <i data-lucide="file-text" className="w-4 h-4"></i>
                    </button>
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* Description & Specifications */}
          <div className="space-y-4 pt-4 border-t border-slate-200">
            <div>
              <h4 className="font-heading font-bold text-sm text-slate-900 mb-1">Product Description</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{selectedProduct.description}</p>
            </div>

            {selectedProduct.specs && (
              <div>
                <h4 className="font-heading font-bold text-sm text-slate-900 mb-2">Specifications & Details</h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                  {selectedProduct.specs.map((spec, idx) => (
                    <li key={idx} className="flex items-center space-x-2 bg-slate-50 p-2 rounded-lg border border-slate-100">
                      <i data-lucide="check" className="w-3.5 h-3.5 text-teal-600 flex-shrink-0"></i>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}

// --- LOGO & MEDIA CUSTOMIZATION MANAGER ---
function LogoManagerModal() {
  const { 
    isLogoManagerOpen, 
    setIsLogoManagerOpen, 
    customLogo, 
    setCustomLogo,
    products,
    updateProductImage 
  } = useStore();

  const [tempLogoUrl, setTempLogoUrl] = useState('');
  const [selectedProdId, setSelectedProdId] = useState(products[0]?.id || '');
  const [customProdImgUrl, setCustomProdImgUrl] = useState('');

  if (!isLogoManagerOpen) return null;

  const handleLogoFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomLogo(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProductImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && selectedProdId) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateProductImage(selectedProdId, reader.result);
        alert('Product image updated successfully!');
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-6 sm:p-8 relative">
        
        <button onClick={() => setIsLogoManagerOpen(false)} className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full text-slate-500 hover:text-slate-800">
          <i data-lucide="x" className="w-5 h-5"></i>
        </button>

        <div className="flex items-center space-x-3 mb-6">
          <div className="p-3 bg-teal-50 text-teal-700 rounded-2xl border border-teal-100">
            <i data-lucide="image" className="w-6 h-6"></i>
          </div>
          <div>
            <h2 className="font-heading font-extrabold text-xl text-slate-900">Custom Logo & Image Manager</h2>
            <p className="text-xs text-slate-500">Upload your store logo or swap custom product photos</p>
          </div>
        </div>

        <div className="space-y-6 text-sm">
          
          {/* Section 1: Store Logo */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
            <h4 className="font-heading font-bold text-slate-900">1. Update Store Logo</h4>
            
            <div className="flex items-center gap-4">
              {customLogo ? (
                <img src={customLogo} alt="Logo Preview" className="h-14 w-auto object-contain rounded-lg border border-slate-300 p-1 bg-white" />
              ) : (
                <div className="h-12 w-12 rounded-lg bg-teal-600 text-white font-bold flex items-center justify-center text-xl">BM</div>
              )}
              
              <div className="flex-1 space-y-2">
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleLogoFileUpload}
                  className="block w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-teal-700 file:text-white hover:file:bg-teal-800"
                />
                
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Or enter logo Image URL..." 
                    value={tempLogoUrl}
                    onChange={(e) => setTempLogoUrl(e.target.value)}
                    className="flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded-lg"
                  />
                  <button 
                    onClick={() => {
                      if (tempLogoUrl) setCustomLogo(tempLogoUrl);
                    }}
                    className="px-3 py-1.5 bg-slate-800 text-white text-xs font-semibold rounded-lg"
                  >
                    Apply URL
                  </button>
                </div>
              </div>
            </div>

            {customLogo && (
              <button onClick={() => setCustomLogo(null)} className="text-xs text-rose-600 font-semibold underline">
                Reset to Default Logo
              </button>
            )}
          </div>

          {/* Section 2: Swap Item Image */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3">
            <h4 className="font-heading font-bold text-slate-900">2. Swap Product Photos</h4>
            
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-600">Select Item to Replace Image:</label>
              <select 
                value={selectedProdId} 
                onChange={(e) => setSelectedProdId(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-300 rounded-xl bg-white"
              >
                {products.map(p => (
                  <option key={p.id} value={p.id}>{p.category} - {p.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-600">Upload Image File from Device:</label>
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleProductImageUpload}
                className="block w-full text-xs text-slate-500 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-amber-500 file:text-white hover:file:bg-amber-600"
              />
            </div>

            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Or paste image URL here..." 
                value={customProdImgUrl}
                onChange={(e) => setCustomProdImgUrl(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs border border-slate-300 rounded-lg"
              />
              <button 
                onClick={() => {
                  if (customProdImgUrl && selectedProdId) {
                    updateProductImage(selectedProdId, customProdImgUrl);
                    setCustomProdImgUrl('');
                    alert('Image updated successfully!');
                  }
                }}
                className="px-3 py-1.5 bg-slate-800 text-white text-xs font-semibold rounded-lg"
              >
                Save Photo
              </button>
            </div>
          </div>

          <button 
            onClick={() => setIsLogoManagerOpen(false)}
            className="w-full py-3 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-md"
          >
            Done & Save Changes
          </button>

        </div>

      </div>
    </div>
  );
}

// --- PRESCRIPTION UPLOAD MODAL ---
function PrescriptionUploadModal() {
  const { isRxModalOpen, setIsRxModalOpen, setUploadedPrescription } = useStore();
  const [fileName, setFileName] = useState('');
  const [patientName, setPatientName] = useState('');
  const [doctorName, setDoctorName] = useState('');

  if (!isRxModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setUploadedPrescription({
      fileName: fileName || 'Prescription_Document.pdf',
      patientName: patientName || 'Standard Patient/Pet',
      doctorName: doctorName || 'Dr. Medical Officer',
      date: new Date().toLocaleDateString()
    });
    alert('Prescription successfully uploaded & verified for your order!');
    setIsRxModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-8 relative">
        <button onClick={() => setIsRxModalOpen(false)} className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full text-slate-500">
          <i data-lucide="x" className="w-5 h-5"></i>
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 bg-indigo-50 text-indigo-700 rounded-2xl">
            <i data-lucide="file-text" className="w-6 h-6"></i>
          </div>
          <div>
            <h2 className="font-heading font-extrabold text-xl text-slate-900">Rx Prescription Upload</h2>
            <p className="text-xs text-slate-500">Medical & Veterinary Rx Verification</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">Patient or Pet Name</label>
            <input 
              type="text" 
              placeholder="e.g. Max (Dog) or John Doe" 
              required
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Prescribing Doctor / Vet Name</label>
            <input 
              type="text" 
              placeholder="e.g. Dr. A. Smith, DVM" 
              required
              value={doctorName}
              onChange={(e) => setDoctorName(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Upload Prescription File (PDF/JPG/PNG)</label>
            <input 
              type="file" 
              onChange={(e) => setFileName(e.target.files[0]?.name || '')}
              className="w-full p-2 border border-dashed border-slate-300 rounded-xl bg-slate-50"
            />
          </div>

          <div className="p-3 bg-indigo-50 text-indigo-900 rounded-xl text-[11px] leading-relaxed">
            <i data-lucide="info" className="w-3.5 h-3.5 inline mr-1 text-indigo-600"></i>
            Our certified pharmacist will review your prescription before dispensing medicine or surgical orders.
          </div>

          <button type="submit" className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md">
            Verify & Save Prescription
          </button>
        </form>

      </div>
    </div>
  );
}

// --- SHOPPING CART DRAWER ---
function CartDrawer() {
  const { 
    isCartOpen, 
    setIsCartOpen, 
    cart, 
    updateCartQuantity, 
    removeFromCart, 
    setIsCheckoutOpen,
    uploadedPrescription 
  } = useStore();

  if (!isCartOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 100 ? 0 : 9.99;
  const total = subtotal + shipping;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl animate-slide-in">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center space-x-2">
            <i data-lucide="shopping-bag" className="w-5 h-5 text-teal-600"></i>
            <h2 className="font-heading font-extrabold text-lg text-slate-900">Your Cart</h2>
            <span className="text-xs bg-teal-100 text-teal-800 font-bold px-2 py-0.5 rounded-full">
              {cart.length} items
            </span>
          </div>

          <button onClick={() => setIsCartOpen(false)} className="p-2 text-slate-400 hover:text-slate-700">
            <i data-lucide="x" className="w-5 h-5"></i>
          </button>
        </div>

        {/* Prescription status */}
        {uploadedPrescription && (
          <div className="px-6 py-2 bg-indigo-50 border-b border-indigo-100 flex items-center justify-between text-xs text-indigo-800">
            <span className="flex items-center gap-1 font-medium">
              <i data-lucide="check-circle" className="w-4 h-4 text-indigo-600"></i>
              Rx Uploaded: {uploadedPrescription.patientName}
            </span>
            <span className="text-[10px] font-bold uppercase bg-indigo-200 text-indigo-900 px-1.5 py-0.5 rounded">Verified</span>
          </div>
        )}

        {/* Item List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <i data-lucide="shopping-cart" className="w-12 h-12 text-slate-300 mx-auto"></i>
              <p className="font-heading font-bold text-slate-700">Your shopping cart is empty</p>
              <p className="text-xs text-slate-400">Add medical supplies or pet accessories to proceed.</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex gap-4 p-3 bg-slate-50 rounded-2xl border border-slate-200">
                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-xl bg-white border" />
                
                <div className="flex-1 space-y-1">
                  <h4 className="font-heading font-bold text-xs text-slate-900 line-clamp-1">{item.name}</h4>
                  <div className="text-xs font-extrabold text-teal-700">${item.price.toFixed(2)}</div>
                  
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center border border-slate-300 bg-white rounded-lg text-xs">
                      <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="px-2 py-0.5 text-slate-600 font-bold">-</button>
                      <span className="px-2 py-0.5 font-bold text-slate-800">{item.quantity}</span>
                      <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="px-2 py-0.5 text-slate-600 font-bold">+</button>
                    </div>

                    <button onClick={() => removeFromCart(item.id)} className="text-xs text-rose-500 hover:text-rose-700 font-medium">
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Summary */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="space-y-1.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-bold text-slate-900">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-slate-900 pt-2 border-t border-slate-200">
                <span>Total</span>
                <span className="text-teal-700">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              className="w-full py-3.5 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-sm rounded-2xl shadow-md transition"
            >
              Proceed to Secure Checkout
            </button>
          </div>
        )}

      </div>
    </div>
  );
// --- WISHLIST DRAWER MODAL ---
function WishlistDrawer() {
  const { 
    isWishlistOpen, 
    setIsWishlistOpen, 
    wishlist, 
    toggleWishlist, 
    addToCart,
    setSelectedProduct 
  } = useStore();

  if (!isWishlistOpen) return null;

  const handleAddAllToCart = () => {
    wishlist.forEach(item => addToCart(item, 1));
    alert(`Successfully added all ${wishlist.length} saved wishlist item(s) to your Cart!`);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl animate-slide-in">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-rose-50/60">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-rose-500 text-white rounded-xl shadow-xs">
              <i data-lucide="heart" className="w-5 h-5 fill-current"></i>
            </div>
            <div>
              <h2 className="font-heading font-extrabold text-lg text-slate-900">Your Saved Wishlist</h2>
              <p className="text-xs text-slate-500">{wishlist.length} item(s) saved for later</p>
            </div>
          </div>

          <button onClick={() => setIsWishlistOpen(false)} className="p-2 text-slate-400 hover:text-slate-700 cursor-pointer">
            <i data-lucide="x" className="w-5 h-5"></i>
          </button>
        </div>

        {/* Wishlist Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {wishlist.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 bg-rose-50 text-rose-400 rounded-full flex items-center justify-center mx-auto border border-rose-100">
                <i data-lucide="heart" className="w-8 h-8"></i>
              </div>
              <div>
                <h3 className="font-heading font-bold text-slate-800 text-base">Your Wishlist is Empty</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                  Browse our surgical supplies, patient care equipment, or pet products and click the heart icon on any item to save it here.
                </p>
              </div>
              <button
                onClick={() => {
                  setIsWishlistOpen(false);
                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-xl shadow-md cursor-pointer transition"
              >
                Explore Products Catalog
              </button>
            </div>
          ) : (
            wishlist.map(product => (
              <div key={product.id} className="flex gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 relative group hover:border-rose-200 transition">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  onClick={() => { setIsWishlistOpen(false); setSelectedProduct(product); }}
                  className="w-20 h-20 object-cover rounded-xl bg-white border border-slate-200 cursor-pointer shrink-0" 
                />
                
                <div className="flex-1 space-y-1.5 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-teal-600 uppercase tracking-wider">{product.subcategory}</span>
                    <button 
                      onClick={() => toggleWishlist(product)} 
                      className="text-xs text-rose-500 hover:text-rose-700 font-semibold flex items-center gap-1 cursor-pointer"
                      title="Remove from wishlist"
                    >
                      <i data-lucide="trash-2" className="w-3.5 h-3.5"></i>
                      <span>Remove</span>
                    </button>
                  </div>

                  <h4 
                    onClick={() => { setIsWishlistOpen(false); setSelectedProduct(product); }}
                    className="font-heading font-bold text-xs text-slate-900 line-clamp-2 hover:text-teal-700 cursor-pointer"
                  >
                    {product.name}
                  </h4>

                  <div className="flex items-center justify-between pt-1">
                    <div className="font-heading font-extrabold text-sm text-slate-900">${product.price.toFixed(2)}</div>
                    
                    <button
                      onClick={() => {
                        addToCart(product, 1);
                        alert(`Added ${product.name} to your Cart!`);
                      }}
                      className="px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold rounded-lg shadow-xs transition cursor-pointer flex items-center gap-1"
                    >
                      <i data-lucide="shopping-bag" className="w-3.5 h-3.5"></i>
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Actions */}
        {wishlist.length > 0 && (
          <div className="p-6 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="flex justify-between items-center text-xs text-slate-600 font-semibold">
              <span>Total Saved Items</span>
              <span className="text-slate-900 font-bold">{wishlist.length} item(s)</span>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleAddAllToCart}
                className="flex-1 py-3 bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-xs rounded-xl shadow-md transition cursor-pointer flex items-center justify-center gap-2"
              >
                <i data-lucide="shopping-bag" className="w-4 h-4"></i>
                <span>Move All to Cart</span>
              </button>

              <button
                onClick={() => {
                  if (confirm('Are you sure you want to clear your entire wishlist?')) {
                    wishlist.forEach(item => toggleWishlist(item));
                  }
                }}
                className="px-4 py-3 bg-rose-50 text-rose-600 hover:bg-rose-100 font-bold text-xs rounded-xl border border-rose-200 transition cursor-pointer"
              >
                Clear All
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

// --- LOGIN & SIGN UP SYSTEM MODAL ---
function AuthModal() {
  const { 
    isAuthModalOpen, 
    setIsAuthModalOpen, 
    authTab, 
    setAuthTab, 
    loginUser, 
    signupUser 
  } = useStore();

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPass, setSignupConfirmPass] = useState('');

  if (!isAuthModalOpen) return null;

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    const res = loginUser(loginEmail, loginPassword);
    if (!res.success) {
      setErrorMsg(res.message);
    } else {
      setLoginEmail('');
      setLoginPassword('');
    }
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');
    if (signupPassword !== signupConfirmPass) {
      setErrorMsg('Passwords do not match. Please re-enter your password.');
      return;
    }
    const res = signupUser({
      name: signupName,
      email: signupEmail,
      phone: signupPhone,
      password: signupPassword
    });
    if (!res.success) {
      setErrorMsg(res.message);
    } else {
      setSignupName('');
      setSignupEmail('');
      setSignupPhone('');
      setSignupPassword('');
      setSignupConfirmPass('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-8 relative overflow-hidden border border-slate-100">
        
        {/* Close Button */}
        <button onClick={() => setIsAuthModalOpen(false)} className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full text-slate-400 hover:text-slate-700 cursor-pointer transition">
          <i data-lucide="x" className="w-5 h-5"></i>
        </button>

        {/* Brand Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-2 border border-teal-100 shadow-xs">
            <i data-lucide="user-check" className="w-6 h-6"></i>
          </div>
          <h2 className="font-heading font-extrabold text-2xl text-slate-900">BAWAA MEDICAL</h2>
          <p className="text-xs text-slate-500 mt-0.5">Healthcare & Pet Care Customer Portal</p>
        </div>

        {/* Tab Selector */}
        <div className="flex bg-slate-100 p-1 rounded-xl mb-6">
          <button 
            onClick={() => { setAuthTab('login'); setErrorMsg(''); }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
              authTab === 'login' ? 'bg-white text-teal-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Sign In
          </button>
          <button 
            onClick={() => { setAuthTab('signup'); setErrorMsg(''); }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
              authTab === 'signup' ? 'bg-white text-teal-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Register Account
          </button>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="mb-4 p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl font-medium flex items-center gap-2">
            <i data-lucide="alert-circle" className="w-4 h-4 shrink-0 text-rose-500"></i>
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Login Form */}
        {authTab === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Email Address</label>
              <input 
                type="email" 
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="e.g. sarah@example.com" 
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Password</label>
              <input 
                type="password" 
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Enter password (demo: password123)" 
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>

            <div className="pt-2">
              <button 
                type="submit" 
                className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs rounded-xl shadow-md transition cursor-pointer"
              >
                Sign In to BAWAA MEDICAL
              </button>
            </div>

            <div className="text-center pt-2 text-slate-500">
              <p>Demo Account: <strong className="text-teal-700">sarah@example.com</strong> / <strong className="text-teal-700">password123</strong></p>
            </div>
          </form>
        ) : (
          /* Sign Up Form */
          <form onSubmit={handleSignupSubmit} className="space-y-3 text-xs">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Full Name</label>
              <input 
                type="text" 
                required
                value={signupName}
                onChange={(e) => setSignupName(e.target.value)}
                placeholder="e.g. Dr. Robert Vance" 
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Email Address</label>
              <input 
                type="email" 
                required
                value={signupEmail}
                onChange={(e) => setSignupEmail(e.target.value)}
                placeholder="e.g. robert@example.com" 
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Phone Number</label>
              <input 
                type="tel" 
                required
                value={signupPhone}
                onChange={(e) => setSignupPhone(e.target.value)}
                placeholder="e.g. +1 (555) 987-6543" 
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Password</label>
                <input 
                  type="password" 
                  required
                  value={signupPassword}
                  onChange={(e) => setSignupPassword(e.target.value)}
                  placeholder="Password" 
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Confirm</label>
                <input 
                  type="password" 
                  required
                  value={signupConfirmPass}
                  onChange={(e) => setSignupConfirmPass(e.target.value)}
                  placeholder="Confirm" 
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>
            </div>

            <div className="pt-2">
              <button 
                type="submit" 
                className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-xs rounded-xl shadow-md transition cursor-pointer"
              >
                Create BAWAA Account
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}

// --- CUSTOMER PROFILE MODAL ---
function UserProfileModal() {
  const { 
    isProfileModalOpen, 
    setIsProfileModalOpen, 
    currentUser, 
    logoutUser, 
    updateProfile,
    wishlist,
    cart,
    currentOrder,
    uploadedPrescription 
  } = useStore();

  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editPassword, setEditPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (currentUser) {
      setEditName(currentUser.name || '');
      setEditEmail(currentUser.email || '');
      setEditPhone(currentUser.phone || '');
      setEditPassword(currentUser.password || '');
    }
  }, [currentUser, isProfileModalOpen]);

  if (!isProfileModalOpen || !currentUser) return null;

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      name: editName,
      email: editEmail,
      phone: editPhone,
      password: editPassword
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white w-full max-w-lg h-full flex flex-col shadow-2xl animate-slide-in">
        
        {/* Header */}
        <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-teal-800 text-white">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white font-black flex items-center justify-center text-xl shadow-md border border-teal-500">
              {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <h2 className="font-heading font-extrabold text-lg leading-tight">{currentUser.name}</h2>
              <p className="text-xs text-teal-200">{currentUser.email}</p>
            </div>
          </div>

          <button onClick={() => setIsProfileModalOpen(false)} className="p-2 text-teal-200 hover:text-white cursor-pointer">
            <i data-lucide="x" className="w-5 h-5"></i>
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Quick Account Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 bg-teal-50 border border-teal-100 rounded-2xl text-center">
              <div className="text-xs text-teal-600 font-semibold">Saved Items</div>
              <div className="font-heading font-extrabold text-xl text-teal-900">{wishlist.length}</div>
            </div>
            <div className="p-3 bg-amber-50 border border-amber-100 rounded-2xl text-center">
              <div className="text-xs text-amber-600 font-semibold">Cart Items</div>
              <div className="font-heading font-extrabold text-xl text-amber-900">{cart.reduce((a, i) => a + i.quantity, 0)}</div>
            </div>
            <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-2xl text-center">
              <div className="text-xs text-indigo-600 font-semibold">Rx Verified</div>
              <div className="font-heading font-extrabold text-xl text-indigo-900">{uploadedPrescription ? '1' : '0'}</div>
            </div>
          </div>

          {/* Editable Customer Profile Form */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-slate-900 text-sm flex items-center gap-2">
                <i data-lucide="user" className="w-4 h-4 text-teal-600"></i>
                <span>Customer Profile Details</span>
              </h3>
              <span className="text-[10px] text-slate-400 font-semibold">Joined {currentUser.joinedDate || 'Recently'}</span>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-600 block mb-1">Full Name</label>
                <input 
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-medium focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-600 block mb-1">Email Address</label>
                <input 
                  type="email"
                  required
                  value={editEmail}
                  onChange={(e) => setEditEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-medium focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-600 block mb-1">Phone Number</label>
                <input 
                  type="tel"
                  required
                  value={editPhone}
                  onChange={(e) => setEditPhone(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-medium focus:ring-2 focus:ring-teal-500 outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-600 block mb-1">Password</label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"}
                    required
                    value={editPassword}
                    onChange={(e) => setEditPassword(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-xl font-medium focus:ring-2 focus:ring-teal-500 outline-none pr-9"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)} 
                    className="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600"
                  >
                    <i data-lucide={showPassword ? "eye-off" : "eye"} className="w-4 h-4"></i>
                  </button>
                </div>
              </div>

              <div className="pt-1">
                <button 
                  type="submit"
                  className="w-full py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-xs transition cursor-pointer"
                >
                  Save Profile Changes
                </button>
              </div>
            </form>
          </div>

          {/* Orders History Summary */}
          <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3">
            <h3 className="font-heading font-bold text-slate-900 text-sm flex items-center gap-2">
              <i data-lucide="package" className="w-4 h-4 text-teal-600"></i>
              <span>Recent Orders</span>
            </h3>

            {currentOrder ? (
              <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="font-extrabold text-teal-800">{currentOrder.orderId}</span>
                  <span className="bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded text-[10px]">{currentOrder.status}</span>
                </div>
                <div className="text-slate-500 text-[11px]">{currentOrder.items.length} item(s) &bull; ${currentOrder.total.toFixed(2)}</div>
              </div>
            ) : (
              <div className="text-center py-6 text-slate-400 text-xs">
                No previous orders placed yet.
              </div>
            )}
          </div>

        </div>

        {/* Footer Logout Action */}
        <div className="p-6 border-t border-slate-200 bg-slate-50">
          <button
            onClick={() => {
              if (confirm('Are you sure you want to log out of BAWAA MEDICAL?')) {
                logoutUser();
              }
            }}
            className="w-full py-3 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs rounded-xl border border-rose-200 transition cursor-pointer flex items-center justify-center gap-2"
          >
            <i data-lucide="log-out" className="w-4 h-4 text-rose-500"></i>
            <span>Log Out Account</span>
          </button>
        </div>

      </div>
    </div>
  );
}

// --- CHECKOUT & ORDER TRACKER MODAL ---
function CheckoutModal() {
  const { 
    isCheckoutOpen, 
    setIsCheckoutOpen, 
    cart, 
    setCurrentOrder, 
    setIsOrderTrackerOpen 
  } = useStore();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    paymentMethod: 'card'
  });

  if (!isCheckoutOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const total = subtotal > 100 ? subtotal : subtotal + 9.99;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const orderObj = {
      orderId: 'BM-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString(),
      items: cart,
      total: total,
      customer: formData,
      status: 'Order Confirmed'
    };

    setCurrentOrder(orderObj);
    setIsCheckoutOpen(false);
    setIsOrderTrackerOpen(true);

    if (window.confetti) {
      window.confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto">
        <button onClick={() => setIsCheckoutOpen(false)} className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full text-slate-500">
          <i data-lucide="x" className="w-5 h-5"></i>
        </button>

        <h2 className="font-heading font-extrabold text-xl text-slate-900 mb-4">Checkout & Delivery Details</h2>

        <form onSubmit={handlePlaceOrder} className="space-y-4 text-xs">
          <div>
            <label className="font-semibold text-slate-700 block mb-1">Full Name</label>
            <input 
              type="text" 
              required
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="e.g. Sarah Jenkins" 
              className="w-full px-3 py-2 border border-slate-300 rounded-xl"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Email Address</label>
            <input 
              type="email" 
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="sarah@example.com" 
              className="w-full px-3 py-2 border border-slate-300 rounded-xl"
            />
          </div>

          <div>
            <label className="font-semibold text-slate-700 block mb-1">Delivery Address</label>
            <input 
              type="text" 
              required
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              placeholder="Street address, apartment, suite" 
              className="w-full px-3 py-2 border border-slate-300 rounded-xl"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">City</label>
              <input 
                type="text" 
                required
                value={formData.city}
                onChange={(e) => setFormData({...formData, city: e.target.value})}
                placeholder="City" 
                className="w-full px-3 py-2 border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Payment Method</label>
              <select 
                value={formData.paymentMethod}
                onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl bg-white"
              >
                <option value="card">Credit / Debit Card</option>
                <option value="upi">UPI / Online Transfer</option>
                <option value="cod">Cash on Delivery (COD)</option>
              </select>
            </div>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1 mt-4">
            <div className="flex justify-between font-bold text-slate-900 text-sm">
              <span>Total Payable</span>
              <span className="text-teal-700">${total.toFixed(2)}</span>
            </div>
          </div>

          <button type="submit" className="w-full py-3.5 bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-sm rounded-xl shadow-md">
            Confirm & Pay Order
          </button>
        </form>

      </div>
    </div>
  );
}

// --- ORDER TRACKER MODAL ---
function OrderTrackerModal() {
  const { isOrderTrackerOpen, setIsOrderTrackerOpen, currentOrder, customLogo } = useStore();

  if (!isOrderTrackerOpen || !currentOrder) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 sm:p-8 relative">
        
        <button onClick={() => setIsOrderTrackerOpen(false)} className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full text-slate-500">
          <i data-lucide="x" className="w-5 h-5"></i>
        </button>

        <div className="text-center space-y-2 mb-6">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <i data-lucide="check-circle-2" className="w-7 h-7"></i>
          </div>
          <h2 className="font-heading font-extrabold text-2xl text-slate-900">Order Placed Successfully!</h2>
          <p className="text-xs text-slate-500">Order Reference ID: <strong className="text-teal-700">{currentOrder.orderId}</strong></p>
        </div>

        {/* Live Timeline Tracker */}
        <div className="space-y-4 mb-6 bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-slate-500">Live Delivery Timeline</h4>
          
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-xs font-bold">1</div>
              <div>
                <div className="text-xs font-bold text-slate-900">Order Confirmed</div>
                <div className="text-[10px] text-slate-500">Payment received and medical item checklist verified</div>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-6 h-6 rounded-full bg-teal-500 text-white flex items-center justify-center text-xs font-bold">2</div>
              <div>
                <div className="text-xs font-bold text-slate-900">Medical Packaging & Quality Check</div>
                <div className="text-[10px] text-slate-500">Disinfecting air bed & checking pet items</div>
              </div>
            </div>

            <div className="flex items-start space-x-3 opacity-60">
              <div className="w-6 h-6 rounded-full bg-slate-300 text-slate-600 flex items-center justify-center text-xs font-bold">3</div>
              <div>
                <div className="text-xs font-semibold text-slate-700">Out for Courier Dispatch</div>
                <div className="text-[10px] text-slate-400">Estimated Delivery: 1 - 2 Business Days</div>
              </div>
            </div>
          </div>
        </div>

        <button 
          onClick={() => setIsOrderTrackerOpen(false)}
          className="w-full py-3 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-md"
        >
          Return to Shopping
        </button>

      </div>
    </div>
  );
}

// --- BAWAA CARE AI ASSISTANT CHAT ---
function BawaaAIChat() {
  const { isChatOpen, setIsChatOpen } = useStore();
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! I am your BAWAA MEDICAL Assistant. How can I assist you with Surgical Supplies (Air Bed, Walker) or Pet Care items today?' }
  ]);
  const [input, setInput] = useState('');

  if (!isChatOpen) {
    return (
      <button 
        onClick={() => setIsChatOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-4 bg-teal-700 hover:bg-teal-800 text-white rounded-full shadow-2xl flex items-center space-x-2 transition transform hover:scale-105 active:scale-95 cursor-pointer"
      >
        <i data-lucide="bot" className="w-6 h-6"></i>
        <span className="font-heading font-bold text-xs pr-1">Bawaa AI Assistant</span>
      </button>
    );
  }

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');

    setTimeout(() => {
      let botReply = "Thank you for reaching out! Our surgical & pet medical specialists are available 24/7. ";
      const query = userMsg.toLowerCase();

      if (query.includes('air bed') || query.includes('bedsore')) {
        botReply = "The Medical Anti-Bedsore Air Bed includes an electric air pump that inflates and alternates pressure cells every 6-12 minutes to protect patients.";
      } else if (query.includes('walker') || query.includes('stick')) {
        botReply = "Our Walkers and Quad Sticks are height-adjustable aluminum medical grade aids designed for stability and patient mobility.";
      } else if (query.includes('pet') || query.includes('rope') || query.includes('belt') || query.includes('toy')) {
        botReply = "Our Pet Accessories (Toys, Walking Ropes, Neck Belts) are made of non-toxic, heavy-duty materials designed for maximum pet safety!";
      } else if (query.includes('rx') || query.includes('medicine') || query.includes('prescription')) {
        botReply = "For Rx pet medicines, you can use our 'Rx Upload' button at the top header to upload your prescription document before checkout!";
      }

      setMessages(prev => [...prev, { sender: 'bot', text: botReply }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col h-[450px] animate-fade-in">
      
      {/* Header */}
      <div className="p-4 bg-teal-700 text-white flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <i data-lucide="bot" className="w-5 h-5"></i>
          <div>
            <h4 className="font-heading font-bold text-xs">Bawaa AI Medical Assistant</h4>
            <span className="text-[10px] text-teal-200 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span> Online Support
            </span>
          </div>
        </div>
        <button onClick={() => setIsChatOpen(false)} className="text-white hover:text-slate-200">
          <i data-lucide="x" className="w-5 h-5"></i>
        </button>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50 text-xs">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-2xl ${
              m.sender === 'user' ? 'bg-teal-700 text-white rounded-br-none' : 'bg-white border border-slate-200 text-slate-800 shadow-xs rounded-bl-none'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="p-3 border-t border-slate-200 bg-white flex gap-2">
        <input 
          type="text" 
          placeholder="Ask about Air Beds, Walkers, Pet Meds..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
        />
        <button type="submit" className="px-3 py-2 bg-teal-700 text-white rounded-xl text-xs font-bold">
          <i data-lucide="send" className="w-4 h-4"></i>
        </button>
      </form>

    </div>
  );
}

// --- FOOTER ---
function Footer() {
  const { customLogo, selectCategory } = useStore();

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              {customLogo ? (
                <img src={customLogo} alt="BAWAA MEDICAL" className="h-10 w-auto rounded border border-slate-700" />
              ) : (
                <div className="h-10 w-10 rounded-xl bg-teal-600 flex items-center justify-center text-white font-extrabold text-xl">BM</div>
              )}
              <span className="font-heading font-extrabold text-white text-xl">BAWAA MEDICAL</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your premier destination for certified medical surgical supplies, adult patient care, and trusted pet medicine & accessories.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white text-sm mb-3">Surgical & Patient Care</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => selectCategory('Surgical & Medical Care', 'Patient Care Equipment')} className="hover:text-teal-400 text-left transition cursor-pointer">Anti-Bedsore Air Beds</button></li>
              <li><button onClick={() => selectCategory('Surgical & Medical Care', 'Mobility Aids')} className="hover:text-teal-400 text-left transition cursor-pointer">Quad & Single Walking Sticks</button></li>
              <li><button onClick={() => selectCategory('Surgical & Medical Care', 'Mobility Aids')} className="hover:text-teal-400 text-left transition cursor-pointer">Foldable Medical Walkers</button></li>
              <li><button onClick={() => selectCategory('Surgical & Medical Care', 'Hospital Supplies')} className="hover:text-teal-400 text-left transition cursor-pointer">Hospital Mackintosh Rubber Sheets</button></li>
              <li><button onClick={() => selectCategory('Surgical & Medical Care', 'Incontinence Care')} className="hover:text-teal-400 text-left transition cursor-pointer">High-Absorbency Adult Diapers</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white text-sm mb-3">Pet Care & Health</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => selectCategory('Pet Accessories', 'Toys & Enrichment')} className="hover:text-amber-400 text-left transition cursor-pointer">Interactive Pet Toys Set</button></li>
              <li><button onClick={() => selectCategory('Pet Accessories', 'Leashes & Harnesses')} className="hover:text-amber-400 text-left transition cursor-pointer">Reflective Pet Walking Ropes</button></li>
              <li><button onClick={() => selectCategory('Pet Accessories', 'Collars & Belts')} className="hover:text-amber-400 text-left transition cursor-pointer">Padded Pet Neck Belts</button></li>
              <li><button onClick={() => selectCategory('Pet Medicine', 'Flea & Tick Control')} className="hover:text-indigo-400 text-left transition cursor-pointer">Anti-Flea & Tick Spot-On</button></li>
              <li><button onClick={() => selectCategory('Pet Medicine', 'Internal Health')} className="hover:text-indigo-400 text-left transition cursor-pointer">Veterinary Dewormer Chewables</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-white text-sm mb-3">Customer Support</h4>
            <p className="text-xs text-slate-400 mb-2">Have custom inquiries or bulk hospital order requests?</p>
            <div className="text-xs text-teal-400 font-bold">support@bawaamedical.com</div>
            <div className="text-xs text-slate-400 mt-1">Hotline: +1 (800) 555-BAWAA</div>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} BAWAA MEDICAL. All Rights Reserved. Healthcare & Pet Care E-Commerce System.
        </div>

      </div>
    </footer>
  );
}

// --- MAIN APP COMPONENT ---
function App() {
  useEffect(() => {
    if (window.lucide) {
      window.lucide.createIcons();
    }
  });

  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroBanner />
          <CategoryBar />
          <ProductGrid />
        </main>
        <Footer />

        {/* Modals & Overlays */}
        <ProductModal />
        <LogoManagerModal />
        <PrescriptionUploadModal />
        <CartDrawer />
        <WishlistDrawer />
        <AuthModal />
        <UserProfileModal />
        <CheckoutModal />
        <OrderTrackerModal />
        <BawaaAIChat />
      </div>
    </StoreProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
