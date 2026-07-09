'use client';

import { useState } from 'react';

export default function ProjectEstimator() {
  const [division, setDivision] = useState<'marketing' | 'academy'>('marketing');
  const [complexity, setComplexity] = useState<number>(1); 
  const [addons, setAddons] = useState<string[]>([]);

  const basePrices = {
    marketing: 450,
    academy: 150,
  };

  const handleAddonToggle = (id: string) => {
    setAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const currentBase = basePrices[division];
  const complexityMultiplier = complexity === 1 ? 1 : complexity === 2 ? 1.5 : 2.2;
  const addonsTotal = addons.length * 120;
  const estimatedTotal = Math.round((currentBase * complexityMultiplier) + addonsTotal);

  return (
    <section className="w-full max-w-4xl mx-auto my-16 p-8 md:p-12 bg-white border border-[#1B2EA6]/10 rounded-2xl shadow-[0_10px_30px_rgba(27,46,166,0.03)] text-slate-800">
      <div className="text-center space-y-2 mb-10">
        <span className="text-[11px] font-black tracking-[0.18em] text-[#1B2EA6] uppercase font-mono bg-[#F0F1F5] px-3 py-1.5 rounded-full">
          Transparent Pricing Rails
        </span>
        <h2 className="text-3xl font-black text-[#1B2EA6]">Translate Your Project Scope</h2>
        <p className="text-slate-500 text-sm max-w-lg mx-auto">Configure your structural objectives below to preview an instantaneous real-time cost analysis.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div className="space-y-8">
          {/* Step 1 */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-[#1B2EA6]">1. Operational Track</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => { setDivision('marketing'); setAddons([]); }}
                className={`py-3 px-4 text-xs font-bold uppercase tracking-wider rounded-xl border transition-all ${division === 'marketing' ? 'bg-[#1B2EA6] text-white border-[#1B2EA6]' : 'bg-transparent text-slate-600 border-slate-200 hover:border-[#1B2EA6]/30'}`}
              >
                Automation & AI
              </button>
              <button
                type="button"
                onClick={() => { setDivision('academy'); setAddons([]); }}
                className={`py-3 px-4 text-xs font-bold uppercase tracking-wider rounded-xl border transition-all ${division === 'academy' ? 'bg-[#1B2EA6] text-white border-[#1B2EA6]' : 'bg-transparent text-slate-600 border-slate-200 hover:border-[#1B2EA6]/30'}`}
              >
                Skills Cohort
              </button>
            </div>
          </div>

          {/* Step 2 */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-[#1B2EA6]">2. Architecture Complexity Scale</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { level: 1, label: 'Standard' },
                { level: 2, label: 'Advanced' },
                { level: 3, label: 'Enterprise' }
              ].map((item) => (
                <button
                  key={item.level}
                  type="button"
                  onClick={() => setComplexity(item.level)}
                  className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${complexity === item.level ? 'bg-[#F0F1F5] border-[#1B2EA6] text-[#1B2EA6] font-bold' : 'bg-transparent text-slate-500 border-slate-200'}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Step 3 */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-[#1B2EA6]">3. Required Target Modules</label>
            <div className="space-y-2">
              {(division === 'marketing' 
                ? ['24/7 AI Voice/Chatbot Link', 'Performance Paid Media Funnels', 'WhatsApp CRM Pipeline Setup']
                : ['Premium YouTube Asset Suite', 'International Stripe/PayPal Rails', '1-on-1 Executive Incubation']
              ).map((addon) => (
                <label 
                  key={addon} 
                  className={`flex items-center gap-3 p-3.5 border rounded-xl text-xs font-medium cursor-pointer transition-all ${addons.includes(addon) ? 'bg-[#1B2EA6]/5 border-[#1B2EA6]/30' : 'border-slate-100 hover:bg-slate-50'}`}
                >
                  <input
                    type="checkbox"
                    checked={addons.includes(addon)}
                    onChange={() => handleAddonToggle(addon)}
                    className="w-4 h-4 accent-[#1B2EA6] rounded"
                  />
                  <span>{addon}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Output Panel */}
        <div className="bg-[#F0F1F5] border border-[#1B2EA6]/10 rounded-2xl p-6 md:p-8 space-y-6 md:sticky md:top-24">
          <div className="text-center pb-4 border-b border-[#1B2EA6]/10">
            <p className="text-xs uppercase font-bold tracking-widest text-slate-500">Project Budget Estimate</p>
            <p className="text-5xl font-black text-[#1B2EA6] mt-2 transition-all">
              ${estimatedTotal}
              <span className="text-xs font-bold tracking-normal text-slate-400 block mt-1">USD base valuation</span>
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Base Framework Configuration:</span>
              <span className="font-bold text-[#1B2EA6]">${currentBase}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Scale Multiplier Index:</span>
              <span className="font-bold text-[#1B2EA6]">x{complexityMultiplier}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Integrated Modules Additions:</span>
              <span className="font-bold text-[#1B2EA6]">${addonsTotal}</span>
            </div>
            
            <div className="pt-4 border-t border-[#1B2EA6]/10 flex items-center gap-2 text-[10px] leading-relaxed text-slate-500">
              <span className="inline-block w-2 h-2 rounded-full bg-[#FFBA00] shrink-0"></span>
              <span>Final commercial terms are determined dynamically following structured review discovery.</span>
            </div>
          </div>

          <a
            href={`https://wa.me/254790601701?text=Hi%20Everglow,%20I%20estimated%20my%20project%20budget%20at%20$${estimatedTotal}%20USD%20for%20the%20${division}%20track.`}
            target="_blank"
            className="block w-full text-center bg-[#1B2EA6] hover:bg-[#152380] text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl transition-all shadow-[0_4px_12px_rgba(27,46,166,0.15)]"
          >
            Submit Estimate to Human Expert
          </a>
        </div>
      </div>
    </section>
  );
}