import React from 'react';
import { 
  Stethoscope, 
  ShieldCheck, 
  Phone, 
  Mail, 
  MapPin, 
  Lock,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube
} from 'lucide-react';

export default function Footer({ 
  onSelectCategory, 
  onOpenAbout, 
  onOpenContact, 
  onOpenOffers, 
  onOpenTracking,
  onOpenPolicy,
  onOpenQuoteModal, 
  onOpenWizard 
}) {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      
      {/* Top Newsletter / Audit Bar */}
      <div className="border-b border-slate-900 bg-slate-900/60 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/30 flex items-center justify-center text-amber-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-white text-sm">Need Help & Product Guidance?</div>
              <div className="text-slate-400">Subscribe for medical product updates, vet care advisories, and flash sale discounts.</div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <input 
              type="email" 
              placeholder="Enter your email address..." 
              className="bg-slate-800 border border-slate-700 text-white px-3.5 py-2 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-amber-400 flex-1 md:w-64"
            />
            <button className="px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black rounded-xl text-xs transition-colors whitespace-nowrap shadow-md">
              Subscribe
            </button>
          </div>

        </div>
      </div>

      {/* Main Footer Links Columns (Section 23) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          
          {/* Brand Info & Address */}
          <div className="sm:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
                <Stethoscope className="w-5 h-5" />
              </div>
              <span className="font-black text-xl text-white tracking-tight">
                BAWAA <span className="gradient-gold-text">MEDICAL</span>
              </span>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Medical & Pet Care Products at Your Fingertips. Trusted provider of ISO 13485 certified surgical supplies, FDA approved vet medicines, and pet accessories.
            </p>

            <div className="space-y-2 pt-2 text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>104 Medical Enclave, Sector 18, New Delhi - 110001</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>24/7 Support Helpline: +91 1800-BAWAA-MED</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>support@bawaamedical.com</span>
              </div>
            </div>

            {/* Social Media Icons */}
            <div className="pt-2">
              <div className="text-[11px] font-bold text-slate-300 mb-2 uppercase tracking-wider">Follow BAWAA MEDICAL</div>
              <div className="flex items-center space-x-3 text-slate-400">
                <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-amber-500 hover:text-slate-950 flex items-center justify-center transition-all border border-slate-800"><Facebook className="w-4 h-4" /></a>
                <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-amber-500 hover:text-slate-950 flex items-center justify-center transition-all border border-slate-800"><Twitter className="w-4 h-4" /></a>
                <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-amber-500 hover:text-slate-950 flex items-center justify-center transition-all border border-slate-800"><Instagram className="w-4 h-4" /></a>
                <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-amber-500 hover:text-slate-950 flex items-center justify-center transition-all border border-slate-800"><Linkedin className="w-4 h-4" /></a>
                <a href="#" className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-amber-500 hover:text-slate-950 flex items-center justify-center transition-all border border-slate-800"><Youtube className="w-4 h-4" /></a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <div className="font-bold text-white text-sm uppercase tracking-wider">Quick Links</div>
            <ul className="space-y-2 text-slate-300">
              <li><button onClick={() => onSelectCategory('all')} className="hover:text-amber-400 transition-colors">Home</button></li>
              <li><button onClick={() => onSelectCategory('all')} className="hover:text-amber-400 transition-colors">Products</button></li>
              <li><button onClick={onOpenOffers} className="hover:text-amber-400 transition-colors text-amber-400 font-bold">Offers & Deals</button></li>
              <li><button onClick={onOpenAbout} className="hover:text-amber-400 transition-colors">About Us</button></li>
              <li><button onClick={onOpenContact} className="hover:text-amber-400 transition-colors">Contact Us</button></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="space-y-3">
            <div className="font-bold text-white text-sm uppercase tracking-wider">Customer Support</div>
            <ul className="space-y-2 text-slate-300">
              <li><button onClick={onOpenContact} className="hover:text-amber-400 transition-colors">Help Center</button></li>
              <li><button onClick={() => onOpenPolicy('shipping')} className="hover:text-amber-400 transition-colors">Shipping Info</button></li>
              <li><button onClick={() => onOpenPolicy('return')} className="hover:text-amber-400 transition-colors">Returns & Exchanges</button></li>
              <li><button onClick={onOpenTracking} className="hover:text-amber-400 transition-colors">Order Tracking</button></li>
              <li><button onClick={onOpenContact} className="hover:text-amber-400 transition-colors">FAQs</button></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="space-y-3">
            <div className="font-bold text-white text-sm uppercase tracking-wider">Legal & Compliance</div>
            <ul className="space-y-2 text-slate-300">
              <li><button onClick={() => onOpenPolicy('privacy')} className="hover:text-amber-400 transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => onOpenPolicy('terms')} className="hover:text-amber-400 transition-colors">Terms & Conditions</button></li>
              <li><button onClick={() => onOpenPolicy('return')} className="hover:text-amber-400 transition-colors">Return Policy</button></li>
              <li><button onClick={() => onOpenPolicy('shipping')} className="hover:text-amber-400 transition-colors">Shipping Policy</button></li>
              <li><button onClick={() => onOpenPolicy('rx_policy')} className="hover:text-amber-400 transition-colors text-amber-300 font-bold">Medicine/Rx Policy</button></li>
            </ul>
          </div>

        </div>

        {/* Legal Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © {new Date().getFullYear()} BAWAA MEDICAL Inc. All rights reserved. Professional E-Commerce Store.
          </div>

          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>ISO 13485 Certified • FDA Vet Approved Store</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
