import React, { useState } from 'react';
import { MessageSquare, X, Send, Stethoscope, ShieldCheck, ExternalLink } from 'lucide-react';

export default function WhatsAppWidget({ onOpenContact }) {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const phoneNum = '919876543210'; // BAWAA Support Helpline

  const handleSendWhatsApp = (msg) => {
    const textToSend = encodeURIComponent(msg || customMsg || 'Hello BAWAA Medical Team, I need assistance with product selection & prescription verification.');
    window.open(`https://wa.me/${phoneNum}?text=${textToSend}`, '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      
      {/* Expanded Popup Chat Box */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-emerald-200 overflow-hidden animate-fade-in">
          
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-emerald-700 to-teal-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-bold border border-white/30">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold tracking-wide">BAWAA WhatsApp Care Line</h4>
                <p className="text-[10px] text-emerald-100 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  Medical Pharmacist & Vet Online
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-white/80 hover:text-white rounded-lg hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Support Prompts */}
          <div className="p-4 space-y-3 bg-slate-50">
            <p className="text-xs text-slate-600">
              Welcome to <strong>BAWAA Support</strong>. Select a topic or type your message below:
            </p>

            <div className="space-y-1.5">
              {[
                '💊 Prescription Verification Query',
                '📦 Order Delivery Tracking',
                '🏥 B2B Bulk Clinic Quotation',
                '🐾 Pet Medicine Dosage Help'
              ].map((query, i) => (
                <button
                  key={i}
                  onClick={() => handleSendWhatsApp(query)}
                  className="w-full p-2.5 bg-white border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 text-left text-xs font-medium text-slate-800 rounded-xl transition-all flex items-center justify-between group shadow-sm"
                >
                  <span>{query}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-700" />
                </button>
              ))}
            </div>

            {/* Custom Input */}
            <div className="pt-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type your medical query..."
                  value={customMsg}
                  onChange={e => setCustomMsg(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSendWhatsApp()}
                  className="flex-1 px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-emerald-600 outline-none"
                />
                <button
                  onClick={() => handleSendWhatsApp()}
                  className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow flex items-center justify-center transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="pt-1 flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-200">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" /> Official BAWAA Support
              </span>
              <button 
                onClick={() => {
                  setIsOpen(false);
                  onOpenContact();
                }}
                className="text-blue-900 font-bold hover:underline"
              >
                Contact Form
              </button>
            </div>

          </div>

        </div>
      )}

      {/* Floating Action Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative p-3.5 bg-gradient-to-r from-emerald-600 to-teal-700 text-white rounded-full shadow-2xl hover:scale-105 transition-all flex items-center gap-2.5 border-2 border-emerald-400"
        title="Chat on WhatsApp"
      >
        <div className="relative">
          <MessageSquare className="w-6 h-6 fill-white" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 border-2 border-slate-900 rounded-full animate-ping"></span>
        </div>
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap text-xs font-bold tracking-wide pr-1">
          WhatsApp Support
        </span>
      </button>

    </div>
  );
}
