import React, { useState } from 'react';
import { X, ShieldCheck, FileText, RefreshCw, Truck, Pill } from 'lucide-react';

export default function LegalPoliciesModal({ isOpen, onClose, initialTab = 'privacy' }) {
  const [activeTab, setActiveTab] = useState(initialTab);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-slate-950 text-white flex items-center justify-between border-b border-amber-400/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-400/30 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white">BAWAA MEDICAL Compliance & Policies</h2>
              <p className="text-xs text-amber-400 font-semibold">Legal & Healthcare Policies</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-2">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-slate-200 bg-slate-50 overflow-x-auto text-xs font-bold">
          {[
            { id: 'privacy', label: 'Privacy Policy', icon: ShieldCheck },
            { id: 'terms', label: 'Terms & Conditions', icon: FileText },
            { id: 'return', label: 'Return & Refund Policy', icon: RefreshCw },
            { id: 'shipping', label: 'Shipping Policy', icon: Truck },
            { id: 'rx_policy', label: 'Medicine & Rx Policy', icon: Pill }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-4 py-3 border-b-2 flex items-center gap-1.5 whitespace-nowrap transition-all ${
                activeTab === t.id
                  ? 'border-blue-950 text-blue-950 bg-white font-black'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <t.icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* Policy Body */}
        <div className="p-6 overflow-y-auto flex-1 text-xs text-slate-700 leading-relaxed space-y-4">
          
          {activeTab === 'privacy' && (
            <div className="space-y-3">
              <h3 className="text-sm font-black text-slate-900">Privacy & Data Protection Policy</h3>
              <p>
                BAWAA MEDICAL is committed to maintaining strict customer data privacy. Patient details, veterinary records, and prescription files uploaded to our platform are stored on encrypted servers adhering to ISO 27001 data security standards.
              </p>
              <p>
                We never store raw credit card credentials in our database. All payment handling is conducted through PCI-DSS compliant payment gateway providers.
              </p>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-3">
              <h3 className="text-sm font-black text-slate-900">Terms & Conditions of Sale</h3>
              <p>
                By placing an order on BAWAA MEDICAL, you agree that surgical items and veterinary products purchased will be used strictly in accordance with manufacturer guidelines and relevant medical laws.
              </p>
              <p>
                Product pricing and availability are subject to stock confirmation. Prices displayed are inclusive of GST taxes unless specified otherwise.
              </p>
            </div>
          )}

          {activeTab === 'return' && (
            <div className="space-y-3">
              <h3 className="text-sm font-black text-slate-900">Return & Refund Policy</h3>
              <p>
                Unopened, sterile surgical items and pet accessories may be returned within 7 days of delivery for a full refund or replacement.
              </p>
              <p>
                Due to health safety regulations, opened prescription medicines and cold-chain temperature sensitive pharmaceuticals cannot be returned once delivered, unless damaged during transit.
              </p>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-3">
              <h3 className="text-sm font-black text-slate-900">Priority Express Shipping Policy</h3>
              <p>
                Orders over ₹999 qualify for Free Express Shipping across major cities in India. Standard delivery fee of ₹99 applies to orders under ₹999.
              </p>
              <p>
                Temperature sensitive pet medicines are dispatched using insulated cold-chain thermal packaging with real-time temperature tracking.
              </p>
            </div>
          )}

          {activeTab === 'rx_policy' && (
            <div className="space-y-3">
              <h3 className="text-sm font-black text-slate-900">Medicine & Prescription Verification Policy</h3>
              <p>
                Regulated veterinary pharmaceuticals marked with "Rx Required" require prescription verification prior to dispatch.
              </p>
              <p>
                Customers must upload a legible image or document of a prescription issued by a registered veterinarian or physician. Our medical audit desk verifies all prescriptions prior to shipping.
              </p>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-950 text-amber-400 font-bold text-xs rounded-xl hover:bg-slate-900"
          >
            Close Policy
          </button>
        </div>

      </div>
    </div>
  );
}
