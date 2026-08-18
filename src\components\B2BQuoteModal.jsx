import React, { useState } from 'react';
import { X, Building2, Send, CheckCircle2, FileCheck, ShieldCheck } from 'lucide-react';

export default function B2BQuoteModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    facilityName: 'Metropolitan General Hospital',
    contactName: 'Dr. Robert Hayes',
    facilityType: 'Human Surgical Center', // 'Human Surgical Center', 'Veterinary Hospital', 'Pharma Chain'
    email: 'r.hayes@metropol-med.org',
    phone: '+1 (555) 234-5678',
    estimatedMonthlyVolume: '$10,000 - $25,000',
    notes: 'Inquiring about bulk tier discounts on laparoscopic instrument sets and USP absorbable suture packs.'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-200">
        
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-sky-400" />
            <h2 className="font-bold text-lg text-white">B2B Wholesale Quote Request</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 text-xs text-slate-700">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="bg-sky-50 border border-sky-200 rounded-xl p-3 text-sky-900">
                <div className="font-bold flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-sky-600" />
                  Institutional Pricing & Contract Rates
                </div>
                <p className="text-[11px] text-sky-700 mt-0.5">
                  Hospitals, surgery centers, and veterinary networks receive dedicated account managers and net-60 terms.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Facility Name</label>
                  <input
                    type="text"
                    required
                    value={quoteForm.facilityName}
                    onChange={(e) => setQuoteForm({...quoteForm, facilityName: e.target.value})}
                    className="w-full p-2 border rounded-lg bg-slate-50 focus:bg-white text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Contact Person & Title</label>
                  <input
                    type="text"
                    required
                    value={quoteForm.contactName}
                    onChange={(e) => setQuoteForm({...quoteForm, contactName: e.target.value})}
                    className="w-full p-2 border rounded-lg bg-slate-50 focus:bg-white text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Facility Type</label>
                  <select
                    value={quoteForm.facilityType}
                    onChange={(e) => setQuoteForm({...quoteForm, facilityType: e.target.value})}
                    className="w-full p-2 border rounded-lg bg-slate-50 focus:bg-white text-xs font-medium"
                  >
                    <option value="Human Surgical Center">Human Surgical Center / Hospital</option>
                    <option value="Veterinary Hospital">Veterinary Hospital / Clinic</option>
                    <option value="Pharma Chain">Pharma Retailer / Distributor</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Estimated Monthly Volume</label>
                  <select
                    value={quoteForm.estimatedMonthlyVolume}
                    onChange={(e) => setQuoteForm({...quoteForm, estimatedMonthlyVolume: e.target.value})}
                    className="w-full p-2 border rounded-lg bg-slate-50 focus:bg-white text-xs font-medium"
                  >
                    <option value="$2,500 - $5,000">$2,500 - $5,000</option>
                    <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                    <option value="$10,000 - $25,000">$10,000 - $25,000</option>
                    <option value="$25,000+">$25,000+ Contract</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Work Email</label>
                  <input
                    type="email"
                    required
                    value={quoteForm.email}
                    onChange={(e) => setQuoteForm({...quoteForm, email: e.target.value})}
                    className="w-full p-2 border rounded-lg bg-slate-50 focus:bg-white text-xs"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-1">Direct Phone</label>
                  <input
                    type="text"
                    required
                    value={quoteForm.phone}
                    onChange={(e) => setQuoteForm({...quoteForm, phone: e.target.value})}
                    className="w-full p-2 border rounded-lg bg-slate-50 focus:bg-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Required Products & Custom Specs</label>
                <textarea
                  rows="3"
                  value={quoteForm.notes}
                  onChange={(e) => setQuoteForm({...quoteForm, notes: e.target.value})}
                  className="w-full p-2 border rounded-lg bg-slate-50 focus:bg-white text-xs"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-xs"
              >
                <Send className="w-4 h-4" />
                <span>Submit Institutional Quote Request</span>
              </button>
            </form>
          ) : (
            <div className="text-center py-8 space-y-4">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Quote Request Submitted!</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Reference ID: <span className="font-mono font-bold text-sky-700">RFQ-2026-8891</span>. A BAWAA B2B account director will contact {quoteForm.email} within 2 business hours.
              </p>
              <button
                onClick={onClose}
                className="px-6 py-2 bg-slate-900 text-white font-bold rounded-xl text-xs"
              >
                Close Window
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
