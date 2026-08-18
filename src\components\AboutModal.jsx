import React from 'react';
import { X, ShieldCheck, Stethoscope, HeartHandshake, Award, CheckCircle2, Building2 } from 'lucide-react';

export default function AboutModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-slate-950 text-white flex items-center justify-between border-b border-amber-400/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-400/30 flex items-center justify-center">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white">About BAWAA MEDICAL</h2>
              <p className="text-xs text-amber-400 font-semibold">Medical & Pet Care Products at Your Fingertips</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-2">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-700 leading-relaxed">
          
          <div className="space-y-3">
            <h3 className="text-base font-extrabold text-slate-900">Who We Are</h3>
            <p>
              <strong>BAWAA MEDICAL</strong> is a premier, trusted online medical and pet-care shopping platform dedicated to delivering certified surgical items, veterinary accessories, and regulated pet medicines directly to hospitals, clinics, and pet parents across India.
            </p>
            <p>
              Our mission is to eliminate supply delays by providing a seamless, highly transparent e-commerce experience backed by rigorous quality assurance, batch traceability, and cold-chain logistics.
            </p>
          </div>

          {/* Three Core Verticals */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-900" />
                1. Surgical Items
              </div>
              <p className="text-[11px] text-slate-500">ISO 13485 & CE certified gloves, scalpels, instruments, sutures, and gauze supplies.</p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 text-amber-600" />
                2. Pet Accessories
              </div>
              <p className="text-[11px] text-slate-500">Orthopedic recovery beds, soft e-collars, stainless steel bowls, and smart GPS collars.</p>
            </div>

            <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-1">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-emerald-600" />
                3. Pet Medicines
              </div>
              <p className="text-[11px] text-slate-500">FDA-approved veterinary pharmaceuticals, joint chewables, parasite protection, and wound care.</p>
            </div>
          </div>

          {/* Trust Guarantees */}
          <div className="bg-slate-950 text-slate-200 p-5 rounded-2xl border border-amber-400/30 space-y-2">
            <h4 className="font-bold text-amber-400 text-xs uppercase tracking-wider">Our Trust & Quality Standards</h4>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>100% Genuine, verified products sourced directly from accredited manufacturers</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Strict cold-chain temperature control for temperature-sensitive veterinary items</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Licensed prescription verification workflow adhering to healthcare regulations</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-950 text-amber-400 font-bold text-xs rounded-xl hover:bg-slate-900"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
