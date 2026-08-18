export const CATEGORIES = [
  { id: 'all', label: 'All Products', icon: 'LayoutGrid' },
  { id: 'surgical', label: 'Surgical Items', icon: 'Syringe', badge: 'ISO-13485 Certified' },
  { id: 'pet_accessories', label: 'Pet Accessories', icon: 'HeartHandshake', badge: 'Vet Recommended' },
  { id: 'pet_medicine', label: 'Pet Medicines', icon: 'Pill', badge: 'Rx & Vet Approved' }
];

export const PRODUCTS = [
  // --- SURGICAL ITEMS ---
  {
    id: 'surg-001',
    name: 'BAWAA Premium Surgical Nitrile Powder-Free Gloves (Box of 100)',
    category: 'surgical',
    subcategory: 'Surgical Gloves & Disposables',
    price: 299,
    originalPrice: 399,
    rating: 4.9,
    reviewCount: 412,
    inStock: true,
    stockCount: 150,
    rxRequired: false,
    medicalGrade: 'ISO 13485 Class I',
    species: 'human_surgical',
    brand: 'BAWAA Surgical',
    sku: 'BW-GLV-NIT-100',
    batchNumber: 'LOT-2026-GLV-88',
    description: 'Medical-grade, micro-textured powder-free nitrile surgical gloves. Provides tactile sensitivity, tear resistance, and complete barrier protection against pathogens.',
    keyFeatures: [
      '100% Latex-Free & Powder-Free hypoallergenic nitrile',
      'Micro-textured fingertips for non-slip grip in wet/dry procedures',
      'Beaded cuff for easy donning and anti-drip protection',
      'Conforms to EN 455 and ASTM D6319 surgical standards'
    ],
    specs: {
      'Material': 'Medical-Grade Synthetic Nitrile',
      'Size': 'Medium (Sterile Pair Options Available)',
      'Sterilization Method': 'Gamma Irradiated / Sterile Sealed',
      'Manufacturer': 'BAWAA Healthcare Supplies Ltd.',
      'Expiry Date': '2029-12-31'
    },
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'surg-002',
    name: 'BAWAA Titan-Precision Laparoscopic Surgical Instrument Set (12-Piece)',
    category: 'surgical',
    subcategory: 'Surgical Instruments',
    price: 8499,
    originalPrice: 9999,
    rating: 4.9,
    reviewCount: 142,
    inStock: true,
    stockCount: 25,
    rxRequired: false,
    medicalGrade: 'ISO 13485 Class IIa',
    species: 'human_surgical',
    brand: 'BAWAA Surgical',
    sku: 'BW-SURG-LAP-12',
    batchNumber: 'LOT-2026-884A',
    description: 'Medical-grade titanium laparoscopic surgical instrument set designed for minimally invasive general surgery. Includes autoclavable graspers, scissors, needle holders, and specimen retrieval forceps with micro-textured ergonomic grips.',
    keyFeatures: [
      'German Stainless & Titanium Alloy construction',
      '100% Autoclavable up to 134°C (273°F)',
      'Precision ratcheted handle mechanism',
      'Individual laser-etched serial numbers for tracking'
    ],
    specs: {
      'Material': 'Grade 5 Titanium & 440C Stainless Steel',
      'Sterilization Method': 'Autoclave / EO Gas Compatible',
      'Shaft Diameter': '5mm standard',
      'Manufacturer': 'BAWAA Surgical Instruments Pvt Ltd',
      'Expiry Date': 'Indefinite (Autoclavable)'
    },
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'surg-003',
    name: 'BAWAA Clinical Hemostatic Forceps & Scalpel Precision Kit',
    category: 'surgical',
    subcategory: 'Surgical Instruments',
    price: 1890,
    originalPrice: 2200,
    rating: 4.8,
    reviewCount: 98,
    inStock: true,
    stockCount: 40,
    rxRequired: false,
    medicalGrade: 'ISO 13485',
    species: 'all',
    brand: 'BAWAA Medical Tech',
    sku: 'BW-HEMO-KIT-09',
    batchNumber: 'LOT-2026-902B',
    description: 'Complete soft tissue surgical set including Kelly & Mosquito forceps, Mayo scissors, scalpels with #10 and #15 blades, and needle holders. Suitable for human and veterinary surgical procedures.',
    keyFeatures: [
      'High-precision interlocking ratchet grip',
      'Mirror-polished corrosion resistant finish',
      'Sterile stainless tray included',
      'Vet & Human hospital compliant'
    ],
    specs: {
      'Material': 'AISI 420 Stainless Steel',
      'Quantity': '16 Pieces per kit',
      'Packaging': 'Sterile Autoclavable Pouch Case',
      'Manufacturer': 'BAWAA Medical Tech Ltd.'
    },
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'surg-004',
    name: 'BAWAA Sterile Absorbable Suture Pack (Polyglactin 910 - 36 Pack)',
    category: 'surgical',
    subcategory: 'Bandages & Gauze',
    price: 1250,
    originalPrice: 1500,
    rating: 4.7,
    reviewCount: 210,
    inStock: true,
    stockCount: 80,
    rxRequired: true,
    medicalGrade: 'USP Grade Sterile',
    species: 'all',
    brand: 'BAWAA Suture Tech',
    sku: 'BW-SUT-PGL-36',
    batchNumber: 'LOT-2026-611X',
    description: 'Synthetic absorbable braided sutures with reverse cutting needle. Provides predictable tensile strength retention for smooth tissue passage and minimal inflammatory response.',
    keyFeatures: [
      'Predictable absorption timeframe (56 - 70 days)',
      'Pre-attached stainless steel reverse cutting needle',
      'Individual sterile foil blister packaging',
      'High knot security & low memory'
    ],
    specs: {
      'Material': 'Synthetic Absorbable Polyglactin',
      'Size': '3-0 with 19mm 3/8 Circle Needle',
      'Length': '75 cm (30 inches)',
      'Packaging': '36 Sterile Individual Units',
      'Manufacturer': 'BAWAA Suture Tech India'
    },
    image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=800&q=80',
    popular: false
  },
  {
    id: 'surg-005',
    name: 'BAWAA Sterile Gauze Swabs & Medical Tape Combo Roll (Pack of 50)',
    category: 'surgical',
    subcategory: 'Bandages & Gauze',
    price: 349,
    originalPrice: 450,
    rating: 4.8,
    reviewCount: 180,
    inStock: true,
    stockCount: 200,
    rxRequired: false,
    medicalGrade: 'CE Certified Sterile',
    species: 'all',
    brand: 'BAWAA Surgical',
    sku: 'BW-GAUZ-TAPE-50',
    batchNumber: 'LOT-2026-GAZ-11',
    description: 'Highly absorbent 100% cotton gauze pads combined with hypoallergenic surgical microporous paper tape for sterile wound dressing and post-op care.',
    keyFeatures: [
      '100% Pure absorbent cotton gauze (8-ply)',
      'Hypoallergenic breathable medical tape',
      'E-Beam pre-sterilized individual pouches',
      'Non-shredding edge binding design'
    ],
    specs: {
      'Material': '100% Pure Bleached Cotton',
      'Size': '10cm x 10cm Gauze + 1 inch x 5m Tape',
      'Sterile': 'Sterile EO Gas',
      'Manufacturer': 'BAWAA Healthcare Products'
    },
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80',
    popular: false
  },

  // --- PET MEDICINES ---
  {
    id: 'med-001',
    name: 'BAWAA Vet-Joint Ultra Advanced Hip & Joint Chewables (120 Ct)',
    category: 'pet_medicine',
    subcategory: 'Pet Healthcare Products',
    price: 1499,
    originalPrice: 1899,
    rating: 4.9,
    reviewCount: 630,
    inStock: true,
    stockCount: 95,
    rxRequired: false,
    medicalGrade: 'FDA Vet Formulated',
    species: 'dog',
    brand: 'BAWAA VetCare',
    sku: 'BW-VET-JNT-120',
    batchNumber: 'LOT-2026-PET-771',
    description: 'Veterinarian-formulated chewable tablets with Glucosamine HCl, Chondroitin Sulfate, MSM, and Organic Turmeric for active joint lubrication, cartilage repair, and pain relief in dogs.',
    keyFeatures: [
      '1000mg Glucosamine + 400mg Chondroitin per serving',
      'Delicious natural duck flavor dogs love',
      'Improves mobility within 14 days',
      'Made in NASC-compliant GMP facility'
    ],
    activeIngredients: [
      'Glucosamine Hydrochloride (1000mg)',
      'Chondroitin Sulfate (400mg)',
      'MSM (Methylsulfonylmethane) (300mg)',
      'Curcumin Turmeric Extract (150mg)'
    ],
    dosageInfo: {
      'Under 10 kg': '1 Chewable daily',
      '10 - 25 kg': '2 Chewables daily',
      '25 - 40 kg': '3 Chewables daily',
      'Over 40 kg': '4 Chewables daily'
    },
    specs: {
      'Form': 'Soft Chewable Tablet',
      'Flavor': 'Savory Roast Duck',
      'NASC Certified': 'Yes',
      'Count': '120 Chews',
      'Manufacturer': 'BAWAA Vet Pharma',
      'Storage': 'Store below 25°C in a cool dry place'
    },
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'med-002',
    name: 'BAWAA Broad-Spectrum Vet Spectrum-Guard Parasite Protection (3-Dose)',
    category: 'pet_medicine',
    subcategory: 'Veterinary Medicines',
    price: 1850,
    originalPrice: 2200,
    rating: 4.9,
    reviewCount: 812,
    inStock: true,
    stockCount: 60,
    rxRequired: true,
    medicalGrade: 'EPA Registered Vet Medicine',
    species: 'dog',
    brand: 'BAWAA VetCare',
    sku: 'BW-PAR-GRD-03',
    batchNumber: 'LOT-2026-MED-502',
    description: 'Monthly oral chewable for dogs that kills fleas, prevents heartworm disease, and treats roundworms, hookworms, and whipworms in a single monthly bite.',
    keyFeatures: [
      'Fast-acting flea kill (starts working in 4 hours)',
      '100% Heartworm prevention guarantee',
      'Beef-flavored chew for hassle-free administration',
      'Safe for puppies 8 weeks and older'
    ],
    activeIngredients: [
      'Afoxolaner (28.3mg)',
      'Milbemycin Oxime (5.7mg)'
    ],
    dosageInfo: {
      'Weight Class': 'Dogs 10 to 25 kg',
      'Frequency': 'Once per month with food'
    },
    specs: {
      'Prescription Needed': 'Yes (Vet Rx Required)',
      'Protection Duration': '3 Months (3 Chewables)',
      'Manufacturer': 'BAWAA Vet Pharma',
      'Storage': 'Keep out of direct sunlight below 30°C'
    },
    image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'med-003',
    name: 'BAWAA Ophthalmic Antibiotic Drops (Tobramycin & Dexamethasone)',
    category: 'pet_medicine',
    subcategory: 'Pet Wound-Care Products',
    price: 540,
    originalPrice: 650,
    rating: 4.8,
    reviewCount: 154,
    inStock: true,
    stockCount: 45,
    rxRequired: true,
    medicalGrade: 'Sterile Veterinary Ophthalmic',
    species: 'all',
    brand: 'BAWAA Pharma',
    sku: 'BW-EYE-DROP-15',
    batchNumber: 'LOT-2026-OPH-21',
    description: 'Sterile antibiotic and anti-inflammatory eye drops for treating bacterial ocular infections, conjunctivitis, and post-corneal surgical inflammation in small and large animals.',
    keyFeatures: [
      'Dual active formula treats infection & reduces swelling',
      'Sterile dropper top tip for precise dosage',
      'Fast relief from redness and discharge'
    ],
    activeIngredients: [
      'Tobramycin 0.3%',
      'Dexamethasone 0.1%'
    ],
    dosageInfo: {
      'Acute Care': '1-2 drops affected eye every 4-6 hours',
      'Post-Op Maintenance': '1 drop twice daily for 7 days'
    },
    specs: {
      'Volume': '15ml Dropper Bottle',
      'Storage': 'Store refrigerated at 2°C - 8°C',
      'Manufacturer': 'BAWAA Ophthalmic Laboratories'
    },
    image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=800&q=80',
    popular: false
  },
  {
    id: 'med-004',
    name: 'BAWAA Probiotic & Digestive Enzyme Solution for Cats & Dogs',
    category: 'pet_medicine',
    subcategory: 'Pet Healthcare Products',
    price: 899,
    originalPrice: 1100,
    rating: 4.7,
    reviewCount: 340,
    inStock: true,
    stockCount: 110,
    rxRequired: false,
    medicalGrade: 'GMP Certified Supplement',
    species: 'all',
    brand: 'BAWAA VetCare',
    sku: 'BW-DIG-PRO-90',
    batchNumber: 'LOT-2026-DIG-99',
    description: 'Multi-strain live probiotic powder with 5 Billion CFUs per scoop. Restores gut microflora during antibiotic therapy, IBS, and diarrhea recovery.',
    keyFeatures: [
      '5 Billion Active Live CFUs per dose',
      'Includes prebiotics (FOS) and digestive enzymes',
      'Flavorless powder easy to mix in canned food',
      'Stabilized live strains require no refrigeration'
    ],
    activeIngredients: [
      'Lactobacillus Acidophilus',
      'Bifidobacterium Bifidum',
      'Enterococcus Faecium',
      'Fructooligosaccharides (FOS)'
    ],
    specs: {
      'Weight': '250 grams (90 servings)',
      'Manufacturer': 'BAWAA Vet Health Inc.'
    },
    image: 'https://images.unsplash.com/photo-1535294435445-d7249524ef2e?auto=format&fit=crop&w=800&q=80',
    popular: false
  },

  // --- PET ACCESSORIES ---
  {
    id: 'acc-001',
    name: 'BAWAA Ortho-Medic Vet Memory Foam Bed with Waterproof Liner',
    category: 'pet_accessories',
    subcategory: 'Pet Beds',
    price: 3499,
    originalPrice: 4299,
    rating: 5.0,
    reviewCount: 420,
    inStock: true,
    stockCount: 30,
    rxRequired: false,
    medicalGrade: 'Orthopedic Grade',
    species: 'all',
    brand: 'BAWAA RestCare',
    sku: 'BW-ACC-BED-L',
    batchNumber: 'LOT-2026-BED-44',
    description: 'Therapeutic orthopedic pet bed engineered for post-surgical recovery, arthritic pets, and senior dogs. Features 4-inch high density memory foam and anti-microbial cover.',
    keyFeatures: [
      'High-density medical therapeutic foam core',
      '100% Waterproof tear-resistant internal zipper liner',
      'Removable machine-washable hypoallergenic cover',
      'Non-slip grip bottom for stable surgical recovery'
    ],
    specs: {
      'Dimensions': '100cm x 75cm x 10cm (Large)',
      'Foam Type': 'CertiPUR-US Orthopedic Memory Foam',
      'Warranty': '3-Year Non-Flatten Guarantee',
      'Manufacturer': 'BAWAA Pet Rest Corp'
    },
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'acc-002',
    name: 'BAWAA Soft-Guard Inflatable Surgical Recovery Cone Collar',
    category: 'pet_accessories',
    subcategory: 'Collars & Leashes',
    price: 899,
    originalPrice: 1199,
    rating: 4.8,
    reviewCount: 290,
    inStock: true,
    stockCount: 75,
    rxRequired: false,
    medicalGrade: 'Clinical Vet Recommended',
    species: 'all',
    brand: 'BAWAA PostCare',
    sku: 'BW-ACC-CONE-M',
    batchNumber: 'LOT-2026-CON-12',
    description: 'Comfortable alternative to hard plastic e-collars. Allows pets to eat, sleep, and play normally while effectively preventing licking or scratching of surgical incisions and wounds.',
    keyFeatures: [
      'Soft plush outer fabric prevents skin chafing',
      'Inflatable inner bladder with secure air valve',
      'Adjustable strap + collar loop attachment',
      'Scratch & bite resistant canvas exterior'
    ],
    specs: {
      'Sizes Available': 'S, M, L, XL',
      'Cleaning': 'Machine washable zipper jacket cover',
      'Manufacturer': 'BAWAA Pet Safety Supplies'
    },
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80',
    popular: true
  },
  {
    id: 'acc-003',
    name: 'BAWAA Stainless Steel Anti-Gulp Ergonomic Pet Bowl Set',
    category: 'pet_accessories',
    subcategory: 'Pet Bowls',
    price: 699,
    originalPrice: 899,
    rating: 4.9,
    reviewCount: 215,
    inStock: true,
    stockCount: 120,
    rxRequired: false,
    medicalGrade: 'Food Grade Stainless Steel',
    species: 'all',
    brand: 'BAWAA PetCare',
    sku: 'BW-ACC-BWL-02',
    batchNumber: 'LOT-2026-BWL-90',
    description: 'Heavy-duty 304 food-grade stainless steel bowls with non-slip silicone base. Prevents fast eating, bloat, and neck strain with elevated tilt.',
    keyFeatures: [
      '100% Dishwasher safe food-grade 304 steel',
      'Non-skid rubber base prevents sliding and noise',
      'Tilted 15-degree angle reduces spinal pressure',
      'Anti-bacterial smooth mirror polished finish'
    ],
    specs: {
      'Capacity': '800ml per bowl',
      'Material': 'SUS 304 Stainless Steel & Food Grade Silicone',
      'Manufacturer': 'BAWAA Pet Accessories'
    },
    image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=80',
    popular: false
  },
  {
    id: 'acc-004',
    name: 'BAWAA Medi-Track Smart Vet GPS & Vital Health Collar',
    category: 'pet_accessories',
    subcategory: 'Travel Accessories',
    price: 4999,
    originalPrice: 5999,
    rating: 4.9,
    reviewCount: 178,
    inStock: true,
    stockCount: 20,
    rxRequired: false,
    medicalGrade: 'Vet Telemetry Grade',
    species: 'all',
    brand: 'BAWAA TechCare',
    sku: 'BW-ACC-GPS-SMART',
    batchNumber: 'LOT-2026-GPS-99',
    description: 'Smart wearable collar monitoring resting heart rate, respiratory patterns, daily activity, scratch frequency, and precise LTE GPS tracking with smartphone app alerts.',
    keyFeatures: [
      'Real-time heart rate & scratch detection monitoring',
      'Precision LTE-M GPS with safe zone escape alerts',
      '100% Waterproof IP68 rating',
      '7-Day rechargeable battery life'
    ],
    specs: {
      'Connectivity': 'Cellular LTE, Bluetooth 5.2, Wi-Fi',
      'Battery': 'Rechargeable Li-Po 450mAh',
      'Weight': '32g (Ultra lightweight)',
      'Manufacturer': 'BAWAA Electronics'
    },
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=800&q=80',
    popular: true
  }
];

export const TRUST_BADGES = [
  {
    id: 'iso',
    title: 'ISO 13485:2016 Certified',
    description: 'Audited medical device quality control for hospital & clinic standards.',
    icon: 'ShieldCheck'
  },
  {
    id: 'fda',
    title: 'FDA Vet Approved Pharma',
    description: 'Strict cold-chain storage and regulated batch tracing on all medicines.',
    icon: 'CheckCircle2'
  },
  {
    id: 'shipping',
    title: 'Priority Express Delivery',
    description: 'Fast dispatch with temp-controlled packaging for sensitive medical items.',
    icon: 'Truck'
  },
  {
    id: 'support',
    title: '24/7 Medical Support',
    description: 'Licensed medical team standing by for product selection and Rx verification.',
    icon: 'Stethoscope'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Dr. Rahul Sharma, DVM',
    role: 'Chief Veterinarian, Delhi Veterinary Hospital',
    comment: 'BAWAA MEDICAL is our primary supplier for surgical recovery gear and licensed pet pharmaceuticals. Their verified Rx handling gives our clinic total confidence.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=150&q=80',
    verified: 'Verified Veterinary Hospital Customer'
  },
  {
    id: 2,
    name: 'Dr. Ananya Roy, MD',
    role: 'Senior Surgeon, Metro Hospital',
    comment: 'The BAWAA surgical nitriles and instrument sets match international hospital standards. Autoclave durability has been outstanding.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=150&q=80',
    verified: 'Verified Surgical Center Customer'
  },
  {
    id: 3,
    name: 'Priya Patel',
    role: 'Pet Parent & Rescue Volunteer',
    comment: 'After my dog\'s surgery, the BAWAA Ortho-Medic bed and inflatable collar made recovery so easy! Ordering pet medicines with prescription upload was seamless.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    verified: 'Verified Buyer'
  }
];
