import React, { useState } from 'react';
import { X, Sparkles, Syringe, Pill, HeartHandshake, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';

export default function PetHealthWizard({ isOpen, onClose, products, onSelectProduct, onAddToCart }) {
  const [step, setStep] = useState(1);
  const [selectedVertical, setSelectedVertical] = useState('surgical'); // 'surgical', 'pet_medicine', 'pet_accessories'
  const [selectedSpecies, setSelectedSpecies] = useState('dog');
  const [selectedGoal, setSelectedGoal] = useState('all');

  if (!isOpen) return null;

  const recommendations = products.filter(p => {
    if (p.category !== selectedVertical) return false;
    if (selectedSpecies !== 'all' && p.species !== selectedSpecies && p.species !== 'all') return false;
    return true;
  }).slice(0, 3);

  const resetWizard = () => {
    setStep(1);
    setSelectedVertical('surgical');
    setSelectedSpecies('dog');
    setSelectedGoal('all');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 to-sky-950 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
            <h2 className="font-bold text-lg text-white">BAWAA Product Finder Wizard</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 text-xs text-slate-700 space-y-6">
          
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-base font-extrabold text-slate-900">
                Step 1: Which medical vertical are you searching for today?
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  onClick={() => setSelectedVertical('surgical')}
                  className={`p-4 rounded-2xl border text-left transition-all space-y-2 ${
                    selectedVertical === 'surgical' ? 'border-sky-600 bg-sky-50 shadow-md ring-2 ring-sky-500/20' : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <Syringe className="w-6 h-6 text-sky-600" />
                  <div className="font-bold text-slate-900 text-sm">Surgical Instruments</div>
                  <div className="text-[11px] text-slate-500">Laparoscopic, hemostats, scalpels, sutures</div>
                </button>

                <button
                  onClick={() => setSelectedVertical('pet_medicine')}
                  className={`p-4 rounded-2xl border text-left transition-all space-y-2 ${
                    selectedVertical === 'pet_medicine' ? 'border-teal-600 bg-teal-50 shadow-md ring-2 ring-teal-500/20' : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <Pill className="w-6 h-6 text-teal-600" />
                  <div className="font-bold text-slate-900 text-sm">Pet Medicine & Pharma</div>
                  <div className="text-[11px] text-slate-500">Rx treatments, joint chewables, eye drops</div>
                </button>

                <button
                  onClick={() => setSelectedVertical('pet_accessories')}
                  className={`p-4 rounded-2xl border text-left transition-all space-y-2 ${
                    selectedVertical === 'pet_accessories' ? 'border-amber-600 bg-amber-50 shadow-md ring-2 ring-amber-500/20' : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <HeartHandshake className="w-6 h-6 text-amber-600" />
                  <div className="font-bold text-slate-900 text-sm">Pet Accessories</div>
                  <div className="text-[11px] text-slate-500">Orthopedic beds, post-op cones, smart GPS</div>
                </button>
              </div>

              <div className="pt-4 border-t flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5"
                >
                  <span>Next: Select Application</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-base font-extrabold text-slate-900">
                Step 2: Select Patient Field or Animal Species
              </h3>

              <div className="grid grid-cols-3 gap-3">
                <button
                  onClick={() => setSelectedSpecies('human_surgical')}
                  className={`p-4 rounded-xl border text-center font-bold text-xs transition-all ${
                    selectedSpecies === 'human_surgical' ? 'border-sky-600 bg-sky-50 text-sky-900' : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  Human Operating Room
                </button>

                <button
                  onClick={() => setSelectedSpecies('dog')}
                  className={`p-4 rounded-xl border text-center font-bold text-xs transition-all ${
                    selectedSpecies === 'dog' ? 'border-sky-600 bg-sky-50 text-sky-900' : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  Canine (Dog)
                </button>

                <button
                  onClick={() => setSelectedSpecies('cat')}
                  className={`p-4 rounded-xl border text-center font-bold text-xs transition-all ${
                    selectedSpecies === 'cat' ? 'border-sky-600 bg-sky-50 text-sky-900' : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  Feline (Cat)
                </button>
              </div>

              <div className="pt-4 border-t flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-4 py-2 border rounded-xl font-bold text-xs"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="px-6 py-2.5 bg-sky-600 text-white font-bold rounded-xl text-xs flex items-center gap-1.5"
                >
                  <span>View Recommendations</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-slate-900">
                  Recommended Medical Products ({recommendations.length})
                </h3>
                <button onClick={resetWizard} className="text-xs text-sky-600 font-bold flex items-center gap-1">
                  <RotateCcw className="w-3 h-3" /> Start Over
                </button>
              </div>

              <div className="space-y-3">
                {recommendations.length > 0 ? (
                  recommendations.map(p => (
                    <div key={p.id} className="p-3 bg-slate-50 border rounded-2xl flex items-center gap-3">
                      <img src={p.image} alt={p.name} className="w-16 h-16 object-cover rounded-xl border bg-white" />
                      <div className="flex-1 min-w-0">
                        <div className="text-[11px] font-bold text-sky-600">{p.subcategory}</div>
                        <h4 className="font-bold text-xs text-slate-900 line-clamp-1">{p.name}</h4>
                        <div className="font-extrabold text-sm text-slate-900 mt-1">${p.price.toFixed(2)}</div>
                      </div>
                      <button
                        onClick={() => {
                          onAddToCart(p);
                          onClose();
                        }}
                        className="px-3 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow"
                      >
                        Add to Cart
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-slate-400">No exact matches found. Browse full catalog!</div>
                )}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
