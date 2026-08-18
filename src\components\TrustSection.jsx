import React from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Truck, 
  Stethoscope, 
  Award, 
  ThermometerSnowflake, 
  FileCheck,
  Building2
} from 'lucide-react';
import { TRUST_BADGES } from '../data/products';

export default function TrustSection({ onOpenQuoteModal }) {
  return (
    <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-t border-slate-800">
      
      {/* Background Accent glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-sky-500/30 text-sky-400 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Uncompromised Clinical & Veterinary Standards</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Why Surgeons & Vets Trust <span className="gradient-text-blue">BAWAA MEDICAL</span>
          </h2>
          <p className="text-sm text-slate-300">
            We bridge hospital surgical operating rooms and veterinary medicine with rigorous quality assurance, batch serial tracing, and temperature-controlled logistics.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="p-6 rounded-2xl bg-slate-850 border border-slate-800 hover:border-sky-500/40 transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-sky-950 border border-sky-800 flex items-center justify-center text-sky-400">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white">ISO 13485:2016 Certified</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every surgical instrument set is manufactured in ISO-audited facilities with laser serial numbers for full hospital audit trails.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-850 border border-slate-800 hover:border-teal-500/40 transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-teal-950 border border-teal-800 flex items-center justify-center text-teal-400">
              <ThermometerSnowflake className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white">Cold-Chain Vet Pharma</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Prescription pet medicines and biologicals are packed in validated thermal insulated packaging with real-time temperature loggers.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-850 border border-slate-800 hover:border-emerald-500/40 transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-950 border border-emerald-800 flex items-center justify-center text-emerald-400">
              <Stethoscope className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white">Licensed Doctor Review</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Our on-staff board of MDs and DVMs review every pharmaceutical batch and verify prescription license credentials before shipping.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-850 border border-slate-800 hover:border-amber-500/40 transition-all space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-950 border border-amber-800 flex items-center justify-center text-amber-400">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-white">Priority Dispatch</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Same-day dispatch for hospital surgery emergency orders and veterinary emergency supplies.
            </p>
          </div>

        </div>

        {/* Banner CTA for Institutional Ordering */}
        <div className="rounded-3xl bg-gradient-to-r from-sky-900/60 to-slate-800 border border-sky-500/30 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <Building2 className="w-6 h-6 text-sky-400" />
              Ordering for a Hospital, Surgery Center, or Vet Network?
            </h3>
            <p className="text-xs text-slate-300 max-w-xl">
              Access customized contract pricing, GPO tier discounts, Net-60 payment terms, and dedicated medical account managers.
            </p>
          </div>

          <button
            onClick={onOpenQuoteModal}
            className="px-6 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-extrabold text-xs shadow-lg transition-all whitespace-nowrap"
          >
            Request Institutional Contract Rates
          </button>
        </div>

      </div>
    </section>
  );
}
