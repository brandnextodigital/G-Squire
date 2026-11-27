import React from 'react';
import { Tag, ArrowRight, ShieldCheck, CheckCircle2, Lock } from 'lucide-react';

const GSquarePricing = ({ project, onOpenModal }) => {
  return (
    <section id="pricing" className="py-16 sm:py-24 bg-[#fefbf7] relative overflow-hidden">
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header - Bold Fraunces / Recoleta with standardized capsule bar */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-1.5 h-4 rounded-full bg-[#2d66af]" />
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500">
              Transparent Pricing · {project.name}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-950 tracking-tight">
            Plot Sizes & <span className="bg-gradient-to-r from-[#1b4b8a] via-[#2d66af] to-[#3b82f6] bg-clip-text text-transparent">Pricing Table</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            Choose from a wide variety of villa plot configurations suited for every family and budget.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {project.pricingTable.map((tier, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-6 sm:p-7 border transition-all duration-500 flex flex-col justify-between relative bg-white group hover:-translate-y-2 ${
                idx === 1
                  ? 'border-[#2d66af]/80 shadow-xl ring-2 ring-[#2d66af]/20'
                  : 'border-gray-200/90 shadow-xs hover:shadow-2xl hover:border-gray-300'
              }`}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-6 px-3.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase text-white shadow-md bg-gradient-to-r from-[#2d66af] to-[#1f4b82]">
                  {tier.highlight}
                </div>
              )}

              <div>
                <h3 className="text-base font-extrabold text-gray-950 group-hover:text-[#2d66af] transition-colors">
                  {tier.type}
                </h3>
                <div className="text-xs text-gray-500 mt-1">{tier.dimension}</div>

                <div className="mt-5 pt-4 border-t border-gray-100">
                  <div className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Plot Size</div>
                  <div className="text-base font-black text-gray-900 mt-0.5">{tier.size}</div>
                </div>

                {/* Blurred Price Section - High Curiosity Lead Driver */}
                <div 
                  className="mt-4 pt-3 border-t border-gray-100 cursor-pointer group/price"
                  onClick={() => onOpenModal(`Get Price for ${tier.type} (${tier.size})`)}
                  title="Click to Unlock Exact Price"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">
                      Indicative Price
                    </span>
                    <span className="text-[10px] font-bold text-[#2d66af] hidden sm:flex items-center gap-1 group-hover/price:underline">
                      <Lock size={11} className="text-[#2d66af]" />
                      Unlock
                    </span>
                  </div>

                  {/* Blurred Price Numbers */}
                  <div className="relative overflow-hidden py-1">
                    <div className="filter blur-[6px] select-none pointer-events-none transition-all duration-300 group-hover/price:blur-[4px]">
                      <div
                        className="text-2xl sm:text-3xl font-black mt-0.5 tracking-tight"
                        style={{ color: project.theme.primary }}
                      >
                        {tier.price}
                      </div>
                      <div className="text-xs text-emerald-700 font-bold mt-0.5">
                        {tier.pricePerUnit}
                      </div>
                    </div>

                    {/* Reveal Badge Pill Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs border border-[#2d66af]/25 shadow-xs text-[10px] font-bold text-[#2d66af] uppercase tracking-wider group-hover/price:scale-105 transition-transform flex items-center gap-1">
                        Click to Reveal
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Gradient Button with Smooth Hover - Brand Color #2d66af */}
              <div className="mt-6 pt-4 border-t border-gray-100">
                <button
                  onClick={() => onOpenModal(`Get Price for ${tier.type} (${tier.size})`)}
                  className="w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-white shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer bg-gradient-to-r from-[#2d66af] via-[#3574c4] to-[#1f4b82] hover:from-[#235594] hover:to-[#1b4b8a] btn-glow transform group-hover:scale-102"
                >
                  <span>Get Price Details</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer Strip - Warm Ivory Harmonized */}
        <div className="mt-10 p-4 rounded-2xl bg-white/80 border border-gray-200/70 text-center text-xs text-gray-500 flex flex-col sm:flex-row items-center justify-center gap-2 shadow-xs">
          <ShieldCheck size={16} className="text-emerald-600 shrink-0" />
          <span>
            Prices mentioned are indicative starting prices. Government taxes, registration fees, and infrastructure charges applicable as per norms.
          </span>
        </div>

      </div>
    </section>
  );
};

export default GSquarePricing;