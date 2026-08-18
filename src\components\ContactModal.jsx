import React, { useState } from 'react';
import { X, Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle2, ShieldCheck, Stethoscope } from 'lucide-react';

export default function ContactModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'general',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl overflow-hidden animate-fade-in border border-slate-200">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white flex items-center justify-between border-b border-amber-400/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500/20 text-amber-400 border border-amber-400/30 rounded-xl flex items-center justify-center">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-white">Contact BAWAA MEDICAL</h2>
              <p className="text-xs text-slate-300">24/7 Clinical Support & Bulk Supply Inquiries</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-12 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">Message Received!</h3>
            <p className="text-xs text-slate-600 max-w-sm mx-auto">
              Thank you for contacting BAWAA MEDICAL. Our medical desk will respond to your inquiry within 2 hours.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            
            {/* Info Column */}
            <div className="md:col-span-2 p-6 bg-slate-50 space-y-6">
              <div>
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">Headquarters & Clinic</h4>
                
                <div className="space-y-4 text-xs">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-blue-900 flex-shrink-0 mt-0.5" />
                    <p className="text-slate-600 leading-relaxed">
                      <strong>BAWAA Medical Tower</strong><br />
                      104 Medical Enclave, Sector 18<br />
                      New Delhi - 110001, India
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-blue-900 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-slate-800">+91 98765 43210</p>
                      <p className="text-[10px] text-slate-500">Toll-Free Helplines</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-blue-900 flex-shrink-0" />
                    <div>
                      <p className="font-bold text-slate-800">support@bawaamedical.com</p>
                      <p className="text-[10px] text-slate-500">24/7 Response Desk</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-800">Support Desk Hours</p>
                      <p className="text-[11px] text-slate-500">Mon - Sat: 8:00 AM - 10:00 PM</p>
                      <p className="text-[11px] text-emerald-700 font-medium">Emergency Rx Verification: 24/7</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-900">
                <span className="font-bold block mb-0.5">🏥 Hospital Bulk Quotes</span>
                Need wholesale pricing for 10+ surgical instruments or veterinary pharmaceuticals? Select B2B category.
              </div>
            </div>

            {/* Form Column */}
            <form onSubmit={handleSubmit} className="md:col-span-3 p-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="Dr. John Doe"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-900 focus:bg-white outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="doctor@clinic.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-900 focus:bg-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-900 focus:bg-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Inquiry Category</label>
                <select
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-900 focus:bg-white outline-none"
                >
                  <option value="general">General Product Inquiry</option>
                  <option value="rx">Prescription Upload & Verification</option>
                  <option value="b2b">Hospital & Vet Clinic Bulk Procurement</option>
                  <option value="delivery">Order Shipping & Delivery Status</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Your Message</label>
                <textarea
                  rows="4"
                  required
                  placeholder="Describe your medical query or product requirement..."
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:ring-2 focus:ring-blue-900 focus:bg-white outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-blue-900 to-slate-900 text-amber-400 hover:from-slate-900 hover:to-blue-900 text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Submit Inquiry</span>
              </button>
            </form>

          </div>
        )}

      </div>
    </div>
  );
}
