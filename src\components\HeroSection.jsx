import React from 'react';
import { 
  ShieldCheck, 
  Syringe, 
  Pill, 
  HeartHandshake, 
  ArrowRight,
  Award,
  ThermometerSnowflake,
  Clock,
  ShoppingBag,
  Sparkles
} from 'lucide-react';

export default function HeroSection({ onSelectCategory, onOpenWizard, onOpenQuoteModal, onOpenContact }) {
  const scrollToCatalog = () => {
    onSelectCategory('all');
    const catalogEl = document.getElementById('catalog');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative bg-royal-gradient text-white overflow-hidden pt-8 pb-14 px-4 sm:px-6 lg:px-8 border-b border-amber-400/20">
      {/* Subtle Background Lighting & Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:28px_28px] opacity-10 pointer-events-none"></div>
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Hero Content Column */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            
            {/* Top Verified Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-amber-400/30 text-amber-300 text-xs font-bold backdrop-blur-md shadow-md">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>ISO 13485 Certified • FDA Vet Approved Store</span>
              <span className="bg-amber-400 text-slate-950 font-black px-1.5 py-0.2 rounded text-[10px]">VERIFIED</span>
            </div>

            {/* Main Banner Headline & Subtitle */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
              Your Trusted <br className="hidden sm:inline" />
              <span className="gradient-gold-text font-black">Medical & Pet Care Store</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl font-medium leading-relaxed mx-auto lg:mx-0">
              Quality products for healthcare and your pets. Certified surgical instruments, FDA-inspected pet medicines, and veterinary accessories.
            </p>

            {/* Action CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={scrollToCatalog}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm shadow-xl shadow-amber-500/20 transition-all flex items-center gap-2 group transform active:scale-95"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onSelectCategory('all')}
                className="px-6 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-amber-300 border border-amber-400/30 font-bold text-sm transition-all flex items-center gap-2 shadow"
              >
                <span>Explore Products</span>
              </button>

              <button
                onClick={onOpenWizard}
                className="px-5 py-4 rounded-2xl bg-blue-950 hover:bg-blue-900 text-white border border-blue-600/40 font-bold text-sm transition-all hidden sm:flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>Product Finder</span>
              </button>
            </div>

            {/* Key Trust Signals Bar */}
            <div className="pt-6 grid grid-cols-3 gap-3 border-t border-white/10 text-slate-300">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-white">ISO-13485 & CE</div>
                  <div className="text-[10px] text-slate-400">Hospital Grade</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <ThermometerSnowflake className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-white">Cold-Chain Shipping</div>
                  <div className="text-[10px] text-slate-400">Temp Insulated</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400 shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-white">Express Shipping</div>
                  <div className="text-[10px] text-slate-400">Fast Delivery</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Visual Category Cards */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            
            <div 
              onClick={() => onSelectCategory('surgical')}
              className="p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-amber-400/30 hover:border-amber-400 transition-all cursor-pointer group shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                  <Syringe className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold text-amber-300 bg-slate-950 px-2 py-0.5 rounded border border-amber-400/30">
                  ISO-13485 Certified
                </span>
              </div>
              <h3 className="mt-3 font-extrabold text-base text-white group-hover:text-amber-300 transition-colors">
                1. Surgical Items & Instruments
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Surgical gloves, face masks, scalpels, gauze, syringes, and medical tape.
              </p>
            </div>

            <div 
              onClick={() => onSelectCategory('pet_accessories')}
              className="p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-amber-500/30 hover:border-amber-400 transition-all cursor-pointer group shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-amber-600/20 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold text-amber-400 bg-slate-950 px-2 py-0.5 rounded border border-amber-400/30">
                  Vet Recommended
                </span>
              </div>
              <h3 className="mt-3 font-extrabold text-base text-white group-hover:text-amber-300 transition-colors">
                2. Pet Accessories & Recovery
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Orthopedic pet beds, soft e-collars, bowls, leashes, and smart GPS collars.
              </p>
            </div>

            <div 
              onClick={() => onSelectCategory('pet_medicine')}
              className="p-4 sm:p-5 rounded-2xl bg-slate-900/90 border border-emerald-500/30 hover:border-emerald-400 transition-all cursor-pointer group shadow-xl"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  <Pill className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-mono font-bold text-emerald-300 bg-slate-950 px-2 py-0.5 rounded border border-emerald-400/30">
                  Rx Verified
                </span>
              </div>
              <h3 className="mt-3 font-extrabold text-base text-white group-hover:text-emerald-300 transition-colors">
                3. Pet Medicines & Vet Pharma
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">
                Veterinary medicines, joint supplements, parasite protection & wound care.
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
